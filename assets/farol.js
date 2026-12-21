/* v59: movimento do farol em risografia. Sem biblioteca. O facho varre devagar,
   ao acaso; o mar e as aves derivam; as duas tintas se desencontram de leve,
   como numa impressão riso. Só anima com o topo na tela, e fica parado para
   quem pediu menos movimento. */
(function(){
  var box=document.querySelector('.farol'); if(!box)return;
  if(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  var q=function(c){return box.querySelector(c);};
  var facho=q('.f-facho'),ondas=q('.f-ondas'),aves=q('.f-aves'),preto=q('.f-preto'),verde=q('.f-verde');
  var ph=[];for(var i=0;i<16;i++)ph.push(Math.random()*6.283);
  function nz(t,k){return (Math.sin(t*0.29+ph[k])+0.6*Math.sin(t*0.53+ph[k+1])+0.35*Math.sin(t*0.97+ph[k+2]))/1.95;}
  var vis=true,raf=0,last=0,t0=performance.now();
  function frame(now){
    raf=0; if(!vis)return;
    if(now-last>40){
      last=now; var t=(now-t0)/1000, k=box.clientWidth/1200;
      facho.style.transform='rotate('+(203+nz(t*0.5,0)*24).toFixed(2)+'deg)';
      ondas.style.transform='translate3d('+(nz(t*0.7,3)*10*k).toFixed(2)+'px,'+(nz(t*0.9,4)*2*k).toFixed(2)+'px,0)';
      aves.style.transform='translate3d('+(nz(t*0.35,6)*40*k).toFixed(2)+'px,'+(nz(t*0.45,7)*18*k).toFixed(2)+'px,0)';
      preto.style.transform='translate3d('+(nz(t*1.3,9)*1.6).toFixed(2)+'px,'+(nz(t*1.1,10)*1.2).toFixed(2)+'px,0)';
      verde.style.transform='translate3d('+(2+nz(t*1.2,12)*1.4).toFixed(2)+'px,'+(-1.5+nz(t*1.0,13)*1.1).toFixed(2)+'px,0)';
    }
    raf=requestAnimationFrame(frame);
  }
  function go(){if(!raf&&vis)raf=requestAnimationFrame(frame);}
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;go();}).observe(box);
  document.addEventListener('visibilitychange',function(){vis=!document.hidden;go();});
  go();
})();
