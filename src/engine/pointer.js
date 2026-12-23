/* Sayfanın kendi işaretçisi. Sistem imleci ilk fare/kalem hareketinde gizlenir ve yerini
   yalnızca bu öğe alır; şekli her değişiklikte son konumdan yeniden hesaplanır.
   Böylece araç, slayt ya da cihaz değişse de işaretçi kaybolmaz ve ekran paylaşımında görünür. */
const TAPPABLE = 'button, a[href], label, input, textarea, select, summary';
const isField = (el) => el.matches('textarea, select, input:not([type=radio]):not([type=checkbox])');

// Verilen noktada, çizim yüzeyinin altında kalan tıklanabilir öğe.
function hitTest(x, y) {
  const all = document.elementsFromPoint(x, y), onPad = !!all[0]?.classList.contains('ink-pad');
  const el = all[onPad ? 1 : 0]?.closest(TAPPABLE);
  return { onPad, bar: !!all[0]?.closest('.bar, .strip'), el: el && !el.disabled && !el.control?.disabled ? el : null };
}

function createPointer({ ink }) {
  const root = document.documentElement, el = document.querySelector('.ptr'), ring = el.querySelector('.ring');
  const cv = document.querySelector('.trail'), c = cv.getContext('2d');
  const RED = '#f3261b', still = matchMedia('(prefers-reduced-motion: reduce)');
  let at = null, shown = false, trail = [], raf = 0, moveRaf = 0, dpr = 1;

  function kind() {
    // Çizim sürerken altta ne olduğu sonucu değiştirmez; aramaya gerek yok.
    const h = ink.busy !== null ? { onPad: true, bar: false, el: null } : hitTest(at.x, at.y), aim = h.onPad ? ink.aim(at.x, at.y, h.el) : { el: h.el, tool: 'select' };
    if (aim.tool === 'laser') return { k: 'laser', on: !!aim.el };
    if (aim.el) return { k: isField(aim.el) ? 'text' : 'hand', on: true, bar: h.bar };
    return { k: aim.tool === 'select' ? 'arrow' : aim.tool, on: false, bar: h.bar, color: aim.color, size: aim.size };
  }
  function refresh() {
    if (trail.length && ink.tool !== 'laser') clearTrail();
    if (!at) return;
    el.style.transform = `translate(${at.x}px,${at.y}px)`; el.hidden = !shown;
    if (!shown) return;
    const s = kind();
    el.dataset.kind = s.k; el.classList.toggle('on', s.on); el.classList.toggle('calm', !!s.bar);
    if (s.color) el.style.setProperty('--pc', s.color);
    if (s.size) el.style.setProperty('--d', Math.max(7, s.size) + 'px');
  }
  function pulse() {
    if (!still.matches) ring.animate([{ opacity: 1, transform: 'scale(.35)' }, { opacity: 0, transform: 'scale(1.5)' }], { duration: 420, easing: 'ease-out' });
  }

  /* Lazer izi: havada kısa, basılıyken daha uzun kalır. Slayta yazılmaz.
     Tuval yalnızca izin kapladığı alan kadardır; tam ekran tuval hareketi yavaşlatır. */
  function draw() {
    raf = 0; const now = performance.now();
    while (trail.length && now - trail[0].t > trail[0].life) trail.shift();
    cv.hidden = !trail.length;
    if (!trail.length) { cv.width = cv.height = 1; return; }
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (const p of trail) { x0 = Math.min(x0, p.x); y0 = Math.min(y0, p.y); x1 = Math.max(x1, p.x); y1 = Math.max(y1, p.y); }
    x0 = Math.floor(x0) - 8; y0 = Math.floor(y0) - 8;
    const w = Math.ceil((x1 - x0 + 8) / 64) * 64, h = Math.ceil((y1 - y0 + 8) / 64) * 64; // 64'lük adım: her karede yeniden boyutlanmasın
    if (cv.width !== w * dpr || cv.height !== h * dpr) { cv.width = w * dpr; cv.height = h * dpr; cv.style.width = w + 'px'; cv.style.height = h + 'px'; }
    cv.style.transform = `translate(${x0}px,${y0}px)`;
    c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); c.setTransform(dpr, 0, 0, dpr, -x0 * dpr, -y0 * dpr);
    c.strokeStyle = RED; c.lineCap = c.lineJoin = 'round';
    for (let i = 1; i < trail.length; i++) {
      const a = trail[i - 1], b = trail[i], left = 1 - (now - b.t) / b.life; if (b.first || left <= 0) continue;
      c.lineWidth = 1 + 11 * left; c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();
    }
    raf = requestAnimationFrame(draw);
  }
  function clearTrail() { trail = []; raf ||= requestAnimationFrame(draw); }
  function addTrail(e) {
    const t = performance.now(), list = e.getCoalescedEvents?.() || [], last = trail[trail.length - 1];
    let first = !last || t - last.t > 150;
    for (const p of list.length ? list : [e]) { trail.push({ x: p.clientX, y: p.clientY, t, life: e.buttons ? 1300 : 380, first }); first = false; }
    raf ||= requestAnimationFrame(draw);
  }

  function track(e) {
    if (ink.busy !== null && e.pointerId !== ink.busy) return; // çizerken ikinci cihaz işaretçiyi kaçırmasın
    if (ink.tool === 'laser' && e.target.classList?.contains('ink-pad')) addTrail(e);
    if (e.pointerType === 'touch') return; // parmakta işaretçi gerekmez
    at = { x: e.clientX, y: e.clientY }; shown = true;
    if (!root.classList.contains('own-cursor')) root.classList.add('own-cursor');
    // Hareket karede bir kez işlenir; basma ve bırakma beklemez.
    if (e.type === 'pointermove' || e.type === 'pointerover') moveRaf ||= requestAnimationFrame(() => { moveRaf = 0; refresh(); });
    else refresh();
  }
  for (const t of ['pointerover', 'pointermove', 'pointerdown', 'pointerup']) addEventListener(t, track, { capture: true, passive: true });
  addEventListener('pointerdown', (e) => { if (e.pointerType !== 'touch' && ink.tool === 'select' && hitTest(e.clientX, e.clientY).el) pulse(); }, { passive: true });
  // Fare pencereden çıkınca gizlenir. Kalem havaya kalkınca son gösterdiği yerde kalır.
  root.addEventListener('pointerleave', (e) => {
    const edge = e.clientX < 3 || e.clientY < 3 || e.clientX > innerWidth - 4 || e.clientY > innerHeight - 4;
    if (e.pointerType === 'mouse' || edge) { shown = false; refresh(); }
  });
  document.addEventListener('click', () => setTimeout(refresh)); // tıklama düğmeyi kapatmış ya da kaldırmış olabilir

  return {
    refresh, pulse, clearTrail,
    resize() { dpr = Math.min(Math.ceil(devicePixelRatio || 1), 2); refresh(); },
  };
}
