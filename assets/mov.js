// v129: movimento discreto. Marca os elementos quando entram na tela; o CSS faz o resto.
(function(){
  if(!('IntersectionObserver' in window))return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var h=document.documentElement;h.classList.add('mov');
  var alvos=document.querySelectorAll('.divisor,.comp,.foto img,.post');
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -12% 0px',threshold:.05});
  alvos.forEach(function(el){io.observe(el)});
  requestAnimationFrame(function(){h.classList.add('pronto')});
})();
