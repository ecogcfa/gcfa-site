/* Cruz da saúde em bitmap de 1 bit, com volume: a face é lisa e cheia, as laterais em pontilhado.
   Parada na maior parte do tempo; a cada 4 s se desfaz em pontos e volta.
   Cor vem do CSS (preto no claro, branco no escuro). Parada para quem pede menos movimento. */
(() => {
  const N = 96, D = 11, A = 31, B = 55, LO = 8, HI = 78;
  const BY = [0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
  const face = (x, y) => (x >= A && x < B && y >= LO && y < HI) || (y >= A && y < B && x >= LO && x < HI);
  const ink = new Uint8Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    if (face(x, y)) { ink[y * N + x] = 1; continue; }
    for (let k = 1; k <= D; k++) {
      const px = x - k, py = y - k;
      if (!face(px, py)) continue;
      const right = !face(px + 1, py);                       // lateral direita: mais escura
      const depth = k / D;                                    // some aos poucos no fundo
      const dens = (right ? 0.78 : 0.42) * (1 - depth * 0.45);
      ink[y * N + x] = dens * 16 > BY[(y % 4) * 4 + (x % 4)] + 0.5 ? 1 : 0;
      break;
    }
  }
  const rank = new Int32Array(N * N);
  [...Array(N * N).keys()].map(i => [i, ((Math.sin(i * 12.9898) * 43758.5453) % 1 + 1) % 1])
    .sort((a, b) => a[1] - b[1]).forEach((a, i) => { rank[a[0]] = i; });
  const level = t => { const ph = (t % 4000) / 4000;
    if (ph < 0.68) return 1; if (ph < 0.8) return 1 - (ph - 0.68) / 0.12; if (ph < 0.84) return 0; if (ph < 0.96) return (ph - 0.84) / 0.12; return 1; };
  const cvs = [...document.querySelectorAll('canvas.cross')];
  if (!cvs.length) return;
  const items = cvs.map(cv => { cv.width = N; cv.height = N; return { cv, g: cv.getContext('2d'), vis: false, k: -1, c: '' }; });
  const paint = (it, k) => {
    const c = getComputedStyle(it.cv).color || '#000000';
    if (k === it.k && c === it.c) return; it.k = k; it.c = c;
    const g = it.g; g.clearRect(0, 0, N, N); g.fillStyle = c;
    const lim = k * N * N;
    for (let i = 0; i < N * N; i++) if (ink[i] && rank[i] < lim) g.fillRect(i % N, (i / N) | 0, 1, 1);
  };
  items.forEach(it => paint(it, 1));
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => { const it = items.find(i => i.cv === e.target); if (it) it.vis = e.isIntersecting; }));
  items.forEach(it => io.observe(it.cv));
  let last = 0;
  const loop = t => { if (t - last > 1000 / 24) { last = t; const k = level(t); items.forEach(it => { if (it.vis && it.cv.offsetParent) paint(it, k); }); } requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
})();
