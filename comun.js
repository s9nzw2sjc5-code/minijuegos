// Piezas compartidas por Hilos, Tuberías y Atasco
const LS={get(k){try{return localStorage.getItem(k)}catch(_){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(_){}},
 json(k){try{return JSON.parse(localStorage.getItem(k)||'null')}catch(_){return null}}};
const $=id=>document.getElementById(id);
const azar=n=>Math.floor(Math.random()*n);
function mezclar(a){for(let i=a.length-1;i>0;i--){const j=azar(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;}
function pop(t){document.querySelectorAll('.pop').forEach(e=>e.remove());const d=document.createElement('div');d.className='pop';d.textContent=t;$('wrap').appendChild(d);setTimeout(()=>d.remove(),2600);}
// Lienzo nítido que se adapta al hueco disponible
function lienzo(cv,alCambiar){const ctx=cv.getContext('2d'),L={ctx,W:0,H:0};
 const med=()=>{const r=cv.getBoundingClientRect(),d=Math.min(3,devicePixelRatio||1);if(!r.width||!r.height)return;
  cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);ctx.setTransform(d,0,0,d,0,0);L.W=r.width;L.H=r.height;alCambiar();};
 L.med=med;new ResizeObserver(med).observe(cv);return L;}
// Mismo ritmo en pantallas de 60 y de 120 Hz: kf es cuánto ha durado este fotograma
let kf=1,_ult=0;const ritmo=t=>{kf=Math.min(3,(t-_ult)/16.7||1);_ult=t;},suave=a=>1-Math.pow(1-a,kf);
function confeti(){FX.s('gana');FX.vibra([20,40,30]);const cv=document.createElement('canvas');cv.id='fiesta';$('wrap').appendChild(cv);const r=cv.getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);
 cv.width=r.width*d;cv.height=r.height*d;const c=cv.getContext('2d');c.scale(d,d);const C=['#FF5A4E','#FFD23F','#34C759','#5AA2FF','#FF7AB6','#30D5C8'];
 const P=Array.from({length:110},(_,i)=>({x:Math.random()*r.width,y:-20-Math.random()*r.height*.6,vx:Math.random()*1.6-.8,vy:1.5+Math.random()*2,a:Math.random()*6,va:Math.random()*.3-.15,c:C[i%6]}));
 const t0=performance.now();let u=t0;(function f(t){const k=Math.min(3,(t-u)/16.7)||0;u=t;c.clearRect(0,0,r.width,r.height);let viva=false;for(const p of P){p.x+=p.vx*k;p.y+=p.vy*k;p.vy+=.05*k;p.a+=p.va*k;if(p.y<r.height+10)viva=true;c.save();c.translate(p.x,p.y);c.rotate(p.a);c.fillStyle=p.c;c.fillRect(-4,-2.5,8,5);c.restore();}
  if(viva&&t-t0<6000)requestAnimationFrame(f);else cv.remove();})(t0);}
let premioT=null;
function premio(titulo,texto,estrellas,boton,seguir){confeti();clearTimeout(premioT);premioT=setTimeout(()=>{
 const o=$('win');o.innerHTML='<div class="car"><b></b><div id="stars"></div><p></p><button class="big"></button></div>';
 o.querySelector('b').textContent=titulo;o.querySelector('p').textContent=texto;
 $('stars').innerHTML=estrellas?[1,2,3].map(n=>`<span class="${n<=estrellas?'':'off'}">★</span>`).join(''):'';
 const b=o.querySelector('button');b.textContent=boton;b.onclick=()=>{o.classList.remove('show');seguir();};o.classList.add('show');},650);}
