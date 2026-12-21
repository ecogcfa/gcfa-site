/* v29: dois movimentos ligados à rolagem, sem biblioteca externa.
   zoom: a foto começa aberta e se aproxima enquanto a seção passa.
   parallax: a foto do convite final corre mais devagar que o texto.
   Quem desligou as animações no aparelho vê tudo parado. */
(function(){
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');
  var els=[].slice.call(document.querySelectorAll('[data-motion]'));
  if(!els.length)return;
  function still(){els.forEach(function(el){var img=el.querySelector('img');if(img)img.style.transform='';});}
  var ticking=false;
  function frame(){
    ticking=false;
    if(reduce&&reduce.matches){still();return;}
    var vh=window.innerHeight;
    els.forEach(function(el){
      var r=el.getBoundingClientRect();
      if(r.bottom<-vh*0.2||r.top>vh*1.2)return;
      var p=(vh-r.top)/(vh+r.height); /* 0 quando entra por baixo, 1 quando sai por cima */
      p=Math.max(0,Math.min(1,p));
      var img=el.querySelector('img'); if(!img)return;
      if(el.dataset.motion==='zoom'){
        img.style.transform='scale('+(1+0.28*p).toFixed(4)+')';
      }else{
        img.style.transform='translate3d(0,'+((p-0.5)*-24).toFixed(2)+'%,0)';
      }
    });
  }
  function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(frame);}}
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  if(reduce&&reduce.addEventListener)reduce.addEventListener('change',frame);
  frame();
})();

/* v32: o número da dívida ativa conta de 0 até o valor quando entra na tela. */
(function(){
  var el=document.querySelector('[data-count]'); if(!el)return;
  var end=parseInt(el.getAttribute('data-count'),10)||0;
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduce||!('IntersectionObserver' in window)){el.textContent=end;return;}
  el.textContent='0';
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return; io.disconnect();
      var t0=null,dur=1600;
      function step(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/dur);var k=1-Math.pow(1-p,3);el.textContent=Math.round(end*k);if(p<1)requestAnimationFrame(step);}
      requestAnimationFrame(step);
    });
  },{threshold:0.5});
  io.observe(el);
})();
