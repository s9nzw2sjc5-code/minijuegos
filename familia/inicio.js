'use strict';
/* Pantalla de inicio, modos y ajustes */
const svg=t=>`<svg viewBox="0 0 48 48" aria-hidden="true"><g stroke="#14264A" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${t}</g></svg>`;
const letras=(t,s)=>`<text x="24" y="${s>16?31:29}" text-anchor="middle" font-size="${s}" font-weight="800" fill="#14264A" stroke="none">${t}</text>`;
const ICONO={
  hoy:svg('<path d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z" fill="#fff"/>'),
  quees:pic('vaca'),donde:pic('gallo'),pasos:pic('p-freir'),sitio:pic('camisa'),
  parejas:`<i class="dosc">${pic('gato')}${pic('gato')}</i>`,
  busca:svg('<circle cx="20" cy="20" r="13" fill="#D9ECFF"/><path d="M30 30l13 13" stroke-width="6"/>'),
  puzzle:svg('<path d="M6 14h11q-3-9 5-9t5 9h11v11q9-3 9 5t-9 5v9H6V33q8 2 8-4t-8-4z" fill="#7CC68D"/>'),
  tubos:svg('<path d="M17 4h14v8l5 6v22q0 5-5 5H17q-5 0-5-5V18l5-6z" fill="#fff"/><path d="M14 22h20v9H14z" fill="#FDD835" stroke="none"/><path d="M14 31h20v9q0 3-3 3H17q-3 0-3-3z" fill="#E53935" stroke="none"/>'),
  atasco:cocheSvg('#E53935',2,1),
  intruso:svg('<circle cx="13" cy="13" r="8" fill="#7CC68D"/><circle cx="35" cy="13" r="8" fill="#7CC68D"/><circle cx="13" cy="35" r="8" fill="#7CC68D"/><path d="M27 27h16v16H27z" fill="#FF8A65"/>'),
  falta:svg('<rect x="9" y="5" width="30" height="38" rx="6" fill="#A3284B"/><text x="24" y="33" text-anchor="middle" font-size="25" font-weight="900" fill="#fff" stroke="none">?</text>'),
  nombres:svg('<rect x="3" y="10" width="42" height="28" rx="6" fill="#FFD9E6"/>'+letras('Ana',17)),
  refranes:svg('<path d="M5 8h38v24H22l-9 9v-9H5z" fill="#FFF3C4"/><path d="M13 17h22M13 24h13"/>'),
  palabra:svg('<rect x="2" y="13" width="20" height="22" rx="4" fill="#fff"/><rect x="26" y="13" width="20" height="22" rx="4" fill="#FFF3C4" stroke-dasharray="4 5"/><text x="12" y="30" text-anchor="middle" font-size="17" font-weight="800" fill="#14264A" stroke="none">A</text>'),
  contar:svg('<rect x="3" y="10" width="42" height="28" rx="6" fill="#D9ECFF"/>'+letras('123',18)),
  monedas:'<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="21" fill="#C9CED4" stroke="#14264A" stroke-width="3"/><circle cx="24" cy="24" r="14.500" fill="#E9C767"/>'+letras('2€',17)+'</svg>',
  hora:svg('<circle cx="24" cy="24" r="19" fill="#fff"/><path d="M24 24V12M24 24l8 5"/>'),
  despues:svg('<rect x="5" y="8" width="38" height="35" rx="5" fill="#fff"/><path d="M5 18h38" /><path d="M14 4v8M34 4v8"/><path d="M16 31h15M26 25l6 6-6 6"/>'),
};
Object.assign(ICONO,{
  difer:`<i class="dosc dosf">${pic('z-salon')}${pic('z-salon')}</i>`,casa:`<i class="unaf">${pic('z-cocina')}</i>`});
const SECCIONES=[
  {t:'Palabras',s:'palabras',j:['nombres','refranes','palabra']},
  {t:'Imágenes',s:'imagenes',j:['quees','busca','donde','intruso','puzzle','difer','casa']},
  {t:'Memoria',s:'memoria',j:['parejas','falta']},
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
addEventListener('load',()=>{
  Object.keys(ESCENARIOS).forEach(k=>{foto('s-'+k);foto('s-'+k+'-a');});
  [5000,2000,1000,500,200,100,50,20,10].forEach(c=>foto("e-"+c));
  [...new Set([...TODO.map(x=>x.e),...SECUENCIAS.flatMap(q=>q.p.map(p=>p.e))])].forEach(foto);
  setTimeout(()=>PUZZLES.forEach(p=>fetch(ruta(p[0])).catch(()=>{})),4000); // paisajes: solo se guardan, para jugar sin internet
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
