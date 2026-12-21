/* v59/v69: movimento do farol em risografia. Sem biblioteca.
   v69: mais movimento. O facho varre um arco bem maior e acende quando passa de frente;
   a lanterna pisca junto; o mar tem duas camadas de ondas que andam em sentidos opostos e
   sobem e descem; as aves cruzam o céu batendo as asas; as tintas se desencontram um pouco mais;
   no computador, as camadas acompanham o mouse em profundidades diferentes.
   Só anima com o topo na tela, e fica parado para quem pediu menos movimento. */
(function(){
  var box=document.querySelector('.farol'); if(!box)return;
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var q=function(c){return box.querySelector(c);};
  var facho=q('.f-facho'),brilho=q('.f-brilho'),ondas=q('.f-ondas'),ondas2=q('.f-ondas2'),aves=q('.f-aves'),preto=q('.f-preto'),verde=q('.f-verde');
  var ph=[];for(var i=0;i<24;i++)ph.push(Math.random()*6.283);
  function nz(t,k){return (Math.sin(t*0.29+ph[k])+0.6*Math.sin(t*0.53+ph[k+1])+0.35*Math.sin(t*0.97+ph[k+2]))/1.95;}
  var mx=0,my=0,tx=0,ty=0;
  if(window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches){
    addEventListener('pointermove',function(e){tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2;},{passive:true});
  }
  function tr(el,x,y,extra){if(el)el.style.transform='translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)'+(extra||'');}
  var vis=true,raf=0,last=0,t0=performance.now();
  function frame(now){
    raf=0; if(!vis)return;
    if(now-last>33){
      last=now; var t=(now-t0)/1000, k=box.clientWidth/1200;
      mx+=(tx-mx)*.06; my+=(ty-my)*.06;
      /* facho: vai e volta num arco largo (de 150 a 250 graus), com um pouco de acaso */
      var sw=Math.sin(t*0.42+ph[20]); var ang=205+sw*40+nz(t*0.5,0)*5;
      var frente=Math.max(0,1-Math.abs(ang-205)/38); /* mais forte quando aponta para quem olha */
      facho.style.transform='rotate('+ang.toFixed(2)+'deg)';
      facho.style.opacity=(0.62+0.38*frente).toFixed(3);
      if(brilho){brilho.style.opacity=(0.25+0.75*frente*(0.85+0.15*Math.sin(t*9))).toFixed(3);brilho.style.transform='scale('+(0.9+0.25*frente).toFixed(3)+')';}
      /* mar: duas camadas em sentidos opostos, com marola */
      tr(ondas,(nz(t*0.8,3)*22+mx*10)*k,(Math.sin(t*1.1+ph[4])*4+my*3)*k);
      tr(ondas2,(-nz(t*0.7,5)*26+mx*14)*k,(Math.sin(t*0.9+ph[6]+1.7)*5+my*4)*k);
      /* aves: cruzam o céu devagar, batendo as asas */
      var ax=((t*14+ph[7]*40)%260)-130; /* de -130 a 130 px, depois recomeça */
      var fade=Math.min(1,(130-Math.abs(ax))/40);
      tr(aves,(ax+nz(t*0.35,8)*20+mx*24)*k,(nz(t*0.45,9)*22+Math.sin(t*2.4)*3+my*12)*k,' scaleY('+(0.82+0.18*Math.abs(Math.sin(t*5.2))).toFixed(3)+')');
      aves.style.opacity=Math.max(0,fade).toFixed(3);
      /* tintas: desencontro de impressão riso, e profundidade com o mouse */
      tr(preto,nz(t*1.3,11)*2.4+mx*5,nz(t*1.1,12)*1.8+my*3);
      tr(verde,2+nz(t*1.2,14)*2+mx*2,-1.5+nz(t*1.0,15)*1.6+my*1.5);
    }
    raf=requestAnimationFrame(frame);
  }
  function go(){if(!raf&&vis)raf=requestAnimationFrame(frame);}
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;go();}).observe(box);
  document.addEventListener('visibilitychange',function(){vis=!document.hidden;go();});
  go();
})();
