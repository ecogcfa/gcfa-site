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

/* v37: o único movimento do site. "O caminho" vira uma linha do tempo que corre
   na horizontal enquanto a tela fica presa na seção. Quem pediu menos movimento,
   ou usa uma tela muito baixa, vê a lista vertical de sempre. */
(function(){
  var sec=document.querySelector('section.tl'); if(!sec)return;
  var mq=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)');
  var pin=sec.querySelector('.tl-pin'),view=sec.querySelector('.tl-view'),track=sec.querySelector('.tl-track');
  var lis=[].slice.call(sec.querySelectorAll('.tl-steps li'));
  var dist=0,tk=false,nat=0,pinTop=0;
  function off(){sec.classList.remove('tl-on');pin.style.top='';sec.style.height='';view.style.width='';track.style.transform='';lis.forEach(function(li){li.classList.remove('on');});}
  function layout(){
    if((mq&&mq.matches)||window.innerHeight<620){off();return;}
    sec.classList.add('tl-on');
    view.style.width='';
    var left=view.getBoundingClientRect().left;
    view.style.width=(document.documentElement.clientWidth-left)+'px';
    dist=Math.max(0,track.scrollWidth-view.clientWidth+24);
    var wideTl=window.matchMedia('(min-width:861px)').matches;
    pin.style.top=wideTl?Math.max(80,Math.round((window.innerHeight-pin.offsetHeight)/2))+'px':'';
    sec.style.height='';
    pin.style.position='static';nat=pin.offsetTop;pin.style.position='';
    pinTop=parseFloat(pin.style.top)||0;
    sec.style.height=(sec.offsetHeight+dist)+'px';
    frame();
  }
  function frame(){
    tk=false; if(!sec.classList.contains('tl-on'))return;
    var top=sec.getBoundingClientRect().top+nat;
    var p=dist?Math.max(0,Math.min(1,(pinTop-top)/dist)):0;
    var x=p*dist;
    track.style.transform='translate3d('+(-x).toFixed(1)+'px,0,0)';
    var vw=view.clientWidth;
    lis.forEach(function(li,i){li.classList.toggle('on',i===0||li.offsetLeft-x<vw*0.55);});
  }
  window.addEventListener('scroll',function(){if(!tk){tk=true;requestAnimationFrame(frame);}},{passive:true});
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(layout,120);});
  window.addEventListener('load',layout);
  if(document.fonts&&document.fonts.ready)document.fonts.ready.then(layout);
  if(mq&&mq.addEventListener)mq.addEventListener('change',layout);
  layout();
})();

/* v37: o índice lateral marca a seção que está na tela (sem animação). */
(function(){
  var links=[].slice.call(document.querySelectorAll('.toc a')); if(!links.length||!('IntersectionObserver' in window))return;
  var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a;});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.remove('on');});var a=map[e.target.id];if(a)a.classList.add('on');}});},{rootMargin:'-45% 0px -50% 0px'});
  Object.keys(map).forEach(function(id){var el=document.getElementById(id);if(el)io.observe(el);});
})();
(function(){
  var t=document.querySelector('.toc'),f=document.querySelector('footer');
  if(!t||!f||!('IntersectionObserver' in window))return;
  new IntersectionObserver(function(es){t.classList.toggle('off',es[0].isIntersecting);},{rootMargin:'0px 0px -30% 0px'}).observe(f);
})();
/* v64/v65: o índice lateral some enquanto uma seção imersiva (foto de ponta a ponta) passa por trás dele, e volta depois. */
(function(){
  var t=document.querySelector('.toc'),els=[].slice.call(document.querySelectorAll('[data-imersivo]'));
  if(!t||!els.length||!('IntersectionObserver' in window))return;
  var on=new Set();
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)on.add(e.target);else on.delete(e.target);});t.classList.toggle('off-foto',on.size>0);},{rootMargin:'-12% 0px -55% 0px'});
  els.forEach(function(el){io.observe(el);});
})();
/* v65: luz e sombra que andam sobre a foto das três perguntas conforme a rolagem (--p vai de 0 a 1). */
(function(){
  var f=document.querySelector('.imersiva'); if(!f)return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){f.style.setProperty('--p','.5');return;}
  var raf=0;
  function upd(){raf=0;var r=f.getBoundingClientRect(),h=innerHeight;var p=(h-r.top)/(h+r.height);p=Math.max(0,Math.min(1,p));f.style.setProperty('--p',p.toFixed(4));}
  function req(){if(!raf)raf=requestAnimationFrame(upd);}
  addEventListener('scroll',req,{passive:true});addEventListener('resize',req);upd();
})();
/* v75: a nota "sai da impressora". Quando entra na tela, as linhas aparecem uma a uma,
   como um cupom sendo impresso, e cada número roda até o valor, como um contador de caixa,
   terminando no total. Sem script ou com menos movimento, a nota aparece pronta. */
(function(){
  var c=document.querySelector('.cupom'); if(!c||!('IntersectionObserver' in window))return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var linhas=[];
  [].slice.call(c.children).forEach(function(el){
    if(el.tagName==='UL'){[].slice.call(el.children).forEach(function(li){linhas.push(li);});}else linhas.push(el);
  });
  c.classList.add('imprime');
  function fmt(v,d){return v.toFixed(d).replace('.',',');}
  function rola(el,dur){
    var fim=parseFloat(el.getAttribute('data-num')),ini=parseFloat(el.getAttribute('data-from')||'0'),d=parseInt(el.getAttribute('data-dec')||'0',10);
    var t0=null;
    function passo(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/dur);
      var k=p<1?Math.floor((1-Math.pow(1-p,3))*24)/24:1; /* sobe em degraus, como um contador de caixa */
      el.textContent=fmt(ini+(fim-ini)*k,d); if(p<1)requestAnimationFrame(passo);}
    el.textContent=fmt(ini,d); requestAnimationFrame(passo);
  }
  var io=new IntersectionObserver(function(es){
    if(!es[0].isIntersecting)return; io.disconnect();
    linhas.forEach(function(el,i){
      setTimeout(function(){
        el.classList.add('on');
        [].slice.call(el.querySelectorAll('.c-num')).forEach(function(n){rola(n,n.classList.contains('c-num-total')?1600:900);});
        if(el.classList.contains('c-num'))rola(el,900);
      },120+i*85);
    });
    setTimeout(function(){c.classList.add('impressa');},120+linhas.length*85+400);
  },{threshold:0.2});
  io.observe(c);
})();
/* v77: as notas de trás se mexem com a rolagem, cada uma numa velocidade, como papéis
   soltos sobre a mesa. A da frente fica firme para ser lida. Parado com menos movimento. */
(function(){
  var p=document.querySelector('.pilha'); if(!p)return;
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var raf=0;
  function upd(){raf=0;var r=p.getBoundingClientRect(),h=innerHeight;var v=((r.top+r.height/2)-h/2)/(h/2+r.height/2);v=Math.max(-1,Math.min(1,v));p.style.setProperty('--py',v.toFixed(4));}
  addEventListener('scroll',function(){if(!raf)raf=requestAnimationFrame(upd);},{passive:true});
  addEventListener('resize',upd);upd();
})();
