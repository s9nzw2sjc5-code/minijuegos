// Colección compartida, como las dos partidas. Un sello permanente por capítulo y modo.
// Solo leemos la partida persistida. No aceptamos mensajes ni contadores de acciones.
(function(){
'use strict';
const album=[
 {clave:'granjitaSave',modo:'rel',id:'mjPostalRel1',nombre:'Relajado',titulo:'Pan entre nubes',texto:'El pan aún está caliente cuando asoma una casita lila entre las nubes.'},
 {clave:'granjitaValle',modo:'valle',id:'mjPostalValle1',nombre:'Valle',titulo:'Una luz en el valle',texto:'Al caer la tarde, una ventana se enciende al otro lado del valle.'}
];
function descubre(s,p){
 const sello=s.getItem(p.id);
 if(sello!==null)return sello==='1';
 let g;
 try{g=JSON.parse(s.getItem(p.clave))}catch{return false}
 if(g?.v!==1||g.modo!==p.modo||!Array.isArray(g.pl)||g.pl.length!==30||
    !Array.isArray(g.ani)||!Number.isInteger(g.hi?.c)||g.hi.c<1||g.hi.c>7)return false;
 s.setItem(p.id,'1');
 if(s.getItem(p.id)!=='1')throw Error('No guardado');
 return true;
}
if(typeof module==='object'){module.exports={album,descubre};return}
const panel=document.getElementById('pf-postales');
if(!panel)return;
function paisaje(noche){
 const cielo=noche?'#484778':'#a6dded',suelo=noche?'#355757':'#689556';
 return `<svg aria-hidden="true" viewBox="0 0 300 104" width="100%">
 <rect width="300" height="104" rx="14" fill="${cielo}"/>
 <circle cx="238" cy="30" r="18" fill="#ffe59c"/>
 ${noche?'<circle cx="245" cy="24" r="15" fill="#484778"/><path fill="#fff8db" d="M29 20l3 5 5 2-5 2-3 6-2-6-6-2 6-2zM168 15l2 4 5 1-5 2-2 4-2-4-4-2 4-1z"/>':'<path d="M145 34h52m-40-7h22M26 26h35" stroke="#fff9ed" stroke-width="11" stroke-linecap="round"/>'}
 <path d="M0 70Q53 35 148 73Q244 28 300 60V90Q300 104 286 104H14Q0 104 0 90Z" fill="${suelo}"/>
 <path d="M72 76V46L100 26 128 46V76Z" fill="#d7b9ea"/>
 <path d="M64 49L100 20 136 49" fill="none" stroke="#74436b" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
 <path fill="#74436b" d="M80 76V56Q88 46 96 56V76Z"/>
 <rect x="104" y="52" width="16" height="14" rx="3" fill="#ffe078"/>
 <path d="M88 76Q89 84 121 86T163 104" fill="none" stroke="#e9bc8a" stroke-width="12"/>
 <path d="M193 80l12-36 12 36m-2 6 10-29 11 29M21 88l14-39 14 39" fill="#23453f"/>
 </svg>`;
}
function pinta(){
 let total=0,fallo=false;
 panel.replaceChildren();
 const h=document.createElement('h2');panel.append(h);
 for(const p of album){
  let si=false;
  try{si=descubre(localStorage,p)}catch{fallo=true}
  const tarjeta=document.createElement('article');
  if(si){total++;tarjeta.innerHTML=paisaje(p.modo==='valle')}
  const nombre=document.createElement('strong'),t=document.createElement('p');
  nombre.textContent=p.nombre+(si?' · '+p.titulo:'');
  t.textContent=si?p.texto:'Termina el primer capítulo de la historia en este modo para descubrir la postal.';
  tarjeta.append(nombre,t);panel.append(tarjeta);
 }
 h.textContent='Postales de Granjita · '+total+'/2';
 const pie=document.createElement('small');
 pie.textContent=fallo?'No se pudo consultar o guardar la colección. Reabre el perfil cuando haya espacio.':'Compartidas en este dispositivo. Sin plazos y solo de adorno.';
 panel.append(pie);
}
document.getElementById('verPerfil').addEventListener('click',pinta);
addEventListener('popstate',pinta);
addEventListener('storage',e=>{if(album.some(p=>p.clave===e.key||p.id===e.key))pinta()});
pinta();
})();
