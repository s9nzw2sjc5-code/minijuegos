'use strict';
/* Pantalla de inicio, modos y ajustes */
const svg=t=>`<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#14264A" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${t}</g></svg>`;
const letras=(t,s)=>`<text x="24" y="${s>16?31:29}" text-anchor="middle" font-size="${s}" font-weight="800" fill="#14264A" stroke="none">${t}</text>`;
// Dibujos de la portada (portada.js)
const ICONO={...VINETAS,hoy:'<svg viewBox="-50 -50 100 100" aria-hidden="true">'+VINETAS.hoy+'</svg>'};
$('#cab').insertAdjacentHTML('afterbegin',CIELO);
const SECCIONES=[
  {t:'Palabras',s:'palabras',j:['nombres','refranes','palabra','sopa']},
  {t:'Imágenes',s:'imagenes',j:['quees','busca','donde','intruso','puzzle','difer','casa']},
  {t:'Memoria y atención',s:'memoria',j:['parejas','falta','mueve']},
  {t:'Números y tiempo',s:'numeros',j:['contar','monedas','hora','despues']},
  {t:'Pensar',s:'pensar',j:['pasos','sitio','tubos','atasco']},
];
function ponerModo(m){MODO=m;poner('fam-modo',m);pintarHome();}
function pintarHome(){
  document.querySelectorAll('#modos button').forEach(b=>{b.classList.toggle('sel',b.dataset.m===MODO);b.setAttribute('aria-pressed',b.dataset.m===MODO);});
  const t=$('#tiles');t.innerHTML='';
  const tile=(k,n,extra)=>{const b=el('button','tile'+(k==='hoy'?' hoy':''),`<span class="emo">${ICONO[k]}</span><span><b>${n}</b>${extra}</span>`);b.dataset.g=k;b.onclick=()=>empezar(k);return b;};
  if(visibles().length>1)t.appendChild(tile('hoy','Juegos de hoy',''));
  SECCIONES.forEach(s=>{const j=s.j.filter(k=>!oculto(k));if(!j.length)return;
    const z=t.appendChild(el('div'));z.dataset.s=s.s;z.appendChild(el('h2','',s.t));const g=el('div','tg');z.appendChild(g);
    j.forEach(k=>g.appendChild(tile(k,JUEGOS[k].titulo,`<span class="lv">Nivel ${nivelDe(k)} de ${NIVELES}</span>`)));});
  // ajustes
  $('#sModo').textContent=MODOS[MODO].n.toLowerCase();
  const box=$('#sNiveles');box.innerHTML='';
  SECCIONES.flatMap(s=>s.j).forEach(k=>{const off=oculto(k),r=el('div','lvrow',`<span>${JUEGOS[k].titulo}</span><button class="ver${off?' off':''}">${off?'Oculto':'Se ve'}</button><button aria-label="Bajar nivel">−</button><b>Nivel ${nivelDe(k)}</b><button aria-label="Subir nivel">+</button>`);
    const [v,m,p]=r.querySelectorAll('button');
    v.onclick=()=>{const o=S.ocultos||[];if(off)S.ocultos=o.filter(x=>x!==k);else{if(visibles().length===1)return;S.ocultos=[...o,k];}guardar();pintarHome();};
    m.onclick=()=>{ponerNivel(k,nivelDe(k)-1);pintarHome();};p.onclick=()=>{ponerNivel(k,nivelDe(k)+1);pintarHome();};box.appendChild(r);});
}
document.querySelectorAll('#modos button').forEach(b=>b.onclick=()=>{ponerModo(b.dataset.m);decir('Modo '+MODOS[MODO].n,false);});
$('#sReset').onclick=()=>{Object.keys(JUEGOS).forEach(k=>ponerNivel(k,1));pintarHome();};
pintarHome();
/* Cargar las fotos por adelantado y guardar la app para usarla sin internet */
const FOTOS_APP=[...new Set([...Object.keys(ESCENARIOS).flatMap(k=>['s-'+k,'s-'+k+'-a']),...[5000,2000,1000,500,200,100,50,20,10].map(c=>'e-'+c),...TODO.map(x=>x.e),...SECUENCIAS.flatMap(q=>[q.e,...q.p.map(p=>p.e)])])];
// Se piden todas para que queden guardadas, también los paisajes y las fotos de las diferencias
const guardarFotos=()=>[...FOTOS_APP,...PUZZLES.map(p=>p[0]),...Object.keys(FOTOS).flatMap(k=>['r-'+k,'r-'+k+'-a'])].forEach(k=>fetch(ruta(k)).catch(()=>{}));
// La primera vez, y al cambiar de versión, las fotos se han pedido antes de poder guardarlas: se piden otra vez
if('serviceWorker' in navigator)navigator.serviceWorker.addEventListener('controllerchange',guardarFotos);
addEventListener('load',()=>{
  FOTOS_APP.forEach(foto);setTimeout(guardarFotos,4000);
  if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
});
/* Ajustes con pulsación larga */
(()=>{const b=$('#ajBtn'),bar=b.querySelector('i');let t=null,ini=0,raf=0;
  const parar=()=>{clearTimeout(t);cancelAnimationFrame(raf);bar.style.width='0';};
  const anim=()=>{bar.style.width=Math.min(100,(Date.now()-ini)/15)+'%';raf=requestAnimationFrame(anim);};
  b.addEventListener('pointerdown',()=>{ini=Date.now();anim();t=setTimeout(()=>{parar();ver('aj');},1500);});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,parar));
  b.addEventListener('contextmenu',e=>e.preventDefault());
})();
$('#ajBack').onclick=()=>ver('home');
