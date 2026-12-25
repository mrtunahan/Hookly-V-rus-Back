// Germ Gang: the liquid. The coloured ground of every page is one living fluid of virus. It hangs over the white sheet in drops, sloshes to a new height when the page changes,
// a new colour spreads through it from the germ, and it floods the screen and opens again on the way into a round and out of it. The game's own picture (cizim.js) stands still meanwhile.
// Without WebGL, or when it is lost, the plain grounds and wavy sheets of stil.css are back (they only step aside while <html> has the class "islak").
'use strict';
const Sivi = (() => {
const FS = `#version 300 es
precision highp float; uniform vec2 res; uniform float s,time; uniform vec3 front; uniform vec4 spot; uniform vec3 A[3],B[3]; out vec4 o; // front: place of the sheet's edge, 1 = the sheet is on the right, speed. spot: middle and size of what spreads, kind (0 page, 1 flood, 2 opening). A, B: old and new colours (ground, light, deep)
float mild(float a,float b,float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; } float hash(float n){ return fract(sin(n*91.7+3.1)*4375.55); }
// a germ: round body, knobs on short stalks. Distance to its skin
float germ(vec2 p,float R,float n,float turn,float head){ float r=length(p); if(r>R*1.5+head*2.) return r-R*1.3-head; float w=6.28318/n, a=atan(p.y,p.x)+turn, i=mod(floor(a/w+.5),n), b=a-floor(a/w+.5)*w, L=R+head*(1.5+.55*sin(i*2.4+time*1.3)); vec2 q=r*vec2(cos(b),sin(b)); float st=length(q-vec2(clamp(q.x,R*.6,L),0.))-head*.46; return mild(mild(r-R*(1.+.018*sin(a*3.+time)),st,head*1.1),length(q-vec2(L,0.))-head,head*.6); }
// the lower edge of the liquid: a slow swell with fat round knobs, short ones, so that red never looks like blood. q: along the edge, below the edge. fat: how thick the liquid is here, wet: the light on a knob
float fat=17.,wet=0.; float drops(vec2 q){ fat=17.; wet=0.; float d=q.y+25.+5.*sin(q.x*.017+time*.5)+3.*sin(q.x*.041-time*.37), c=floor(q.x/50.); for(int k=-1;k<=1;k++){ float i=c+float(k), h=hash(i), g=hash(i+41.); if(h<.2) continue; float x=(i+.5+(g-.5)*.5)*50.+2.5*sin(time*.6+i*2.3), r=6.+5.5*g, y=3.-r-7.*hash(i+7.)+2.*sin(time*(.6+.6*h)+i*1.7)+clamp(front.z*.025,-9.,5.); float st=length(q-vec2(x,clamp(q.y,-44.,y)))-r*.5, he=length(q-vec2(x,y))-r; d=mild(mild(d,st,14.),he,6.); fat=mix(fat,mix(r*.62,r,smoothstep(y-r*1.6,y-r*.4,q.y)),smoothstep(7.,0.,min(st,he))*smoothstep(-40.,-24.,q.y)); vec2 l=(q-vec2(x,y))/r+vec2(.34,.36); l=vec2(l.x-l.y,(l.x+l.y)*1.5); wet=max(wet,smoothstep(.36,.24,length(l))); } return d; }
float edge(vec2 p){ return spot.w<.5?drops(front.y>.5?vec2(p.y,p.x-front.x):vec2(p.x,p.y-front.x)):(spot.w>1.5?-1.:1.)*germ(p-spot.xy,spot.z,11.,.3,9.+spot.z*.085); }
void main(){ vec2 p=vec2(gl_FragCoord.x/s,res.y-gl_FragCoord.y/s); float far=front.y>.5?p.x-front.x:p.y-front.x; if(spot.w<.5&&far>30.){ o=vec4(1.); return; } float d=spot.w<.5&&far<-70.?-40.:edge(p); 
  if(d>14.){ o=vec4(vec3(1.),1.)*step(spot.w,.5); return; } vec3 z=A[0], hi=A[1], lo=A[2]; float ring=0.;
  if(spot.w<.5&&spot.z>0.){ float g=germ(p-spot.xy,spot.z,11.,.3,9.+spot.z*.085), m=smoothstep(.8,-.8,g); z=mix(z,B[0],m); hi=mix(hi,B[1],m); lo=mix(lo,B[2],m); ring=smoothstep(-13.,-2.,g)*m; }
  // big pale germs drift in the depth and melt into each other
  float U=min(res.x,res.y)/390., v=1e3; for(int k=0;k<5;k++){ float i=float(k), R=(34.+46.*hash(i+2.))*U; vec2 c=res*(.5+vec2(.52*sin(i*2.39+time*.05*(1.+.3*i)),.5*cos(i*1.7+1.+time*.041*(1.4-.15*i)))); v=mild(v,germ(p-c,R,8.+mod(i,3.),i+time*.07*(mod(i,2.)*2.-1.),R*.17),34.*U); }
  vec3 col=mix(z,hi,smoothstep(1.2,-1.2,v)*.34+smoothstep(4.,-60.*U,v)*.2); col=mix(col,vec3(1.),ring*ring*.45);
  // near its edge the liquid is a thick bead of jelly: a wet light above, and light that shines through below. The deep tone stays on the knobs, so that words near the edge can be read
  if(d>-20.){ float e=clamp(1.+d/fat,0.,1.), shine=wet; vec2 h=vec2(.7,0.), g=vec2(edge(p+h.xy)-edge(p-h.xy),edge(p+h.yx)-edge(p-h.yx)); g/=length(g)+1e-4; vec3 n=vec3(g*e,sqrt(max(0.,1.-e*e))); float li=dot(n,normalize(vec3(-.5,-.72,.62))); col=mix(col,lo,smoothstep(0.,.45,e)*smoothstep(.95,.55,e)*smoothstep(.75,.1,li)*.38*(spot.w>.5?1.:smoothstep(-31.,-20.,far))); col=mix(col,hi,smoothstep(.62,1.,e)*(.55+.4*smoothstep(.3,-.5,li))); col=mix(col,vec3(1.),(spot.w>.5?smoothstep(.9,.95,li)*smoothstep(.1,.25,e):shine)*.9); }
  float in_=smoothstep(.5/s,-.5/s,d); if(spot.w>.5){ o=vec4(col,1.)*in_; return; } // the page: a soft tint under the drops on the white sheet
  vec3 paper=mix(vec3(1.),hi,.42*smoothstep(1.,-1.,edge(p-vec2(0.,5.)))); o=vec4(mix(paper,col,in_),1.); }`;
const VS = '#version 300 es\nvoid main(){ gl_Position=vec4(vec2(gl_VertexID&1,gl_VertexID>>1)*4.-1.,0.,1.); }', $ = id => document.getElementById(id), root = document.documentElement, rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), calm = matchMedia('(prefers-reduced-motion: reduce)');

// one canvas with the liquid in it
function pool(cv, clear, died){ const me = { cv, ok:false, k:1 }; let gl, u;
  function init(){ gl = gl || cv.getContext('webgl2', { alpha:clear, antialias:false, depth:false, powerPreference:'low-power' }); if (!gl) return; const p = gl.createProgram(); for (const [t, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]){ const h = gl.createShader(t); gl.shaderSource(h, src); gl.compileShader(h); gl.attachShader(p, h); } gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return; gl.useProgram(p); u = {}; for (const n of ['res', 's', 'time', 'front', 'spot', 'A', 'B']) u[n] = gl.getUniformLocation(p, n); me.ok = true; }
  me.draw = (time, front, spot, A, B) => { if (!me.ok) return; const w = innerWidth, h = innerHeight, s = Math.min(devicePixelRatio || 1, 1.5) * me.k, W = Math.max(1, Math.round(w * s)), H = Math.max(1, Math.round(h * s)); if (cv.width !== W || cv.height !== H){ cv.width = W; cv.height = H; } gl.viewport(0, 0, W, H); gl.uniform2f(u.res, w, h); gl.uniform1f(u.s, W / w); gl.uniform1f(u.time, time); gl.uniform3fv(u.front, front); gl.uniform4fv(u.spot, spot); gl.uniform3fv(u.A, A); gl.uniform3fv(u.B, B); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); me.ok = false; died(); }); cv.addEventListener('webglcontextrestored', () => { init(); died(); }); init(); return me; }

