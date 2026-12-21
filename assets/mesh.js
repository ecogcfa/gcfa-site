/* v54: farol em linhas finas no topo, em canvas 2D, sem WebGL e sem biblioteca.
   A torre gira devagar com a rolagem e com o mouse, e o facho de luz varre o lado.
   Só desenha quando algo muda e o topo está na tela. Quem pediu menos movimento
   vê o farol parado. O texto do topo continua em HTML. */
(function(){
  var cv=document.querySelector('canvas.mesh'); if(!cv||!cv.getContext)return;
  var g=cv.getContext('2d');
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var S3=[];function L(a,b){S3.push([a,b]);}
  function ring(y,r,n){var p=[];for(var i=0;i<n;i++){var a=i/n*Math.PI*2;p.push([r*Math.cos(a),y,r*Math.sin(a)]);}for(i=0;i<n;i++)L(p[i],p[(i+1)%n]);return p;}
  var N=28,y0=-1,y1=0.5,r0=0.42,r1=0.25,K=11,rings=[];
  for(var k=0;k<=K;k++){var t=k/K;rings.push(ring(y0+(y1-y0)*t,r0+(r1-r0)*t,N));}
  for(var i=0;i<N;i++)for(k=0;k<K;k++)L(rings[k][i],rings[k+1][i]);
  var base=ring(-1,0.56,N);for(i=0;i<N;i++)L(base[i],rings[0][i]);
  var gal=ring(0.5,0.36,N),rail=ring(0.6,0.36,N);
  for(i=0;i<N;i++){L(rings[K][i],gal[i]);if(i%2===0)L(gal[i],rail[i]);}
  var M=12,l0=ring(0.6,0.19,M),l1=ring(0.84,0.19,M);for(i=0;i<M;i++)L(l0[i],l1[i]);
  var d0=ring(0.86,0.22,M),apex=[0,1.02,0];for(i=0;i<M;i++){L(l1[i],d0[i]);L(d0[i],apex);}
  var W=0,H=0,dpr=1,cx=0,cy=0,S=0,B=4,paths=[];
  var cur={y:0.4,b:Math.PI*1.08},tgt={y:0.4,b:Math.PI*1.08},mx=0,vis=true,raf=0,RX=0.22,ox=0,oy=0,px=null,py=null;
  function size(){
    dpr=Math.min(2,window.devicePixelRatio||1);
    var bb=cv.getBoundingClientRect();W=bb.width;H=bb.height;
    cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);
    cx=W/2;S=Math.min(W/2/0.78,H/2/0.86);cy=H*0.08+1.05*S;
    draw();
  }
  function proj(p,sy,cyy,sx,cxx){
    var x=p[0]*cyy+p[2]*sy,z=-p[0]*sy+p[2]*cyy,y=p[1];
    var y2=y*cxx-z*sx,z2=y*sx+z*cxx,f=3.6/(3.6+z2);
    return [cx+x*f*S,cy-y2*f*S,z2];
  }
  function draw(){
    var sy=Math.sin(cur.y),cyy=Math.cos(cur.y),sx=Math.sin(RX),cxx=Math.cos(RX);
    g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
    for(var q=0;q<B;q++)paths[q]=new Path2D();
    for(var s=0;s<S3.length;s++){
      var a=proj(S3[s][0],sy,cyy,sx,cxx),b=proj(S3[s][1],sy,cyy,sx,cxx);
      var t=(0.6-(a[2]+b[2])/2)/1.2;t=t<0?0:t>0.999?0.999:t;var p=paths[(t*B)|0];
      p.moveTo(a[0],a[1]);p.lineTo(b[0],b[1]);
    }
    g.lineWidth=0.75;
    for(q=0;q<B;q++){g.strokeStyle='rgba(0,0,0,'+(0.1+0.11*q).toFixed(3)+')';g.stroke(paths[q]);}
    /* facho: leque de linhas finas saindo da lanterna, no plano da tela */
    var o=proj([0,0.72,0],sy,cyy,sx,cxx);ox=o[0];oy=o[1];
    var len=Math.max(W,H)*1.6;
    for(var j=-4;j<=4;j++){
      var an=cur.b+j*0.028;
      var ex=o[0]+Math.cos(an)*len,ey=o[1]+Math.sin(an)*len;
      var grd=g.createLinearGradient(o[0],o[1],ex,ey);
      grd.addColorStop(0,'rgba(0,0,0,'+(j===0?0.6:0.28)+')');grd.addColorStop(0.55,'rgba(0,0,0,0)');
      g.strokeStyle=grd;g.beginPath();g.moveTo(o[0],o[1]);g.lineTo(ex,ey);g.stroke();
    }
  }
  function loop(){
    raf=0;cur.y+=(tgt.y-cur.y)*0.08;var db=Math.atan2(Math.sin(tgt.b-cur.b),Math.cos(tgt.b-cur.b));cur.b+=db*0.12;draw();
    if(Math.abs(tgt.y-cur.y)>0.0005||Math.abs(db)>0.002)kick();
  }
  function kick(){if(!raf&&vis&&!reduce)raf=requestAnimationFrame(loop);}
  function aim(){var s=window.scrollY||0;tgt.y=0.4+s*0.0012+mx*0.5;
    if(px!==null){var r=cv.getBoundingClientRect();tgt.b=Math.atan2(py-(r.top+oy),px-(r.left+ox));}
    else{tgt.b=Math.PI*1.08+Math.sin(s*0.004)*0.9;}
    kick();}
  if(!reduce){
    window.addEventListener('scroll',aim,{passive:true});
    window.addEventListener('pointermove',function(e){if(e.pointerType!=='mouse')return;mx=e.clientX/window.innerWidth-0.5;px=e.clientX;py=e.clientY;aim();},{passive:true});
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)kick();}).observe(cv);
  }
  var rt;window.addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(size,120);});
  size();
})();
