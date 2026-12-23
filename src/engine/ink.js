/* Çizim katmanı. Çizgiler vektör olarak ve içerik koordinatında tutulur;
   böylece pencere boyutu, tam ekran ya da kaydırma değişse de yazı yerinde kalır. */
function createInk({ view, key, onChange, store }) {
  const $ = (s) => document.querySelector(s);
  const cvH = $('.ink.hl'), cvP = $('.ink.pn'), pad = $('.ink-pad'), nib = $('.nib');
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
    c.strokeStyle = st.c; c.lineCap = c.lineJoin = 'round';
    const n = st.p.length / 3;
    for (let i = from; i < n; i++) seg(c, st, i, v);
    tail(c, st, v);
  }
  function redraw() {
    const v = view();
    for (const c of [cH, cP]) { c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, innerWidth, innerHeight); }
    for (const st of erased || page().s) stroke(st, v);
    if (live) stroke(live, v);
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
        for (let i = 3; i < st.p.length && !near; i += 3) {
          const ax = st.p[i - 3], ay = st.p[i - 2], bx = st.p[i], by = st.p[i + 1], L = (bx - ax) ** 2 + (by - ay) ** 2 || 1;
          const k = Math.max(0, Math.min(1, ((x - ax) * (bx - ax) + (y - ay) * (by - ay)) / L));
          near = Math.hypot(ax + k * (bx - ax) - x, ay + k * (by - ay) - y) < R;
        }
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

  const pt = (e) => { const v = view(); return [(e.clientX - v.x) / v.s, (e.clientY - v.y) / v.s, e.pointerType === 'pen' && e.pressure ? e.pressure : .5]; };
  const isEraser = (e) => tool === 'eraser' || (e.pointerType === 'pen' && (e.buttons & 32));
  const near = (v) => Math.round(v * 10) / 10;
  let active = null, didErase = false;

  pad.addEventListener('pointerdown', (e) => {
    if (e.button > 0 && e.button !== 5) return;
    if (e.pointerType === 'pen') penSeen = Date.now();
    if (e.pointerType === 'touch' && Date.now() - penSeen < 4000) return; // avuç içi
    if (active !== null) return;
    e.preventDefault(); active = e.pointerId; pad.setPointerCapture(active);
    document.activeElement?.blur?.();
    const [x, y, pr] = pt(e);
    if (isEraser(e)) { erased = page().s; didErase = eraseAt(x, y, opt.eraser.w / 2); }
    else { const o = opt[tool]; live = { t: tool, c: o.color, w: o.w, p: [near(x), near(y), Math.round(pr * 100) / 100] }; stroke(live, view()); }
  });
  pad.addEventListener('pointermove', (e) => {
    showNib(e);
    if (e.pointerId !== active) return;
    const list = e.getCoalescedEvents?.() || []; if (!list.length) list.push(e);
    if (erased) { for (const c of list) { const [x, y] = pt(c); didErase = eraseAt(x, y, opt.eraser.w / 2) || didErase; } return; }
    if (!live) return;
    const from = live.p.length / 3;
    for (const c of list) {
      const [x, y, pr] = pt(c), n = live.p.length;
      if (Math.hypot(x - live.p[n - 3], y - live.p[n - 2]) < 1.2) continue;
      live.p.push(near(x), near(y), Math.round(pr * 100) / 100);
    }
    if (live.p.length / 3 > from) stroke(live, view(), from);
  });
  const up = (e) => {
    if (e.pointerId !== active) return; active = null;
    if (erased) { const e2 = erased; erased = null; if (didErase) commit(e2); didErase = false; return; }
    if (live) { const st = live; live = null; commit([...page().s, st]); }
  };
  pad.addEventListener('pointerup', up); pad.addEventListener('pointercancel', up);
  pad.addEventListener('pointerleave', () => { nib.style.display = 'none'; });
  pad.addEventListener('contextmenu', (e) => e.preventDefault());

  function showNib(e) {
    const er = isEraser(e), o = er ? opt.eraser : opt[tool]; if (!o) return;
    const d = Math.max(7, o.w * view().s);
    nib.style.cssText = `display:block;width:${d}px;height:${d}px;background:${er ? '#ffffffb0' : o.color + (tool === 'hl' ? '90' : '')};transform:translate(${e.clientX - d / 2}px,${e.clientY - d / 2}px)`;
  }

  return {
    opt, redraw, resize,
    get tool() { return tool; },
    setTool(t) { tool = t; document.body.classList.toggle('drawing', t !== 'select'); nib.style.display = 'none'; onChange(); },
    undo() { const p = page(); if (!p.u.length) return; p.r.push(p.s); p.s = p.u.pop(); save(); redraw(); onChange(); },
    redo() { const p = page(); if (!p.r.length) return; p.u.push(p.s); p.s = p.r.pop(); save(); redraw(); onChange(); },
    clear() { if (page().s.length) commit([]); },
    can() { const p = page(); return { undo: !!p.u.length, redo: !!p.r.length, clear: !!p.s.length }; },
    strokes: () => page().s,
  };
}
