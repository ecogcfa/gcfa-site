/* Divisores de luz de borda a borda. Se a faixa tiver um vídeo (data-video), usa o vídeo;
   senão, desenha o efeito provisório em WebGL. Parado para quem pede menos movimento. */
(() => {
const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const HEAD = `precision mediump float;uniform vec2 R;uniform float T;uniform float A;uniform vec2 O;uniform float F;
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
vec3 flare(vec2 uv){return vec3(1.,.72,.45)*F*(exp(-abs(uv.y)*38.)*exp(-abs(uv.x)*1.2)*.9+exp(-length(uv)*6.)*.6);}
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p*=2.03;a*=.5;}return s;}
vec3 tone(vec3 c){c=c/(1.+c);return pow(c,vec3(.85));}
`;
// cada efeito devolve a intensidade de um canal; a aberração cromática vem de chamar com deslocamentos diferentes
const FX = [
`float L(vec2 uv,float k){vec2 q=uv;float r=length(q),a=atan(q.y,q.x);
 float rays=0.;for(int i=0;i<3;i++){float fi=float(i);rays+=pow(max(0.,sin(a*(7.+fi*4.)+T*(.05+fi*.03)+fi*2.1)),18.-fi*4.)*(.6-fi*.12);}
 rays*=fbm(vec2(a*2.,r*3.-T*.08))*1.6;
 float pupil=smoothstep(.10*k,.22*k,r);float fall=exp(-r*1.9/k);
 float halo=exp(-pow((r-.32*k)*7.,2.))*.35*fbm(vec2(a*3.,T*.05));
 return (rays*fall+halo)*pupil*1.6;}
void main(){vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;vec2 uv0=uv;uv=rot(A)*(uv-O);uv.x-=(R.x/R.y>2.?.35:0.)*sign(1.);
 vec3 col=vec3(L(uv,1.02),L(uv,1.0),L(uv,.97));col*=vec3(1.25,.9,.75);col+=vec3(.05,.12,.25)*L(uv*1.15,1.)*.6;
 col*=smoothstep(1.3,.2,length((gl_FragCoord.xy-.5*R)/R.y));col+=(h(gl_FragCoord.xy+T)-.5)*.025;col*=1.+F*1.6;col+=flare(uv0-O*.5);gl_FragColor=vec4(tone(col),1.);}`,
`float S(vec2 uv,float k){float r=length(uv)/k;float rim=exp(-pow((r-.36)*26.,2.));
 float a=atan(uv.y,uv.x);float sweep=pow(.5+.5*cos(a-T*.12),6.)+.35*pow(.5+.5*cos(a*2.+1.3-T*.07),10.);
 float inner=smoothstep(.36,.2,r)*pow(fbm(uv*7.+vec2(T*.03,-T*.02)),3.)*1.8;
 float arc=exp(-pow((r-.25)*40.,2.))*pow(.5+.5*cos(a+2.4+T*.09),14.)*.8;
 float glow=exp(-pow((r-.36)*6.,2.))*.12;
 return rim*(.25+1.4*sweep)+inner*.35*smoothstep(.36,.1,r)+arc+glow;}
void main(){vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;vec2 uv0=uv;uv=rot(A)*(uv-O);
 vec3 col=vec3(S(uv,1.012),S(uv,1.),S(uv,.988));col*=vec3(1.3,.95,.8);col+=vec3(.08,.16,.32)*S(uv,.94)*.5;
 col+=(h(gl_FragCoord.xy+T)-.5)*.025;col*=1.+F*1.6;col+=flare(uv0-O*.5);gl_FragColor=vec4(tone(col),1.);}`,
`float P(vec2 uv,float k){vec2 q=vec2(uv.x*k*1.1+sin(uv.y*1.5+T*.05)*.25,uv.y*.35);
 float s=0.;for(int i=0;i<4;i++){float fi=float(i);float x=q.x*(2.+fi*1.7)+T*(.04+fi*.015)*(mod(fi,2.)>0.?-1.:1.)+fi*3.1;
 s+=pow(.5+.5*sin(x+fbm(vec2(x*.3,q.y*3.+fi))*2.5),22.-fi*3.)*(.9-fi*.15);}
 float caust=pow(fbm(vec2(q.x*6.,q.y*14.-T*.05)),4.)*1.3;
 float band=smoothstep(.65,.0,abs(uv.y))*.8+.2;
 return (s*1.2+caust)*band;}
void main(){vec2 uv=(gl_FragCoord.xy-.5*R)/R.y;vec2 uv0=uv;uv=rot(A)*(uv-O);
 vec3 col=vec3(P(uv,1.03),P(uv,1.),P(uv,.97));col*=vec3(1.25,.92,.85);col+=vec3(.04,.1,.22)*P(uv+.02,1.)*.7;
 col*=smoothstep(1.4,.3,abs(uv.x)*.8+.2);col+=(h(gl_FragCoord.xy+T)-.5)*.025;col*=1.+F*1.6;col+=flare(uv0-O*.5);gl_FragColor=vec4(tone(col),1.);}`
];
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
const SPEED = 5;
const items = [];
document.querySelectorAll('.divider').forEach(fig => {
  const src = fig.dataset.video;
  if (src) {                                   // vídeo filmado: mudo, em loop, com imagem parada
    const v = document.createElement('video');
    v.src = src; v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'metadata';
    if (fig.dataset.poster) v.poster = fig.dataset.poster;
    v.setAttribute('aria-hidden', 'true'); fig.prepend(v);
    const cv = fig.querySelector('canvas'); if (cv) cv.remove();
    if (!still) new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? v.play().catch(() => {}) : v.pause())).observe(fig);
    return;
  }
  const cv = fig.querySelector('canvas'); if (!cv) return;
  const gl = cv.getContext('webgl', { antialias: false, premultipliedAlpha: false });
  const it = { cv, gl, vis: false, fx: +fig.dataset.fx };
  if (!gl) { fig.classList.add('flat'); return; }
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(o)); return o; };
  try {
    const pr = gl.createProgram(); gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, HEAD + FX[it.fx])); gl.linkProgram(pr); gl.useProgram(pr);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    it.uR = gl.getUniformLocation(pr, 'R'); it.uT = gl.getUniformLocation(pr, 'T'); it.uA = gl.getUniformLocation(pr, 'A'); it.uO = gl.getUniformLocation(pr, 'O'); it.uF = gl.getUniformLocation(pr, 'F');
    Object.assign(it, { a: 0, va: 0, ox: 0, oy: 0, vx: 0, vy: 0, f: 0, next: 0, last: 0 });
    items.push(it);
  } catch (e) { fig.classList.add('flat'); }
});
function size(it){ const r = it.cv.getBoundingClientRect(), d = Math.min(1.5, devicePixelRatio || 1) * 0.6; const w = Math.max(2, Math.round(r.width * d)), h = Math.max(2, Math.round(r.height * d)); if (it.cv.width !== w || it.cv.height !== h) { it.cv.width = w; it.cv.height = h; } it.gl.viewport(0, 0, w, h); }
// "mão" que mexe o cristal: impulsos em intervalos irregulares, sem ciclo fixo
const rnd = (a, b) => a + Math.random() * (b - a);
function hand(it, t){
  const dt = Math.min(0.1, it.last ? (t - it.last) / 1000 : 0.016); it.last = t;
  if (t >= it.next) {
    it.next = t + (Math.random() < 0.3 ? rnd(90, 260) : rnd(300, 1300));      // às vezes rajadas seguidas
    it.va += rnd(-1, 1) * rnd(2, 9);                                          // giro brusco
    if (Math.random() < 0.35) it.a += rnd(-0.9, 0.9);                         // salto de ângulo
    it.vx += rnd(-1, 1) * 0.9; it.vy += rnd(-1, 1) * 0.6;                     // tranco na posição
    if (Math.random() < 0.45) it.f = Math.max(it.f, rnd(0.35, 1));             // flash de lente
  }
  const damp = Math.pow(0.9, dt * 60);
  it.va *= damp; it.a += it.va * dt;
  it.vx = (it.vx - it.ox * 6 * dt) * damp; it.vy = (it.vy - it.oy * 6 * dt) * damp;
  it.ox += it.vx * dt + rnd(-1, 1) * 0.0025; it.oy += it.vy * dt + rnd(-1, 1) * 0.0025;   // tremor de mão
  it.f *= Math.pow(0.86, dt * 60);
}
function draw(it, t){ size(it); if (!still) hand(it, t); const g = it.gl;
  g.uniform2f(it.uR, it.cv.width, it.cv.height); g.uniform1f(it.uT, t / 1000 * SPEED);
  g.uniform1f(it.uA, it.a || 0); g.uniform2f(it.uO, it.ox || 0, it.oy || 0); g.uniform1f(it.uF, it.f || 0);
  g.drawArrays(g.TRIANGLE_STRIP, 0, 4); }
const io = new IntersectionObserver(es => es.forEach(e => { const it = items.find(i => i.cv === e.target); if (it) it.vis = e.isIntersecting; }));
items.forEach(it => { io.observe(it.cv); draw(it, 12000); });
addEventListener('resize', () => items.forEach(it => draw(it, performance.now() + 12000)));
if (!still) { let last = 0; const loop = t => { if (t - last > 1000 / 40) { last = t; items.forEach(it => { if (it.vis) draw(it, t + 12000); }); } requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
})();
