'use strict';
const $=s=>document.querySelector(s);
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]];}return a;};
const pick=(a,n)=>shuffle(a).slice(0,n);

/* ---------- Ajustes ---------- */
const S={voz:1,son:1,nom:'',ocultos:[],muj:'',hom:''};
try{Object.assign(S,JSON.parse(localStorage.getItem('fam-ajustes')||'{}'));}catch(_){}
const guardar=()=>{try{localStorage.setItem('fam-ajustes',JSON.stringify(S));}catch(_){}};
function pintarAjustes(){
  [['#sVoz','voz'],['#sSon','son']].forEach(([id,k])=>{
    document.querySelectorAll(id+' button').forEach(b=>b.classList.toggle('sel',+b.dataset.v===+S[k]));
  });
  $('#sNom').value=S.nom||'';$('#sMuj').value=S.muj||'';$('#sHom').value=S.hom||'';
  document.body.classList.toggle('sinvoz',!S.voz);
  const vt=S.voz?'Quitar voz':'Poner voz';$('#vozb .vozt').textContent=vt;$('#vozb').setAttribute('aria-label',vt);
  $('#hola').textContent='¡Hola, '+(S.nom||'Papá')+'!';
}
[['#sVoz','voz'],['#sSon','son']].forEach(([id,k])=>{
  document.querySelectorAll(id+' button').forEach(b=>b.onclick=()=>{S[k]=+b.dataset.v;guardar();pintarAjustes();});
});
$('#sMuj').onchange=e=>{S.muj=e.target.value;guardar();};$('#sHom').onchange=e=>{S.hom=e.target.value;guardar();};
$('#sNom').onchange=e=>{S.nom=e.target.value.trim();guardar();pintarAjustes();};
pintarAjustes();

/* ---------- Voz y sonido ---------- */
let voz=null;
function elegirVoz(){const vs=speechSynthesis.getVoices();voz=vs.find(v=>/^es[-_]ES/i.test(v.lang))||vs.find(v=>/^es/i.test(v.lang))||null;}
if('speechSynthesis' in window){elegirVoz();speechSynthesis.onvoiceschanged=elegirVoz;}
let ultimaFrase='';
function decir(t,guardarla=true){
  if(guardarla)ultimaFrase=t;
  if(!S.voz||!('speechSynthesis' in window))return;
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='es-ES';if(voz)u.voice=voz;u.rate=.88;speechSynthesis.speak(u);}catch(_){}
}
let ac=null;
function tono(notas){
  if(!S.son)return;
  try{
    ac=ac||new (window.AudioContext||window.webkitAudioContext)();
    if(ac.state==='suspended')ac.resume();
    let t=ac.currentTime;
    notas.forEach(([f,d,tipo])=>{const o=ac.createOscillator(),g=ac.createGain();o.type=tipo||'sine';o.frequency.value=f;
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);
      o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d+.05);t+=d*.8;});
  }catch(_){}
}
const sBien=()=>tono([[660,.18],[880,.32]]);
const sNo=()=>tono([[300,.25,'triangle']]);
const sFin=()=>tono([[523,.18],[659,.18],[784,.18],[1047,.45]]);

/* ---------- Imágenes ---------- */
const ruta=k=>'img/'+k+'.webp';
const pic=k=>`<img src="${ruta(k)}" alt="" draggable="false">`;
const FOTO={};
function foto(k){return FOTO[k]||(FOTO[k]=new Promise(ok=>{const i=new Image();i.onload=()=>ok(i);i.onerror=()=>{delete FOTO[k];ok(null);};i.src=ruta(k);}));}

/* ---------- Modos y niveles ----------
   Cada modo tiene 10 niveles. dif() da la dificultad de 0 a 2 (de 1 a 2 es la parte experta).
   E([...],[...]) elige el valor que toca: la primera lista va de 0 a 1 y la segunda, de 1 a 2. */
const NIVELES=10;
const MODOS={facil:{n:'Fácil',a:.3,b:.7,pista:20000},medio:{n:'Medio',a:.6,b:1.05,pista:30000,rondas:6,cortas:3},dificil:{n:'Difícil',a:1.01,b:1.6,pista:45000,rondas:8,cortas:4},experto:{n:'Experto',a:1.5,b:2,pista:0,rondas:10,cortas:5}};
const SIG={facil:'medio',medio:'dificil',dificil:'experto'};
const leer=(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:v;}catch(_){return d;}};
const poner=(k,v)=>{try{localStorage.setItem(k,v);}catch(_){}};
let MODO=MODOS[leer('fam-modo','')]?leer('fam-modo',''):'facil';
const nivelDe=(k,m=MODO)=>Math.max(1,Math.min(NIVELES,+leer('fam-niv-'+m+'-'+k,1)||1));
const ponerNivel=(k,v,m=MODO)=>poner('fam-niv-'+m+'-'+k,Math.max(1,Math.min(NIVELES,v)));
// los niveles de la versión anterior pasan al modo fácil
['quees','parejas','pasos','sitio','busca','puzzle','donde','tubos'].forEach(k=>{const v=+leer('fam-niv-'+k,0);if(v>1&&leer('fam-niv-facil-'+k,null)===null)ponerNivel(k,(v-1)*2+1,'facil');});

