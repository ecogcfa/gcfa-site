// v137: movimento por grupo (slide up no ritmo calmo) + botão de voltar ao topo.
// Observa a moldura da foto (figure), e não a imagem recortada, para a foto nunca ficar escondida.
(function(){
  var h=document.documentElement;h.classList.add('js');

  // Voltar ao topo: aparece depois de rolar um pouco (vale também com "reduzir movimento")
  var topo=document.querySelector('.topo');
  if(topo){
    topo.addEventListener('click',function(e){e.preventDefault();window.scrollTo(0,0);var m=document.querySelector('main');if(m){m.setAttribute('tabindex','-1');m.focus({preventScroll:true})}});
  }
  function verTopo(){if(topo)topo.classList.toggle('ve',(window.pageYOffset||0)>700)}

  var anima=('IntersectionObserver' in window)&&!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  if(anima){
    h.classList.add('mov');
    function grupo(sel){
      var g=[].slice.call(document.querySelectorAll(sel));
      g.forEach(function(el,i){el.classList.add('sobe');el.style.setProperty('--i',i)});
      return g;
    }
    var capa=grupo('.capa .destaque>:not(.foto),.capa .coluna>h2,.capa .coluna>.frase,.capa .manchetes>li');
    var grupos=[
      [document.getElementById('tres-perguntas'),grupo('#tres-perguntas>.comp-cab,#tres-perguntas .cols>*')],
      [document.getElementById('caminho'),grupo('#caminho>.comp-cab,#caminho .cols>*')],
      [document.getElementById('contato'),grupo('#contato>*')]
    ].filter(function(x){return x[0]});
    [].forEach.call(document.querySelectorAll('main>.comp:not(.capa):not(.faixa-foto)'),function(s){
      if(s.id==='tres-perguntas'||s.id==='caminho'||s.id==='contato'||s.querySelector('#contato'))return;
      s.classList.add('bloco');
    });
    function liga(el){
      if(el.classList.contains('bloco')){el.classList.add('on');return}
      el.classList.add('in');
      grupos.forEach(function(x){if(x[0]===el)x[1].forEach(function(i){i.classList.add('on')})});
    }
    var alvos=[].slice.call(document.querySelectorAll('.divisor,.foto,.post,.bloco')).concat(grupos.map(function(x){return x[0]}));
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){liga(e.target);io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px',threshold:0});
    var alt0=window.innerHeight||800;
    alvos.forEach(function(el){var r=el.getBoundingClientRect();if(r.top<alt0&&r.bottom>0){liga(el)}else{io.observe(el)}});
    requestAnimationFrame(function(){requestAnimationFrame(function(){h.classList.add('pronto');capa.forEach(function(i){i.classList.add('on')})})});

  }

  function quadro(){pedido=false;verTopo()}
  var pedido=false;
  function pede(){if(!pedido){pedido=true;requestAnimationFrame(quadro)}}
  window.addEventListener('scroll',pede,{passive:true});
  window.addEventListener('resize',pede);
  pede();
})();