let going = false, last = 0, drawn = 0, T = 11, now = null, old = null, spread = 2, from = [0, 0], at = null, speed = 0, key = '', flood = null, slow = 0, seen = 0, touched = 0;
const page = pool($('sivi'), false, look), over = pool($('sel'), true, look); function look(){ root.classList.toggle('islak', page.ok); key = ''; wake(); }
const quiet = () => calm.matches || me.plain, ease = x => x * x * (3 - 2 * x);
// the sheet whose edge the liquid hangs on: that of the page on top
function sheet(){ const p = !$('end').hidden ? $('end').firstElementChild : $('ana').hidden ? null : ['kur', 'sayfa', 'menu'].map($).find(e => !e.hidden); return p && p.querySelector(':scope>.kagit'); }
const wide = () => innerWidth >= innerHeight, reach = (x, y) => Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) * 1.04;

function wake(){ touched = performance.now(); if (going || !page.ok) return; going = true; last = touched; requestAnimationFrame(tick); }
function tick(t){ const el = page.ok && now && sheet(), real = Math.max(0, t - last) / 1000, dt = Math.min(.05, real); last = t; page.cv.hidden = !el; if (!el && !flood){ going = false; at = null; return; } requestAnimationFrame(tick);
  if (flood) pouring(dt); if (!el) return;
  const side = wide(), r = el.getBoundingClientRect(), to = side ? r.left : r.top, hush = quiet(); if (at === null || at.side !== side || hush){ at = { v:to, side }; speed = 0; }
  const off = to - at.v, moving = Math.abs(off) > .3 || Math.abs(speed) > 3; if (moving){ for (let i = 0; i < 2; i++){ speed += ((to - at.v) * 170 - speed * 17) * dt / 2; at.v += speed * dt / 2; } } else { at.v = to; speed = 0; }
  if (spread < 1){ spread = hush ? 1 : spread + dt / .8; if (spread >= 1) old = null; }
  const k = hush ? `${to}|${side}|${now}|${innerWidth}|${innerHeight}` : ''; if (hush ? k === key : !moving && spread >= 1 && (t - drawn < 30 || t - touched > 6e4)) return; // at rest thirty pictures a second are plenty, and after a minute without a touch it sleeps
  key = k; drawn = t; if (!hush){ T += Math.min(.05, dt * (moving || spread < 1 ? 1 : 2)); pace(real); } page.draw(T, [at.v, +side, speed], old ? [...from, ease(spread) * reach(...from), 0] : [0, 0, 0, 0], old || now, now); }
