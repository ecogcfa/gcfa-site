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
      [document.getElementById('tres-perguntas'),grupo('#tres-perguntas>.comp-cab,#tres-perguntas .cols>*,#tres-perguntas .perg-lista>li')],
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

// v145: carrossel dos Insights na home (arrastar, setas, teclado, indicador)
(function(){
  var c=document.querySelector('.ins-carrossel');if(!c)return;
  var t=c.querySelector('.ins-trilho'),cards=[].slice.call(t.querySelectorAll('.ins-card')),segs=[].slice.call(c.querySelectorAll('.ins-seg'));
  var ant=c.querySelector('.ins-ant'),prox=c.querySelector('.ins-prox'),conta=c.querySelector('.ins-conta b');
  var atual=-1,maxVisto=0;
  function antes(){return Math.ceil(t.scrollLeft/passo()-.05)-1}
  function depois(){return Math.floor(t.scrollLeft/passo()+.05)+1}
  function passo(){return cards.length>1?cards[1].offsetLeft-cards[0].offsetLeft:t.clientWidth}
  function vai(i){i=Math.max(0,Math.min(cards.length-1,i));t.scrollTo({left:cards[i].offsetLeft-cards[0].offsetLeft,behavior:(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)?'auto':'smooth'})}
  function atualiza(){
    var fim=t.scrollLeft+t.clientWidth>=t.scrollWidth-4;
    var i=fim?cards.length-1:Math.round(t.scrollLeft/passo());
    i=Math.max(0,Math.min(cards.length-1,i));
    t.classList.toggle('no-fim',fim);
    if(ant)ant.disabled=t.scrollLeft<=4;if(prox)prox.disabled=fim;
    if(i===atual)return;atual=i;if(i>maxVisto)maxVisto=i;
    cards.forEach(function(k,n){k.classList.toggle('atual',n===i)});
    segs.forEach(function(s,n){s.classList.toggle('atual',n===i);s.classList.toggle('visto',n<=maxVisto&&n!==i);if(n===i)s.setAttribute('aria-current','true');else s.removeAttribute('aria-current')});
    if(conta)conta.textContent=(i<9?'0':'')+(i+1);
  }
  var pedido=false;t.addEventListener('scroll',function(){if(!pedido){pedido=true;requestAnimationFrame(function(){pedido=false;atualiza()})}},{passive:true});
  window.addEventListener('resize',atualiza);
  if(ant)ant.addEventListener('click',function(){vai(antes())});
  if(prox)prox.addEventListener('click',function(){vai(depois())});
  segs.forEach(function(s,n){s.addEventListener('click',function(){vai(n)})});
  t.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'){e.preventDefault();vai(depois())}
    else if(e.key==='ArrowLeft'){e.preventDefault();vai(antes())}
    else if(e.key==='Home'){e.preventDefault();vai(0)}
    else if(e.key==='End'){e.preventDefault();vai(cards.length-1)}
  });
  // arrastar com o mouse no computador (no toque, o navegador já desliza)
  var x0=0,s0=0,arr=false,moveu=false;
  t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse'||e.button!==0)return;arr=true;moveu=false;x0=e.clientX;s0=t.scrollLeft});
  window.addEventListener('pointermove',function(e){if(!arr)return;var dx=e.clientX-x0;if(!moveu&&Math.abs(dx)>4){moveu=true;t.classList.add('arrasta')}if(moveu)t.scrollLeft=s0-dx});
  window.addEventListener('pointerup',function(){if(!arr)return;arr=false;if(moveu){t.classList.remove('arrasta');var i=Math.round(t.scrollLeft/passo());var d=t.scrollLeft-s0;if(Math.abs(d)>40&&i===Math.round(s0/passo()))i+=d>0?1:-1;vai(i)}});
  atualiza();
})();


// v153: bolinha do menu que desliza entre os itens (fica no item da página atual)
(function(){
  var nav=document.querySelector('.cab .menu'),p=nav&&nav.querySelector('.menu-ponto');if(!p)return;
  var itens=[].slice.call(nav.querySelectorAll('a:not(.menu-botao)'));
  var atual=nav.querySelector('a[aria-current="page"]:not(.menu-botao)');
  function vai(a){if(!a){p.classList.remove('ve');return}p.style.setProperty('--px',(a.offsetLeft+a.offsetWidth/2-2.5)+'px');p.classList.add('ve')}
  itens.forEach(function(a){a.addEventListener('mouseenter',function(){vai(a)});a.addEventListener('focus',function(){vai(a)})});
  nav.addEventListener('mouseleave',function(){vai(atual)});
  nav.addEventListener('focusout',function(e){if(!nav.contains(e.relatedTarget))vai(atual)});
  window.addEventListener('resize',function(){vai(atual)});
  if(atual){p.style.transition='none';vai(atual);p.offsetWidth;p.style.transition=''}
})();