let G=null,ronda=0,pistaT=null,pistaFn=null,ocupado=false,gen=0;
let peso=1; // cuánto cuenta cada fallo para subir o bajar de nivel (menos si hay muchas piezas)
let K=null,plan=[],seg=0,rSeg=0,err=0,cambios=[],total=0,modo='uno';
const nv=()=>nivelDe(K);
const dif=()=>{const m=MODOS[MODO];return m.a+(m.b-m.a)*(nv()-1)/(NIVELES-1);};
const E=(l,x)=>{const d=dif();if(d>1&&x)return x[Math.min(x.length-1,Math.floor((d-1)*x.length))];return l[Math.min(l.length-1,Math.floor(d*l.length))];};

/* ---------- Ayudas para pintar ---------- */
const luego=(f,ms)=>{const g=gen;setTimeout(()=>{if(g===gen)f();},ms);};
const stage=$('#stage');
const movil=()=>Math.min(innerWidth,innerHeight)<560;
const horizontal=()=>innerWidth>innerHeight;
const baja=()=>horizontal()&&innerHeight<480; // móvil tumbado: la foto a un lado y las respuestas al otro
function ver(id){document.querySelectorAll('.scr').forEach(s=>s.classList.toggle('on',s.id===id));}
function el(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}
function msg(t,bien){const m=$('#msg');m.textContent=t||'';m.classList.toggle('good',!!bien);
  // una frase larga encoge la letra, para que no empuje el juego
  m.style.cssText='line-height:1.15';if(!t)return;const alto=$('#pbtn').offsetHeight;let z=parseFloat(getComputedStyle(m).fontSize);while(alto&&m.offsetHeight>alto&&z>16)m.style.fontSize=--z+'px';}
// Reparte n casillas en el hueco que haya. prop = ancho/alto deseado de cada casilla; tope = tamaño máximo de alto
function rejilla(caja,n,prop=1,tope=240){
  if(n>12)caja.style.gap=(movil()?7:11)+'px'; // muchas casillas: menos hueco y más foto
  const W=caja.clientWidth,H=caja.clientHeight,gap=parseFloat(getComputedStyle(caja).rowGap)||(movil()?11:18);let mejor=null;
  for(let c=1;c<=n;c++){const f=Math.ceil(n/c),w=(W-gap*(c-1))/c,h=(H-gap*(f-1))/f-6;
    const alto=Math.min(h,w/prop,tope),huecos=c*f-n,nota=alto*(1-.06*huecos);if(!mejor||nota>mejor.nota+.5)mejor={c,f,w,h,alto,nota};}
  const alto=Math.floor(prop===1?mejor.alto:Math.min(mejor.h,tope)),ancho=Math.floor(prop===1?mejor.alto:Math.min(mejor.w,alto*prop*1.5));
  // columnas de media casilla: así la última fila, si no se llena, queda centrada
  caja.style.gridTemplateColumns=`repeat(${mejor.c*2},${(ancho-gap)/2}px)`;caja.style.gridAutoRows=alto+'px';
  const enUltima=n-mejor.c*(mejor.f-1);[...caja.children].forEach((e,i)=>e.style.gridColumn=(i===n-enUltima?mejor.c-enUltima+1+' / ':'')+'span 2');
  caja.querySelectorAll('.emo').forEach(e=>e.style.fontSize=Math.floor(Math.min(ancho,alto)*(e.dataset.p||.88))+'px');
  return{ancho,alto};
}
// Mismo tamaño de letra para todos: el más grande con el que cabe el más largo
function ajusta(els,max,min=13){
  els=[...els];let t=max;const cabe=()=>els.every(e=>e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+1);
  const pon=()=>els.forEach(e=>e.style.fontSize=t+'px');pon();while(t>min&&!cabe()){t-=t>30?2:1;pon();}return t;
}
// Botones de respuesta. ops: [{h:html, ok:bool, dato}]
function respuestas(ops,{prop=2.6,tope=130,max=44,bien,mal='Casi. Mira otra vez.',al}={}){
  const caja=el('div','rej');stage.appendChild(caja);let buena;
  const bs=ops.map(o=>{const b=el('button','opt txt',o.h);b._o=o;caja.appendChild(b);if(o.ok)buena=b;
    b.onclick=()=>{if(ocupado)return;if(al)al(o);
      if(o.ok){b.classList.add('bien');rondaHecha(typeof bien==='function'?bien(o):bien);}
      else{b.classList.add('no');fallo(b,typeof mal==='function'?mal(o):mal);}};return b;});
  rejilla(caja,ops.length,prop,tope);if(!caja.querySelector('.emo'))ajusta(bs,max);
  pistaFn=()=>buena;return bs;
}
// Elegir sin repetir lo que ha salido hace poco
// (se guarda, para que tampoco se repita al volver a abrir la app)
let VISTO={};try{VISTO=JSON.parse(leer('fam-visto','{}'))||{};}catch(_){}
addEventListener('visibilitychange',()=>{if(document.hidden)poner('fam-visto',JSON.stringify(VISTO));});
function elige(k,l,id=x=>x.e||x){const v=VISTO[k]||(VISTO[k]=[]);let o=l.filter(x=>!v.includes(id(x)));if(!o.length)o=l;const x=o[rnd(o.length)];v.push(id(x));while(v.length>Math.floor(l.length*.6))v.shift();return x;}

