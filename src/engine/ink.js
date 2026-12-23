/* Çizim katmanı. Çizgiler vektör olarak ve içerik koordinatında tutulur;
   böylece pencere boyutu, tam ekran ya da kaydırma değişse de yazı yerinde kalır. */
function createInk({ view, key, onChange, onTap, onAim, store }) {
  const $ = (s) => document.querySelector(s);
  const cvH = $('.ink.hl'), cvP = $('.ink.pn'), pad = $('.ink-pad');
  const cH = cvH.getContext('2d'), cP = cvP.getContext('2d');
  let pages = {}, tool = 'select', dpr = 1, live = null, erased = null, penSeen = 0;
  const opt = { pen: { color: '#1c1b4a', w: 5 }, hl: { color: '#ffe14d', w: 26 }, eraser: { w: 36 } };
  try { pages = JSON.parse(sessionStorage.getItem(store) || '{}'); } catch { pages = {}; }
  const page = () => { const p = (pages[key()] ||= { s: [] }); p.u ||= []; p.r ||= []; return p; };

  function save() {
    const out = {};
    for (const k in pages) if (pages[k].s.length) out[k] = { s: pages[k].s };
    try { sessionStorage.setItem(store, JSON.stringify(out)); } catch { /* depolama kapalı/dolu: çizim yine çalışır */ }
  }
  const commit = (next) => { const p = page(); p.u.push(p.s); if (p.u.length > 100) p.u.shift(); p.r = []; p.s = next; save(); redraw(); onChange(); };

  function seg(c, st, i, v) {
    const p = st.p, X = (n) => p[n * 3] * v.s + v.x, Y = (n) => p[n * 3 + 1] * v.s + v.y;
    c.lineWidth = st.t === 'hl' ? st.w * v.s : Math.max(.6, st.w * v.s * (.45 + p[i * 3 + 2] * 1.1));
    c.beginPath();
    if (i === 0) { c.moveTo(X(0), Y(0)); c.lineTo(X(0) + .01, Y(0)); }
    else {
      const a = i > 1 ? [(X(i - 2) + X(i - 1)) / 2, (Y(i - 2) + Y(i - 1)) / 2] : [X(0), Y(0)];
      c.moveTo(...a); c.quadraticCurveTo(X(i - 1), Y(i - 1), (X(i - 1) + X(i)) / 2, (Y(i - 1) + Y(i)) / 2);
    }
    c.stroke();
  }
  function tail(c, st, v) { // son orta noktadan gerçek uca
    const p = st.p, n = p.length / 3; if (n < 2) return;
    const g = (i, o) => p[i * 3 + o] * v.s + (o ? v.y : v.x);
    c.beginPath(); c.moveTo((g(n - 2, 0) + g(n - 1, 0)) / 2, (g(n - 2, 1) + g(n - 1, 1)) / 2); c.lineTo(g(n - 1, 0), g(n - 1, 1)); c.stroke();
  }
  function stroke(st, v, from = 0) {
    const c = st.t === 'hl' ? cH : cP;
    if (c.canvas.hidden) c.canvas.hidden = false;
    c.strokeStyle = st.c; c.lineCap = c.lineJoin = 'round';
    const n = st.p.length / 3;
    for (let i = from; i < n; i++) seg(c, st, i, v);
    tail(c, st, v);
  }
  function redraw() {
    const v = view();
    const all = [...(erased || page().s), ...(live ? [live] : [])];
    // Boş katman gizlenir: tam ekran bir katman boşken bile her işaretçi hareketini yavaşlatır.
    cvH.hidden = !all.some((st) => st.t === 'hl'); cvP.hidden = !all.some((st) => st.t !== 'hl');
    for (const c of [cH, cP]) { c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, innerWidth, innerHeight); }
    for (const st of all) stroke(st, v);
  }
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    for (const cv of [cvH, cvP]) { cv.width = Math.round(innerWidth * dpr); cv.height = Math.round(innerHeight * dpr); cv.style.width = innerWidth + 'px'; cv.style.height = innerHeight + 'px'; }
    redraw();
  }

  // Silgi yalnızca değdiği noktaları siler; çizgi gerekirse parçalara ayrılır.
  function dense(st) {
    const p = st.p, out = [p[0], p[1], p[2]];
    for (let i = 3; i < p.length; i += 3) {
      const x0 = p[i - 3], y0 = p[i - 2], d = Math.hypot(p[i] - x0, p[i + 1] - y0), n = Math.max(1, Math.ceil(d / 4));
      for (let k = 1; k <= n; k++) out.push(x0 + (p[i] - x0) * k / n, y0 + (p[i + 1] - y0) * k / n, p[i + 2]);
    }
    return { ...st, p: out };
  }
  function eraseAt(x, y, r) {
    let hit = false; const next = [];
    for (const st of erased) {
      const R = r + st.w / 2;
      let near = false;
      for (let i = 0; i < st.p.length && !near; i += 3) near = Math.hypot(st.p[i] - x, st.p[i + 1] - y) < R + 60;
      if (!near && st.p.length > 3) { // uzun ve seyrek parçalar için doğruya uzaklık
        for (let i = 3; i < st.p.length && !near; i += 3) near = segDist(st.p, i, x, y) < R;
      }
      if (!near) { next.push(st); continue; }
      const d = dense(st); let run = [], cut = false; const parts = [];
      for (let i = 0; i < d.p.length; i += 3) {
        if (Math.hypot(d.p[i] - x, d.p[i + 1] - y) < R) { cut = true; if (run.length) parts.push(run); run = []; }
        else run.push(d.p[i], d.p[i + 1], d.p[i + 2]);
      }
      if (!cut) { next.push(st); continue; }
      if (run.length) parts.push(run);
      hit = true;
      for (const p of parts) next.push({ ...st, p });
    }
    if (hit) { erased = next; redraw(); }
    return hit;
  }

  const segDist = (p, i, x, y) => { // noktanın, i. parçaya uzaklığı
    const k0 = Math.max(0, i - 3), ax = p[k0], ay = p[k0 + 1], bx = p[i], by = p[i + 1], L = (bx - ax) ** 2 + (by - ay) ** 2 || 1;
    const k = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / L));
    return Math.hypot(ax + k * (bx - ax) - x, ay + k * (by - ay) - y);
  };
  const inkAt = (x, y, r) => page().s.some((st) => { for (let i = 0; i < st.p.length; i += 3) if (segDist(st.p, i, x, y) < r + st.w / 2) return true; return false; });

  /* ---- Dokunma mı, çizim mi? ----
     Düğmenin üstünde kısa dokunuş düğmeye basar; TAP kadar sürüklenirse baştan itibaren çizgi olur.
     Az önce yazılan yerin hemen yanındaki dokunuş ise yazıdır (i noktası, nokta, virgül). */
  const TAP = { pen: 10, touch: 12, mouse: 6 }, WRITING_MS = 800, WRITING_PX = 80;
  const pt = (e) => { const v = view(); return [(e.clientX - v.x) / v.s, (e.clientY - v.y) / v.s, e.pointerType === 'pen' && e.pressure ? e.pressure : .5]; };
  const near = (v) => Math.round(v * 10) / 10;
  let active = null, mode = null, start = null, didErase = false, wrote = null, wroteTimer = 0;

  function writingNear(x, y) {
    if (!wrote || wrote.k !== key() || performance.now() - wrote.t > WRITING_MS) return false;
    return x > wrote.x0 - WRITING_PX && x < wrote.x1 + WRITING_PX && y > wrote.y0 - WRITING_PX && y < wrote.y1 + WRITING_PX;
  }
  // Şu anda bu noktaya dokunulursa basılacak öğe (yoksa null: çizilir).
  function tapTarget(x, y, el, tl) {
    if (!el) return null;
    if (tl === 'pen' && writingNear(x, y)) return null;
    if (tl === 'eraser') { const v = view(); if (inkAt((x - v.x) / v.s, (y - v.y) / v.s, opt.eraser.w / 2)) return null; }
    return el;
  }
  function begin([x, y, pr]) {
    if (mode === 'eraser') { erased = page().s; didErase = eraseAt(x, y, opt.eraser.w / 2); }
    else if (mode !== 'laser') { const o = opt[mode]; live = { t: mode, c: o.color, w: o.w, p: [near(x), near(y), Math.round(pr * 100) / 100] }; stroke(live, view()); }
  }
  function extend(pts) {
    if (erased) { for (const [x, y] of pts) didErase = eraseAt(x, y, opt.eraser.w / 2) || didErase; return; }
    if (!live) return;
    const from = live.p.length / 3;
    for (const [x, y, pr] of pts) {
      const n = live.p.length;
      if (Math.hypot(x - live.p[n - 3], y - live.p[n - 2]) < 1.2) continue;
      live.p.push(near(x), near(y), Math.round(pr * 100) / 100);
    }
    if (live.p.length / 3 > from) stroke(live, view(), from);
  }
  // Süren hareketi bitirir. Araç ya da slayt değişirken de çağrılır; yarım çizgi kaybolmaz ve yanlış slayta geçmez.
  function finish(tapped = false) {
    if (active === null) return;
    const id = active, el = tapped && start?.el; active = null; start = null;
    if (pad.hasPointerCapture(id)) pad.releasePointerCapture(id);
    if (erased) { const e2 = erased; erased = null; if (didErase) commit(e2); didErase = false; }
    if (live) {
      const st = live, v = view(); live = null;
      if (st.t === 'pen') {
        const xs = st.p.filter((_, i) => i % 3 === 0).map((n) => n * v.s + v.x), ys = st.p.filter((_, i) => i % 3 === 1).map((n) => n * v.s + v.y);
        wrote = { k: key(), t: performance.now(), x0: Math.min(...xs), x1: Math.max(...xs), y0: Math.min(...ys), y1: Math.max(...ys) };
        clearTimeout(wroteTimer); wroteTimer = setTimeout(onAim, WRITING_MS + 20);
      }
      commit([...page().s, st]);
    }
    mode = null;
    if (el) onTap(el);
    onAim();
  }

  pad.addEventListener('pointerdown', (e) => {
    if (e.button > 0 && e.button !== 5) return;
    if (e.pointerType === 'pen') penSeen = Date.now();
    if (e.pointerType === 'touch' && Date.now() - penSeen < 4000) return; // avuç içi
    if (active !== null) return;
    e.preventDefault(); active = e.pointerId; pad.setPointerCapture(active);
    document.activeElement?.blur?.();
    mode = e.pointerType === 'pen' && (e.buttons & 32) ? 'eraser' : tool;
    const el = tapTarget(e.clientX, e.clientY, hitTest(e.clientX, e.clientY).el, mode);
    start = { x: e.clientX, y: e.clientY, el, pts: [pt(e)] };
    if (!el) begin(start.pts[0]);
    onAim();
  });
  pad.addEventListener('pointermove', (e) => {
    if (e.pointerType === 'pen') penSeen = Date.now();
    if (e.pointerId !== active) return;
    const list = e.getCoalescedEvents?.() || [], pts = (list.length ? list : [e]).map(pt);
    if (start.el) {
      start.pts.push(...pts);
      if (Math.hypot(e.clientX - start.x, e.clientY - start.y) < (TAP[e.pointerType] || 6)) return;
      start.el = null; begin(start.pts[0]); extend(start.pts.slice(1)); onAim(); return;
    }
    extend(pts);
  });
  pad.addEventListener('pointerup', (e) => { if (e.pointerId === active) finish(true); });
  for (const t of ['pointercancel', 'lostpointercapture']) pad.addEventListener(t, (e) => { if (e.pointerId === active) finish(); });
  pad.addEventListener('contextmenu', (e) => e.preventDefault());

  return {
    opt, redraw, resize, finish,
    get busy() { return active; },
    // İşaretçinin şekli buradan gelir: dokununca ne olacaksa onu gösterir.
    aim(x, y, el) {
      const tl = active === null ? tool : mode, o = opt[tl] || {};
      return { el: active === null ? tapTarget(x, y, el, tl) : start.el, tool: tl, color: o.color, size: o.w && o.w * view().s };
    },
    get tool() { return tool; },
    setTool(t) { finish(); tool = t; document.body.classList.toggle('drawing', t !== 'select'); onChange(); },
    undo() { finish(); wrote = null; const p = page(); if (!p.u.length) return; p.r.push(p.s); p.s = p.u.pop(); save(); redraw(); onChange(); },
    redo() { finish(); const p = page(); if (!p.r.length) return; p.u.push(p.s); p.s = p.r.pop(); save(); redraw(); onChange(); },
    clear() { finish(); wrote = null; if (page().s.length) commit([]); },
    can() { const p = page(); return { undo: !!p.u.length, redo: !!p.r.length, clear: !!p.s.length }; },
    strokes: () => page().s,
  };
}
