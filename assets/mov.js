// v130: movimento discreto. Marca os elementos quando entram na tela; o CSS faz o resto.
// Observa a moldura da foto (figure), e não a imagem recortada, para a foto nunca ficar escondida.
(function(){
  if(!('IntersectionObserver' in window))return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var h=document.documentElement;h.classList.add('mov');
  var alvos=document.querySelectorAll('.divisor,.comp,.foto,.post');
  function marca(el){el.classList.add('in')}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){marca(e.target);io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:0});
  var alt=window.innerHeight||800;
  alvos.forEach(function(el){var r=el.getBoundingClientRect();if(r.top<alt&&r.bottom>0){marca(el)}else{io.observe(el)}});
  requestAnimationFrame(function(){h.classList.add('pronto')});
})();