// v157: menu do celular que desce do topo (abre e fecha pelo botão, por um link, pelo Esc ou tocando fora)
(function(){
  var b=document.querySelector('.menu-abre'),p=document.getElementById('menu-movel');if(!b||!p)return;
  var h=document.documentElement;
  function abre(sim){
    h.classList.toggle('menu-aberto',sim);b.setAttribute('aria-expanded',sim?'true':'false');b.setAttribute('aria-label',sim?'Fechar o menu':'Abrir o menu');
    if(sim){p.hidden=false;var a=p.querySelector('a');if(a)setTimeout(function(){a.focus({preventScroll:true})},120)}
  }
  b.addEventListener('click',function(){abre(!h.classList.contains('menu-aberto'))});
  p.addEventListener('click',function(e){if(e.target.closest('a'))abre(false)});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('menu-aberto')){abre(false);b.focus()}});
  document.addEventListener('click',function(e){if(h.classList.contains('menu-aberto')&&!p.contains(e.target)&&!b.contains(e.target))abre(false)});
  window.addEventListener('resize',function(){if(window.innerWidth>860&&h.classList.contains('menu-aberto'))abre(false)});
})();


/* v160/v161: cursor próprio no computador: asterisco (escolhido pelo Gabriel), em exclusão de cor.
   Só com mouse (pointer: fine). No celular e sem JS, nada muda. */
(function(){
  if(!window.matchMedia||!matchMedia('(hover:hover) and (pointer:fine)').matches)return;
  var h=document.documentElement;
  var SVG={
    asterisco:'<svg viewBox="0 0 24 24" aria-hidden="true"><g stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 3v18"/><path d="M4.2 7.5l15.6 9"/><path d="M4.2 16.5l15.6-9"/></g></svg>',
    x:'<svg viewBox="0 0 24 24" aria-hidden="true"><g stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 5l14 14"/><path d="M19 5L5 19"/></g></svg>'
  };
  var c=document.createElement('div');c.className='cursor';c.setAttribute('aria-hidden','true');
  var forma='asterisco';
  c.innerHTML='<span class="giro">'+SVG[forma]+'</span>';c.dataset.forma=forma; /* v188: o asterisco gira de tempos em tempos (CSS) */
  document.body.appendChild(c);h.classList.add('cursor-proprio');
  var calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var x=-100,y=-100,cx=-100,cy=-100,rodando=false;
  function passo(){
    cx=x;cy=y; /* v248: o asterisco acompanha o mouse na hora, sem atraso (pedido do Gabriel: "meio lento") */
    if(Math.abs(x-cx)<.1&&Math.abs(y-cy)<.1){cx=x;cy=y;rodando=false}
    c.style.transform='translate3d('+cx+'px,'+cy+'px,0)';
    if(rodando)requestAnimationFrame(passo);
  }
  document.addEventListener('mousemove',function(e){
    x=e.clientX;y=e.clientY;c.classList.add('visivel');
    if(calmo){cx=x;cy=y;c.style.transform='translate3d('+x+'px,'+y+'px,0)';}
    else if(!rodando){rodando=true;requestAnimationFrame(passo)}
    var t=e.target.closest&&e.target.closest('a,button,summary,[role="button"],label');
    c.classList.toggle('sobre-link',!!t);
    var campo=e.target.closest&&e.target.closest('input,textarea,select,[contenteditable="true"]');
    c.classList.toggle('escondido',!!campo);
  },{passive:true});
  document.addEventListener('mousedown',function(){c.classList.add('apertado')});
  document.addEventListener('mouseup',function(){c.classList.remove('apertado')});
  document.documentElement.addEventListener('mouseleave',function(){c.classList.remove('visivel')});
})();



/* v163: mede a altura do topo fixo para o rodapé reservar esse espaço vazio no alto */
(function(){
  var t=document.querySelector('.cab-linha');if(!t)return;
  function mede(){document.documentElement.style.setProperty('--topo-h',t.offsetHeight+'px')}
  mede();window.addEventListener('resize',mede,{passive:true});window.addEventListener('load',mede);
})();




