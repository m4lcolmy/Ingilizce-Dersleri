(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement, body = document.body, LESSON = body.dataset.lesson;
  const stage = $('.stage'), slides = $$('.slide'), hw = $('.hw'), segs = $$('.strip button');
  let idx = 0, mode = 'deck', board = false, V = { s: 1, x: 0, y: 0 };

  /* ---- görünüm ---- */
  const flow = () => root.classList.contains('flow');
  const rectView = (el) => { const r = el.getBoundingClientRect(); return { s: 1, x: r.left, y: r.top }; };
  const view = () => board ? { s: 1, x: 0, y: 0 } : mode === 'odev' ? rectView(hw) : flow() ? rectView(stage) : V;
  const key = () => board ? 'tahta' : mode === 'odev' ? 'odev' : flow() ? 'akis' : 's' + idx;
  // Kalemle dokunulan öğeye basar; yazı alanıysa imleci içine koyar.
  function press(el) {
    pointer.pulse();
    const field = [el, el.control].find((x) => x && isField(x));
    if (field) field.focus({ preventScroll: true }); else el.click();
  }
  const ink = createInk({ view, key, onChange: () => syncBar(), onTap: press, onAim: () => pointer.refresh(), store: `cizim-${LESSON}` });
  const pointer = createPointer({ ink });

  function layout() {
    root.classList.toggle('flow', innerWidth < 760 || innerHeight < 430);
    root.classList.toggle('deck-mode', mode === 'deck' && !flow());
    if (!flow()) {
      const top = 38, h = innerHeight - 38 - 62, s = Math.min(innerWidth / 1600, h / 900);
      V = { s, x: (innerWidth - 1600 * s) / 2, y: top + (h - 900 * s) / 2 };
      stage.style.transform = `translate(${V.x}px,${V.y}px) scale(${s})`;
    }
    ink.resize(); pointer.resize();
  }

  function show(i, push = true) {
    ink.finish(); pointer.clearTrail();
    idx = Math.max(0, Math.min(slides.length - 1, i));
    slides.forEach((s, n) => { s.hidden = n !== idx; });
    const sec = +slides[idx].dataset.sec, inSec = slides.filter((s) => +s.dataset.sec === sec);
    segs.forEach((b, n) => {
      b.classList.toggle('past', n < sec); b.classList.toggle('now', n === sec);
      b.style.setProperty('--p', n < sec ? 1 : n > sec ? 0 : (inSec.indexOf(slides[idx]) + 1) / inSec.length);
      if (n === sec) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
    });
    $('.count').textContent = `${idx + 1} / ${slides.length}`;
    $('[data-a=prev]').disabled = idx === 0; $('[data-a=next]').disabled = idx === slides.length - 1;
    $('.notes div').innerHTML = $('.note', slides[idx])?.innerHTML || 'Bu slayt için not yok.';
    if (sec !== timer.sec) { timer.sec = sec; timer.left = 600; drawTimer(); }
    if (push) history.replaceState(null, '', '#' + (idx + 1));
    setBoard(false); hush(); ink.redraw(); syncBar();
  }
  function setMode(m, push = true) {
    ink.finish();
    mode = m; root.classList.toggle('hw-mode', m === 'odev'); hush();
    if (push) history.replaceState(null, '', m === 'odev' ? '#odev' : '#' + (idx + 1));
    board = false; body.classList.remove('board-on'); ink.setTool('select');
    scrollTo(0, 0); layout(); syncBar();
  }
  function setBoard(on) { ink.finish(); board = on; body.classList.toggle('board-on', on); if (on && ink.tool === 'select') ink.setTool('pen'); ink.redraw(); syncBar(); }
  function route() {
    const h = location.hash.slice(1);
    if (h === 'odev') setMode('odev', false);
    else { ink.finish(); mode = 'deck'; root.classList.remove('hw-mode'); show((parseInt(h, 10) || 1) - 1, false); layout(); }
  }

  /* ---- süre ---- */
  const timer = { sec: 0, left: 600, on: false };
  function drawTimer() {
    const a = Math.abs(timer.left), t = `${timer.left < 0 ? '+' : ''}${Math.floor(a / 60)}:${String(a % 60).padStart(2, '0')}`;
    $('.timer b').textContent = t; $('.timer').classList.toggle('over', timer.left < 0); $('.timer').setAttribute('aria-pressed', timer.on);
  }
  let last = Date.now();
  setInterval(() => { const n = Math.floor((Date.now() - last) / 1000); if (n < 1) return; last += n * 1000; if (timer.on) { timer.left -= n; drawTimer(); } }, 250);

  /* ---- araç çubuğu ---- */
  function syncBar() {
    $$('[data-tool]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tool === ink.tool));
    const t = ink.tool === 'hl' ? 'hl' : 'pen';
    $$('[data-set]').forEach((g) => { g.hidden = g.dataset.set !== t; g.style.display = g.hidden ? 'none' : ''; });
    $$('[data-color]').forEach((b) => b.setAttribute('aria-pressed', ink.opt[b.dataset.for].color === b.dataset.color));
    const wt = drawTool(), W = WIDTHS[wt];
    $$('[data-w-i]').forEach((b) => b.setAttribute('aria-pressed', W[+b.dataset.wI] === ink.opt[wt].w));
    const c = ink.can();
    $('[data-a=undo]').disabled = !c.undo; $('[data-a=redo]').disabled = !c.redo; $('[data-a=clear]').disabled = !c.clear;
    $('[data-a=board]').setAttribute('aria-pressed', board);
    $('[data-a=notes]').setAttribute('aria-pressed', body.classList.contains('notes-on'));
    pointer.refresh();
  }
  const drawTool = () => (ink.opt[ink.tool] ? ink.tool : 'pen');
  const WIDTHS = { pen: [3, 5, 9], hl: [16, 26, 42], eraser: [18, 36, 80] };
  const actions = {
    prev: () => show(idx - 1), next: () => show(idx + 1),
    undo: () => ink.undo(), redo: () => ink.redo(), clear: () => ink.clear(),
    board: () => setBoard(!board),
    notes: () => { body.classList.toggle('notes-on'); syncBar(); },
    timer: () => { timer.on = !timer.on; last = Date.now(); drawTimer(); },
    fs: () => (document.fullscreenElement ? document.exitFullscreen() : root.requestFullscreen?.())?.catch?.(() => {}),
    odev: () => setMode('odev'), ders: () => { setMode('deck'); show(idx); },
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-a]'); if (a) { e.preventDefault(); actions[a.dataset.a]?.(); return; }
    const b = e.target.closest('.bar button');
    if (b?.dataset.tool) ink.setTool(b.dataset.tool);
    else if (b?.dataset.color) { ink.opt[b.dataset.for].color = b.dataset.color; ink.setTool(b.dataset.for); }
    else if (b?.dataset.wI) { const t = drawTool(); ink.opt[t].w = WIDTHS[t][+b.dataset.wI]; ink.setTool(t); }
  });
  segs.forEach((b, n) => b.addEventListener('click', () => show(slides.findIndex((s) => +s.dataset.sec === n))));
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input:not([type=radio]):not([type=checkbox]), textarea')) return;
    const k = e.key.toLowerCase();
    if (e.ctrlKey || e.metaKey) {
      if (k === 'z') { e.preventDefault(); e.shiftKey ? ink.redo() : ink.undo(); }
      if (k === 'y') { e.preventDefault(); ink.redo(); }
      return;
    }
    if (e.altKey) return;
    const tools = { v: 'select', l: 'laser', p: 'pen', h: 'hl', e: 'eraser' };
    if (tools[k]) return ink.setTool(tools[k]);
    if (k === 'b') return actions.board();
    if (k === 'f') return actions.fs();
    if (mode !== 'deck') return;
    if (k === 'n') return actions.notes();
    if (k === 'arrowright' || k === 'pagedown') { e.preventDefault(); show(idx + 1); }
    if (k === 'arrowleft' || k === 'pageup') { e.preventDefault(); show(idx - 1); }
    if (k === ' ' && !e.target.closest('button, a, input, label')) { e.preventDefault(); show(idx + 1); }
  });
  addEventListener('resize', layout); addEventListener('scroll', () => { ink.redraw(); pointer.refresh(); }, { passive: true });
  addEventListener('hashchange', route);
  document.addEventListener('fullscreenchange', () => { $('[data-a=fs]').setAttribute('aria-pressed', !!document.fullscreenElement); layout(); });

  /* ---- sesli okuma: tarayıcının kendi sesi, yoksa düğmeler gizlenir ---- */
  const synth = window.speechSynthesis; let voice = null;
  function pickVoice() {
    const en = (synth?.getVoices() || []).filter((v) => /^en/i.test(v.lang) && (navigator.onLine || v.localService));
    // Önce cihazın kendi sesi. Yalnızca hiç yerel ses yoksa ve internet varsa tarayıcının çevrimiçi sesi kullanılır.
    const rank = (v) => (v.localService ? 0 : 20) + (/en[-_]GB/i.test(v.lang) ? 0 : /en[-_]US/i.test(v.lang) ? 1 : 2) + (/espeak/i.test(v.name + v.voiceURI) ? 5 : 0);
    voice = en.sort((a, b) => rank(a) - rank(b))[0] || null;
    root.classList.toggle('no-tts', !voice);
  }
  pickVoice(); synth?.addEventListener?.('voiceschanged', pickVoice); addEventListener('offline', pickVoice); addEventListener('online', pickVoice);
  // Çalan düğmeye yeniden basmak durdurur, başka düğmeye basmak ona geçer.
  // playing: o anki okuma. Kesilen okumanın geç gelen bitiş olayı yenisini etkilemesin diye her okuma kendini tanır.
  let playing = null;
  const mark = (b, on) => { b.classList.toggle('on', on); b.setAttribute('aria-label', (on ? 'Durdur: ' : 'Dinle: ') + b.dataset.say); };
  function hush() { if (playing) { clearTimeout(playing.wait); mark(playing.b, false); playing = null; } synth?.cancel(); }
  // Bazı tarayıcılar bitiş olayını göndermez; ses gerçekten sürmüyorsa düğme "çalıyor" sayılmaz.
  const sounding = () => playing && (Date.now() - playing.t < 800 || synth.speaking || synth.pending);
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.say'); if (!b || !voice) return;
    const stop = sounding() && playing.b === b, busy = synth.speaking || synth.pending;
    hush(); if (stop) return;
    const u = new SpeechSynthesisUtterance(b.dataset.say), me = { b, u, t: Date.now() }; u.voice = voice; u.lang = voice.lang; u.rate = .8;
    u.onend = u.onerror = () => { if (playing === me) { mark(b, false); playing = null; } };
    playing = me; mark(b, true);
    if (busy) me.wait = setTimeout(() => synth.speak(u), 80); else synth.speak(u); // iptalin hemen ardından gelen okuma yutulabiliyor
  });
  addEventListener('pagehide', hush);

  /* ---- etkinlikler ---- */
  const W = {
    reveal(el) { el.addEventListener('click', () => { const o = el.classList.toggle('open'); el.setAttribute('aria-expanded', o); }); },
    choice(el) {
      el.addEventListener('click', (e) => {
        const b = e.target.closest('.opts button'); if (!b || b.disabled) return;
        if (b.textContent === el.dataset.ok) {
          b.classList.add('yes'); el.classList.add('done'); $('.gap', el) && ($('.gap', el).textContent = b.textContent);
          $$('.opts button', el).forEach((x) => { x.disabled = true; });
        } else { b.classList.add('no'); b.disabled = true; }
      });
    },
    order(el) {
      const line = $('.order-line', el), bank = $('.order-bank', el), ok = el.dataset.accept.split('|');
      el.addEventListener('click', (e) => {
        const t = e.target.closest('.t'); if (!t || el.classList.contains('ok')) return;
        (t.parentElement === bank ? line : bank).append(t); el.classList.remove('no');
        if (!bank.children.length) el.classList.add(ok.includes($$('.t', line).map((x) => x.textContent).join(' ')) ? 'ok' : 'no');
      });
    },
    match(el) {
      let sel = null;
      el.addEventListener('click', (e) => {
        const b = e.target.closest('button'); if (!b || b.classList.contains('done')) return;
        const side = (x) => x.parentElement;
        if (!sel || side(sel) === side(b)) { sel?.classList.remove('sel'); sel = sel === b ? null : b; sel?.classList.add('sel'); return; }
        if (sel.dataset.k === b.dataset.k) {
          const pic = $('.slot', sel) ? sel : b; $('.slot', pic).textContent = b.dataset.k; [sel, b].forEach((x) => x.classList.add('done'));
        } else { b.classList.remove('miss'); void b.offsetWidth; b.classList.add('miss'); }
        sel.classList.remove('sel'); sel = null;
      });
    },
    builder(el) {
      const s = $('.sent .s', el), v = $('.sent .v', el);
      el.addEventListener('click', (e) => {
        const b = e.target.closest('.g button'); if (!b) return;
        $$('.g button', el).forEach((x) => x.setAttribute('aria-pressed', x === b)); s.textContent = b.textContent; v.textContent = b.dataset.v;
      });
    },
    machine(el) {
      const data = JSON.parse($('script', el).textContent), [s, v, c] = ['.m-s', '.m-v', '.m-c'].map((q) => $(q, el)), tr = $('.m-tr', el);
      let bag = [], cur = null;
      const next = () => {
        if (!bag.length) { bag = data.map((d) => [Math.random(), d]).sort((a, b) => a[0] - b[0]).map((d) => d[1]); if (bag[bag.length - 1] === cur) bag.reverse(); }
        cur = bag.pop(); s.textContent = cur[0]; v.textContent = '?'; c.textContent = cur[2] + '.'; tr.textContent = '';
      };
      $('.m-next', el).addEventListener('click', next);
      $('.m-show', el).addEventListener('click', () => { v.textContent = cur[1]; tr.textContent = cur[3]; });
      next();
    },
    fade(el) {
      el.addEventListener('click', (e) => { const b = e.target.closest('.seg button'); if (!b) return; el.dataset.level = b.dataset.l; $$('.seg button', el).forEach((x) => x.setAttribute('aria-pressed', x === b)); });
    },
  };
  $$('[data-w]').forEach((el) => W[el.dataset.w]?.(el));

  /* ---- ödev ---- */
  const LS = `odev-${LESSON}`;
  let st = { a: {}, t: {} };
  try { st = { ...st, ...JSON.parse(localStorage.getItem(LS) || '{}') }; } catch { /* yok say */ }
  const saveHw = () => { try { localStorage.setItem(LS, JSON.stringify(st)); } catch { /* yok say */ } };
  const items = $$('.mc', hw);
  items.forEach((f) => {
    const r = $(`input[value="${st.a[f.dataset.q]}"]`, f); if (r) r.checked = true;
    f.addEventListener('change', (e) => { st.a[f.dataset.q] = e.target.value; saveHw(); });
  });
  $$('[data-t]', hw).forEach((i) => {
    const out = i.nextElementSibling, set = () => { if (out?.classList.contains('print-ans')) out.textContent = i.value; };
    i.value = st.t[i.dataset.t] || ''; set(); i.addEventListener('input', () => { st.t[i.dataset.t] = i.value; set(); saveHw(); });
  });
  const scoreBox = $('.score', hw), scoreTxt = $('.score strong', hw), scoreMsg = $('.score span', hw);
  $('.grade', hw).addEventListener('click', () => {
    const empty = items.filter((f) => !$('input:checked', f));
    if (empty.length) {
      scoreTxt.textContent = ''; scoreMsg.textContent = `Önce boş soruları cevapla: ${empty.map((f) => f.dataset.q).join(', ')}`;
      scoreBox.hidden = false; empty[0].scrollIntoView({ block: 'center' }); $('input', empty[0]).focus({ preventScroll: true }); return;
    }
    let n = 0;
    items.forEach((f) => {
      const pick = $('input:checked', f), good = pick.value === f.dataset.ok, fb = $('.fb', f); if (good) n++;
      f.classList.add('graded'); $$('label', f).forEach((l) => { const v = $('input', l).value; l.classList.toggle('right', v === f.dataset.ok); l.classList.toggle('wrong', v === pick.value && !good); $('input', l).disabled = true; });
      fb.className = 'fb ' + (good ? 'good' : 'bad'); fb.textContent = (good ? 'Doğru. ' : 'Yanlış. ') + f.dataset.why;
    });
    st.score = n; st.best = Math.max(n, st.best || 0); st.total = items.length; saveHw();
    scoreTxt.textContent = `${n} / ${items.length}`;
    scoreMsg.textContent = n === items.length ? 'Hepsi doğru. Şimdi yazma bölümüne geç.' : n >= items.length * .7 ? 'İyi gidiyorsun. Yanlışların açıklamasını oku, sonra tekrar dene.' : 'Ders slaytlarına bir kez daha bak, sonra tekrar dene.';
    scoreBox.hidden = false; $('.retry', hw).hidden = false; scoreBox.scrollIntoView({ block: 'center' });
  });
  $('.retry', hw).addEventListener('click', () => {
    items.forEach((f) => { f.classList.remove('graded'); $$('label', f).forEach((l) => { l.classList.remove('right', 'wrong'); const i = $('input', l); i.disabled = false; i.checked = false; }); });
    st.a = {}; saveHw(); scoreBox.hidden = true; $('.retry', hw).hidden = true; items[0].scrollIntoView({ block: 'center' });
  });
  $('.print', hw)?.addEventListener('click', () => print());

  drawTimer(); route(); layout();
  window.__ders = { show, ink, pointer, setMode, setBoard };
})();
