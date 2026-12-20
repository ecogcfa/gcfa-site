/* Cartões de serviço em bitmap: cada um desenha a sua ideia em pontilhado de 1 bit. */
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const W = 96, H = 72, BY = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  const sm = (a, b, x) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  // 1. lente: raios saindo de um centro escuro, abrindo e desfocando
  const RAYS = Array.from({length: 18}, (_, k) => ({ a: k / 18 * Math.PI * 2 + Math.sin(k * 7.1) * 0.12, w: 0.05 + 0.04 * ((Math.sin(k * 3.7) + 1) / 2), b: 0.55 + 0.45 * ((Math.sin(k * 5.3) + 1) / 2), s: Math.sin(k * 2.9) }));
  function lens(t){
    const ph = (t % 7000) / 7000, open = ph < 0.45 ? ph / 0.45 : 1, blur = ph < 0.45 ? 0 : ph < 0.85 ? (ph - 0.45) / 0.4 : 1, fade = ph < 0.85 ? 1 : 1 - (ph - 0.85) / 0.15;
    const ease = 1 - Math.pow(1 - open, 3), pupil = 0.2 - 0.06 * ease, reach = pupil + ease * 0.85;
    return (x, y) => {
      const dx = (x + .5) / W - .5, dy = ((y + .5) / H - .5) * H / W, r = Math.hypot(dx, dy) * 2, th = Math.atan2(dy, dx);
      if (r <= pupil) return 0;
      let v = 0;
      for (const R of RAYS) {
        const da = Math.abs(((th - R.a + t / 9000 * R.s) + Math.PI * 3) % (Math.PI * 2) - Math.PI), w = R.w * (1 + blur * 1.6);
        v += Math.exp(-(da * da) / (w * w)) * R.b / (1 + blur * 1.2) * Math.min(1, (r - pupil) / 0.12) * Math.max(0, 1 - Math.max(0, r - reach) / 0.25) * (1 - 0.35 * r);
      }
      return (v + blur * 0.1 * Math.max(0, 1 - Math.abs(r - 0.55) / 0.5)) * fade;
    };
  }
  // 2. planejamento: três caminhos saindo do mesmo ponto; um deles acende e um ponto percorre
  const bez = (p0, p1, p2, p3, n = 80) => Array.from({length: n + 1}, (_, i) => { const t = i / n, a = (1-t)**3, b = 3*(1-t)**2*t, c = 3*(1-t)*t*t, d = t**3; return [a*p0[0]+b*p1[0]+c*p2[0]+d*p3[0], a*p0[1]+b*p1[1]+c*p2[1]+d*p3[1]]; });
  const PATHS = [0.18, 0.5, 0.82].map(e => bez([10, 36], [40, 36], [52, e * H], [86, e * H]));
  function paths(t){
    const pick = Math.floor(t / 3200) % 3, ph = (t % 3200) / 3200, P = PATHS[pick], dot = P[Math.min(P.length - 1, Math.floor(sm(0.05, 0.85, ph) * (P.length - 1)))];
    return (x, y) => {
      let v = ((x % 8 === 4) && (y % 8 === 4)) ? 0.25 : 0;
      PATHS.forEach((pts, k) => { let d = 9; for (const p of pts) { const q = Math.hypot(p[0] - x, p[1] - y); if (q < d) d = q; }
        if (k === pick) v = Math.max(v, d < 1.3 ? 1 : d < 3 ? 0.35 : 0); else v = Math.max(v, d < 1 ? ((x + y) % 3 === 0 ? 1 : 0) : 0); });
      PATHS.forEach(pts => { const e = pts[pts.length - 1]; if (Math.max(Math.abs(e[0] - x), Math.abs(e[1] - y)) < 3.5) v = Math.max(v, 0.55); });
      if (Math.hypot(x - 10, y - 36) < 3.5) v = 1;
      if (Math.hypot(x - dot[0], y - dot[1]) < 3) v = 1;
      return v;
    };
  }
  // 3. regularização: colunas desiguais de débitos que se organizam num plano por etapas
  const COLS = Array.from({length: 9}, (_, i) => 0.25 + 0.65 * (((Math.sin(i * 78.233 + 4.1) * 43758.5453) % 1 + 1) % 1));
  function queue(t){
    const ph = (t % 6000) / 6000, k = sm(0.2, 0.6, ph), out = ph > 0.92 ? 1 - (ph - 0.92) / 0.08 : 1;
    const cw = 8, gap = 2, x0 = (W - (cw + gap) * COLS.length + gap) / 2, base = H - 10;
    return (x, y) => {
      if (y === base + 2 && x > 6 && x < W - 6) return 1;
      const i = Math.floor((x - x0) / (cw + gap)), cx = (x - x0) - i * (cw + gap);
      if (i < 0 || i >= COLS.length || cx >= cw) return 0;
      const h = (COLS[i] * (1 - k) + 0.35 * k) * (H - 22) * out, top = base - h;
      if (y > base || y < top) return 0;
      if (y < top + 2) return 1;
      return k > 0.98 ? 0.9 : 0.45;
    };
  }
  // 4. assessoria: calendário do mês, um dia acende por vez e os já revistos ficam marcados
  function calendar(t){
    const cols = 7, rows = 5, cs = 10, gx = (W - cols * cs) / 2, gy = (H - rows * cs) / 2, day = Math.floor(t / 380) % 38;
    return (x, y) => {
      const c = Math.floor((x - gx) / cs), r = Math.floor((y - gy) / cs);
      if (c < 0 || r < 0 || c >= cols || r >= rows) return 0;
      const ix = (x - gx) - c * cs, iy = (y - gy) - r * cs, n = r * cols + c;
      if (ix === 0 || iy === 0) return ((x + y) % 2) ? 0.6 : 0;
      if (ix < 2 || iy < 2 || ix > cs - 2 || iy > cs - 2) return 0;
      if (n === day) return 1;
      if (n < day) return 0.42;
      return 0;
    };
  }
  const KINDS = { lens, paths, queue, calendar };
  const items = [...document.querySelectorAll('canvas[data-svc]')].map(cv => { cv.width = W; cv.height = H; return { cv, g: cv.getContext('2d'), kind: cv.dataset.svc, vis: false }; });
  if (!items.length) return;
  function paint(it, t){
    const f = KINDS[it.kind](t), ink = getComputedStyle(it.cv).color, img = it.g.createImageData(W, H), d = img.data;
    const m = ink.match(/\d+/g) || [242, 242, 238];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (Math.min(1, f(x, y)) * 16 > BY[(y % 4) * 4 + (x % 4)] + 0.5) { const o = (y * W + x) * 4; d[o] = +m[0]; d[o+1] = +m[1]; d[o+2] = +m[2]; d[o+3] = 255; }
    }
    it.g.putImageData(img, 0, 0);
  }
  const io = new IntersectionObserver(es => es.forEach(e => { const it = items.find(i => i.cv === e.target); if (it) it.vis = e.isIntersecting; }));
  items.forEach(it => { io.observe(it.cv); paint(it, 2600); });
  if (still) return;
  let last = 0;
  const loop = t => { if (t - last > 1000 / 15) { last = t; items.forEach(it => { if (it.vis) paint(it, t); }); } requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})();