// a weak phone gets fewer pixels, then a liquid that stands still
function pace(real){ slow += Math.min(real, .1); if (++seen < 45) return; const avg = slow / seen; slow = seen = 0; if (avg < .03 || window.__steady) return; if (page.k > .6) page.k -= .25; else me.plain = true; }
let hand = null; addEventListener('pointerdown', e => { touched = performance.now(); hand = [e.clientX, e.clientY]; }, true); addEventListener('keydown', () => { touched = performance.now(); hand = null; }, true);

// the colours of the pages have changed: the new one spreads from the germ
function tint(c){ const next = [c.zemin, c.bos, c.golge].flatMap(rgb); if (now && String(next) === String(now)) return; const p = sheet(), d = p && p.parentNode.querySelector('.kap.ana'); if (now && d && !quiet()){ const r = d.getBoundingClientRect(); old = now; from = [r.left + r.width / 2, r.top + r.height / 2]; spread = 0; } else { old = null; spread = 1; } now = next; key = ''; wake(); }

/* the flood: covers everything, from under the finger or from the middle, "then" changes what is below, and it opens again from the middle, where the swarm is */
function pour(then, middle){ const [x, y] = !middle && hand || [innerWidth / 2, innerHeight * (middle ? .5 : .85)]; if (!over.ok || quiet()){ const f = $('fade').classList; f.add('on'); setTimeout(() => { then(); requestAnimationFrame(() => f.remove('on')); }, 230); return; }
  flood = { x, y, t:0, then, open:false, T:T }; over.cv.hidden = false; wake(); }
function pouring(dt){ const f = flood; f.T += dt; f.t += dt / (f.open ? .65 : .42); const X = innerWidth / 2, Y = innerHeight / 2, k = Math.min(1, f.t);
  if (!f.open){ over.draw(f.T, [0, 0, 0], [f.x, f.y, ease(k) * reach(f.x, f.y), 1], now, now); if (f.t >= 1){ f.open = true; f.t = -.06; f.then(); last = performance.now(); } }
  else { over.draw(f.T, [0, 0, 0], [X, Y, Math.max(0, k) ** 1.7 * reach(X, Y), 2], now, now); if (f.t >= 1){ flood = null; over.cv.hidden = true; } } }
const me = { plain:false, wake, tint, pour, get busy(){ return !!flood; } }; look(); return me; })();
