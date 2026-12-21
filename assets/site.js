{
  for (const c of document.querySelectorAll('.carousel')) {
    const t = c.querySelector('.track');
    const prev = c.querySelector('.prev');
    const next = c.querySelector('.next');
    const bar = c.querySelector('.progress i');
    const items = [...t.children];
    items.forEach((li, i) => {
      const n = document.createElement('span');
      n.className = 'count';
      n.setAttribute('aria-hidden', 'true');
      n.textContent = (i + 1) + ' / ' + items.length;
      li.appendChild(n);
    });
    const step = () => (items[0] ? items[0].getBoundingClientRect().width : t.clientWidth);
    const update = () => {
      const max = t.scrollWidth - t.clientWidth;
      c.classList.toggle('fits', max <= 2);
      prev.disabled = t.scrollLeft <= 2;
      next.disabled = t.scrollLeft >= max - 2;
      if (bar) {
        const seen = max > 0 ? (t.scrollLeft + t.clientWidth) / t.scrollWidth : 1;
        bar.style.width = Math.min(100, seen * 100) + '%';
      }
    };
    const smooth = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    prev.addEventListener('click', () => t.scrollBy({ left: -step(), behavior: smooth }));
    next.addEventListener('click', () => t.scrollBy({ left: step(), behavior: smooth }));
    t.tabIndex = 0;
    t.setAttribute('aria-label', c.dataset.label || 'Carrossel');
    t.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
    });
    t.addEventListener('scroll', update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(t);
    update();
  }
}
{
  const h = document.querySelector('header');
  let last = window.scrollY, ticking = false;
  const run = () => {
    const y = window.scrollY;
    h.classList.toggle('small', y > 40);
    if (y > 120 && y > last + 4) h.classList.add('hide');
    else if (y < last - 4 || y <= 120) h.classList.remove('hide');
    last = y;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(run); }
  }, { passive: true });
  h.addEventListener('focusin', () => h.classList.remove('hide'));
}
{
  const r = document.querySelector('.rotator');
  if (r) {
    const slides = [...r.querySelectorAll('.slide')];
    const labels = [...r.querySelectorAll('.labels li')];
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = 0;
    const show = n => {
      slides.forEach((s, k) => s.classList.toggle('on', k === n));
      labels.forEach((l, k) => l.classList.toggle('on', k === n));
    };
    if (!still && slides.length > 1) {
      setInterval(() => { if (!document.hidden) { i = (i + 1) % slides.length; show(i); } }, 4000);
    }
  }
}
/* v68: o rodapé chega aos poucos quando entra na tela (sem movimento para quem pede menos movimento). */
(function(){
  var f=document.querySelector('footer.rodape'); if(!f||!('IntersectionObserver' in window))return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  f.classList.add('rp-espera');
  new IntersectionObserver(function(es,o){if(es[0].isIntersecting){f.classList.add('rp-chegou');o.disconnect();}},{rootMargin:'0px 0px -12% 0px'}).observe(f);
})();
/* v72: linha de progresso da leitura dentro do menu de cima (no lugar do índice lateral). */
(function(){
  var p=document.querySelector('header .h-prog'); if(!p)return;
  var raf=0;
  function upd(){raf=0;var d=document.documentElement,max=d.scrollHeight-innerHeight;p.style.transform='scaleX('+(max>0?Math.min(1,scrollY/max):0).toFixed(4)+')';}
  addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(upd);},{passive:true});
  addEventListener('resize',upd);upd();
})();
