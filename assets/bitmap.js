/* Elementos em bitmap da GCFA: meio-tom (contato) e mar de pixels (rodapé). Desenho leve em canvas. */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const draw = {
    // meio-tom: luz no canto de cima à direita, em vaivém de onda
    halftone(g, w, h, t) {
      const step = Math.max(7, w / 46), sw = Math.sin(t / 1600), R = Math.hypot(w, h);
      const cx = w * (0.82 + 0.16 * sw), cy = -h * 0.05;
      for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) {
        const wave = 0.14 * Math.sin(x / w * 6 - sw * 3 + y / h * 2);
        const k = 1 - Math.hypot(x - cx, y - cy) / (R * 0.8) + wave;
        if (k <= 0.05) continue;
        const r = step * 0.45 * Math.min(1, k * 1.3);
        g.beginPath();
        if (k < 0.3) { g.moveTo(x - r, y - r); g.lineTo(x + r, y + r); g.moveTo(x + r, y - r); g.lineTo(x - r, y + r); g.stroke(); }
        else { g.arc(x, y, r, 0, 7); g.fill(); }
      }
    },
    // mar de pixels: superfície que sobe e volta, da esquerda para a direita
    sea(g, w, h, t) {
      const cs = Math.max(4, Math.min(9, w / 150)), cols = Math.ceil(w / cs), rows = Math.ceil(h / cs);
      const sw = Math.sin(t / 1300), tide = 0.42 + 0.1 * Math.sin(t / 2600);
      for (let c = 0; c < cols; c++) {
        const u = c / cols;
        const surf = rows * (tide + 0.12 * Math.sin(u * 7 - sw * 3.4) + 0.05 * Math.sin(u * 19 + sw * 2));
        for (let r = Math.max(0, Math.floor(surf) - 4); r < rows; r++) {
          const d = r - surf;
          const rnd = ((Math.sin(c * 91.7 + r * 47.3 + (d < 2 ? Math.floor(t / 160) : 0)) * 43758.5) % 1 + 1) % 1;
          const p = d < 0 ? 0.35 + d * 0.08 : Math.min(1, 0.55 + d / rows * 2.2);
          if (rnd < p) g.fillRect(c * cs + 0.5, r * cs + 0.5, cs - 1, cs - 1);
        }
      }
    }
  };
  const items = [...document.querySelectorAll('canvas[data-bitmap]')].map(cv => ({ cv, g: cv.getContext('2d'), kind: cv.dataset.bitmap, w: 0, h: 0, vis: false }));
  if (!items.length) return;
  const fit = it => {
    const r = it.cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1);
    it.w = r.width; it.h = r.height; it.cv.width = Math.round(r.width * d); it.cv.height = Math.round(r.height * d);
    it.g.setTransform(d, 0, 0, d, 0, 0);
  };
  const paint = (it, t) => {
    const ink = getComputedStyle(it.cv).color;
    it.g.clearRect(0, 0, it.w, it.h); it.g.fillStyle = ink; it.g.strokeStyle = ink; it.g.lineWidth = 1;
    draw[it.kind](it.g, it.w, it.h, t);
  };
  const ro = new ResizeObserver(() => items.forEach(it => { fit(it); paint(it, still ? 2000 : performance.now()); }));
  const io = new IntersectionObserver(es => es.forEach(e => { const it = items.find(i => i.cv === e.target); if (it) it.vis = e.isIntersecting; }));
  items.forEach(it => { ro.observe(it.cv); io.observe(it.cv); });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => items.forEach(it => paint(it, performance.now())));
  if (still) return;
  let last = 0;
  const loop = t => { if (t - last > 50) { last = t; items.forEach(it => { if (it.vis) paint(it, t); }); } requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})();