/* v167: topo branco que some ao rolar para baixo e volta ao rolar para cima.
   Quando o rodapé preto chega ao topo, ele aparece sem fundo, em branco. */
(function(){
  var r=document.querySelector('.rodape'),t=document.querySelector('.cab-linha');if(!t)return;
  var h=document.documentElement,pend=false;
  function rolagem(){return window.scrollY||(document.scrollingElement&&document.scrollingElement.scrollTop)||document.body.scrollTop||0}
  var ultimo=rolagem();
  function marca(c,v){h.classList.toggle(c,v)}
  function olha(){
    pend=false;
    var y=rolagem(),alt=t.offsetHeight;
    var sobre=false; /* v209: rodapé branco, o topo não muda mais de cor sobre ele */
    marca('topo-sobre-rodape',sobre);
    if(h.classList.contains('menu-aberto')||y<=8||sobre){marca('topo-escondido',false)}
    else if(y>ultimo+4&&y>alt){marca('topo-escondido',true)}
    else if(y<ultimo-4){marca('topo-escondido',false)}
    if(Math.abs(y-ultimo)>4)ultimo=y;
  }
  function pede(){if(!pend){pend=true;requestAnimationFrame(olha)}}
  document.addEventListener('scroll',pede,{passive:true,capture:true});window.addEventListener('resize',pede,{passive:true});
  t.addEventListener('focusin',function(){marca('topo-escondido',false)});
  olha();
})();

/* v186: a divisória ganha a classe "ve" quando entra na tela (usada pelo asterisco que gira). */
(function(){
  var d=document.querySelector('.divisoria');if(!d)return;
  if(!('IntersectionObserver' in window)){d.classList.add('ve');return}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){d.classList.add('ve');io.disconnect()}})},{threshold:.6});
  io.observe(d);
})();

/* v193: botão do WhatsApp fixo na versão B, seta que desliza (escolha do Gabriel). */

/* v206: Insights como capa e sumário. Passar o mouse, focar ou tocar num título troca a capa; os botões filtram por tema. */
(function(){
  var s=document.querySelector('.ins-c');if(!s)return;
  var itens=[].slice.call(s.querySelectorAll('.ic-lista li')),imgs=[].slice.call(s.querySelectorAll('.ic-capa img')),nums=[].slice.call(s.querySelectorAll('.ic-grande span'));
  function mostra(i){itens.forEach(function(li){var on=li.dataset.i==i;li.classList.toggle('atual',on);li.querySelector('button').setAttribute('aria-pressed',on?'true':'false')});
    imgs.forEach(function(m){m.classList.toggle('ve',m.dataset.i==i)});nums.forEach(function(n){n.classList.toggle('ve',n.dataset.i==i)})}
  itens.forEach(function(li){var b=li.querySelector('button');
    li.addEventListener('mouseenter',function(){mostra(li.dataset.i)});b.addEventListener('focus',function(){mostra(li.dataset.i)});b.addEventListener('click',function(){mostra(li.dataset.i)})});
  [].slice.call(s.querySelectorAll('.ic-filtros button')).forEach(function(f,_,todos){f.addEventListener('click',function(){
    todos.forEach(function(x){x.setAttribute('aria-pressed',x===f?'true':'false')});var t=f.dataset.f,prim=null;
    itens.forEach(function(li){var ok=t==='todos'||li.dataset.tema===t;li.hidden=!ok;if(ok&&prim===null)prim=li.dataset.i});if(prim!==null)mostra(prim)})});
})();

// v294: a bolinha do menu (o ponto que corre entre os itens) entra pelo lado de onde o mouse chegou, com um quique curto (pedido do Gabriel em 30/12; a v284 animava um ponto que estava escondido)
(function(){
  var nav=document.querySelector('.cab .menu'),p=nav&&nav.querySelector('.menu-ponto');if(!p)return;
  [].forEach.call(nav.querySelectorAll('a:not(.menu-botao)'),function(a){
    a.addEventListener('mouseenter',function(e){
      var r=a.getBoundingClientRect();
      p.classList.remove('ponto-esq','ponto-dir');void p.offsetWidth;
      p.classList.add(e.clientX<r.left+r.width/2?'ponto-esq':'ponto-dir');
    });
  });
  nav.addEventListener('mouseleave',function(){p.classList.remove('ponto-esq','ponto-dir')});
})();