/* ---------- Partida ---------- */
const RONDAS=5,JUEGOS_HOY=12;
// En difícil y experto las partidas son más largas
const rondasDe=k=>{if(JUEGOS[k].partida)return JUEGOS[k].partida[MODO];const r=JUEGOS[k].rondas,m=MODOS[MODO];return r===2?(m.rondas?3:2):r?(m.cortas||r):(m.rondas||RONDAS);};
function puntos(){
  const d=$('#dots'),hoy=modo==='hoy',p=plan[Math.min(seg,plan.length-1)],n=hoy?p.r:total,h=hoy?rSeg:ronda;d.innerHTML='';
  d.appendChild(el('b','',hoy?'Juego '+(Math.min(seg,plan.length-1)+1)+' de '+plan.length+', nivel '+nv():MODOS[MODO].n+', nivel '+nv()));for(let i=0;i<n;i++)d.appendChild(el('i',i<h?'ok':''));}
function quitarPista(){clearTimeout(pistaT);document.querySelectorAll('.pista').forEach(e=>e.classList.remove('pista'));}
function mostrarPista(){const e=pistaFn&&pistaFn();if(!e)return false;quitarPista();e.classList.add('pista');decir('Mira aquí.',false);return true;}
function armarPista(){quitarPista();$('#pbtn').disabled=!pistaFn;if(!pistaFn)return;if(MODOS[MODO].pista)pistaT=setTimeout(mostrarPista,MODOS[MODO].pista*(G&&G.calma||1));}
$('#pbtn').onclick=()=>{if(ocupado)return;if(mostrarPista())err+=2*peso;};
function sacudir(e){e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake');}
document.addEventListener('pointerdown',ev=>{if(G&&!ev.target.closest('#pbtn'))armarPista();},true);
function preguntar(t,voz){$('#ask').textContent=t;decir(voz||t);}
function fallo(e,t){err++;sNo();sacudir(e);msg(t);decir(t,false);}

const JUEGOS={};
const oculto=k=>(S.ocultos||[]).includes(k);
const visibles=()=>Object.keys(JUEGOS).filter(k=>!oculto(k));
function arrancar(){gen++;ronda=0;seg=0;rSeg=0;err=0;cambios=[];total=plan.reduce((a,p)=>a+p.r,0);ver('game');siguiente();}
function empezar(k){
  if(k==='hoy'){modo='hoy';
    // Sesión larga y variada: 12 juegos muy mezclados (como mucho 2 rondas seguidas de cada uno), al menos uno de cada grupo, dejando para el final los de la última vez
    const v=visibles(),antes=leer('fam-hoy','').split(','),hace=k=>antes.includes(k)?Math.floor(antes.indexOf(k)/JUEGOS_HOY):9,nuevo=l=>shuffle(l).sort((a,b)=>hace(b)-hace(a)),grupo=k=>SECCIONES.findIndex(s=>s.j.includes(k));
    const l=SECCIONES.map(s=>nuevo(s.j.filter(j=>v.includes(j)))[0]).filter(Boolean);
    const resto=nuevo(v.filter(j=>!l.includes(j)));
    resto.forEach(j=>{if(l.length<JUEGOS_HOY&&l.filter(x=>grupo(x)===grupo(j)).length<5)l.push(j);}); // ningún grupo ocupa media sesión
    resto.forEach(j=>{if(l.length<JUEGOS_HOY&&!l.includes(j))l.push(j);});
    let o=shuffle(l);for(let i=0;i<800&&o.some((k,n)=>n&&grupo(k)===grupo(o[n-1]));i++)o=shuffle(l); // sin dos seguidos del mismo grupo
    poner('fam-hoy',[...o,...antes].slice(0,JUEGOS_HOY*3).join(','));
    plan=o.map(k=>({k,r:JUEGOS[k].rondas||JUEGOS[k].larga?1:2}));}
  else{modo='uno';plan=[{k,r:rondasDe(k)}];}
  arrancar();
}
function cerrarSeg(){
  const p=plan[seg],L=nivelDe(p.k),t=JUEGOS[p.k].titulo;
  if(err<=p.r*1.2){const n=Math.min(NIVELES,L+(err===0&&modo==='uno'?2:1));cambios.push({t,sube:L<NIVELES,tope:L===NIVELES,n});ponerNivel(p.k,n);} // sin ningún fallo, sube dos
  else if(err>=p.r*3&&L>1){ponerNivel(p.k,L-1);cambios.push({t,baja:true,n:L-1});}
}
function pintarRonda(){quitarPista();pistaFn=null;ocupado=false;peso=1;msg('');stage.innerHTML='';stage.className='stage';G.ronda();armarPista();}
function siguiente(){
  quitarPista();pistaFn=null;
  if(rSeg>=plan[seg].r){cerrarSeg();seg++;rSeg=0;err=0;}
  if(seg>=plan.length){fin();return;}
  K=plan[seg].k;G=JUEGOS[K];$('#ttl').textContent=G.titulo;document.body.dataset.s=SECCIONES.find(s=>s.j.includes(K)).s;document.body.dataset.k=K;puntos();pintarRonda();
}
// si se gira la tablet, la ronda se vuelve a pintar a la nueva medida
let anchoAntes=innerWidth,girando=false;
addEventListener('resize',()=>{if(innerWidth===anchoAntes)return;anchoAntes=innerWidth;if(!G||ocupado)return;gen++;girando=true;pintarRonda();girando=false;});
function rondaHecha(texto){
  ocupado=true;quitarPista();pistaFn=null;$('#pbtn').disabled=true;ronda++;rSeg++;puntos();sBien();msg(texto,true);decir(texto);
  luego(siguiente,2200+Math.min(2600,texto.length*28));
}
function fin(){
  poner('fam-visto',JSON.stringify(VISTO));quitarPista();G=null;sFin();pintarHome();
  const frases=['Lo has hecho estupendamente','¡Qué bien se te da!','¡Fenomenal!','¡Muy bien, de verdad!'];
  let f=frases[rnd(frases.length)];
  const sube=cambios.filter(c=>c.sube),baja=cambios.filter(c=>c.baja),tope=cambios.some(c=>c.tope);
  if(sube.length)f=f.replace(/([^!])$/,'$1.')+(modo==='uno'?' ¡Has subido al nivel '+sube[0].n+'!':' ¡Has subido de nivel en '+(sube.length>3?sube.length+' juegos':sube.map(c=>c.t).join(', '))+'!');
  else if(baja.length)f=f.replace(/([^!])$/,'$1.')+' La próxima vez será un poco más fácil.';
  const k0=plan[0].k,seguir=()=>empezar(modo==='hoy'?'hoy':k0);
  const otra=$('#otra'),auto=$('#finAuto'),sm=$('#subeModo');auto.textContent='';sm.style.display='none';
  if(modo==='uno'){
    if(tope){f='¡Has completado los 10 niveles!';
      if(SIG[MODO]){sm.style.display='';sm.textContent='Probar el modo '+MODOS[SIG[MODO]].n.toLowerCase();sm.onclick=()=>{ponerModo(SIG[MODO]);empezar(k0);};}}
    otra.textContent=sube.length?'Ir al nivel '+nivelDe(k0):'Seguir jugando';
    // Seguimiento automático: empieza solo la siguiente partida
    if(!(tope&&SIG[MODO])){let n=8;auto.textContent='Seguimos solos en '+n+' segundos…';
      const g=gen,tick=()=>{if(g!==gen||!$('#fin').classList.contains('on'))return;n--;if(n<=0){seguir();return;}auto.textContent='Seguimos solos en '+n+' segundos…';setTimeout(tick,1000);};
      setTimeout(tick,1000);}
  }else otra.textContent='Otra sesión';
  document.body.dataset.s='palabras';$('#finTxt').textContent=f;ver('fin');decir('¡Muy bien hecho! '+f);
  otra.onclick=seguir;
}
function volver(){gen++;quitarPista();G=null;pistaFn=null;try{speechSynthesis.cancel();}catch(_){}document.body.dataset.s='palabras';pintarHome();ver('home');}
$('#back').onclick=volver;$('#inicio').onclick=volver;
$('#say').onclick=()=>decir(ultimaFrase);
$('#vozb').onclick=()=>{S.voz=S.voz?0:1;guardar();pintarAjustes();if(S.voz)decir(ultimaFrase);else try{speechSynthesis.cancel();}catch(_){}};
