(function(A){
'use strict';
const max=12000000, estrellas=10000;
function exigir(ok){if(!ok)throw Error('Formato, versión o datos no válidos.')}
const ciudades=['vega','sierra','bahia','canon','islas','noche'];
const lugares=['isla','rio','archi','sierra','costa'];
const opciones={
 mjPostalRel1:["1"],mjPostalValle1:["1"],
 mjUltimo:"aldea granjita caminos lineas hilos atasco colores tuberias 2048 bloques tetris".split(" "),
 aldeaModo:['cap','lib'],aldeaLugar:lugares,granjitaModo:['rel','valle'],
 caminosCiudad:ciudades,speedLineas:['1','1.5','2'],speedCaminos:['1','2']
};
for(const k of 'aldeaPlegado granjitaSon sonidoJuegos gano2048 caminosParar tubosVisto hilosVisto atascoVisto'.split(' '))opciones[k]=['','0','1'];
const numeros='bs2048 bloques-best bsAldea bsGranjita bsTetris bsCaminos bsColores bsLineas colLevel tubosNivel hilosNivel atascoNivel'.split(' ').concat(ciudades.map(c=>'caminosRec_'+c));
const partidas={
 'bloques-save':[0,'board','pieces'],save2048:[0,'g'],saveTetris:[0,'B','bag'],
 saveHilos:[1,'sol','ends','paths'],saveAtasco:[1,'pos','hist'],saveTubos:[1,'cur','sol'],
 saveLineas:[2,'st','lines','trains'],saveCaminos:[5,'roads','lin'],saveColores:[2,'tubes'],
 granjitaSave:[1,'pl','ani'],granjitaValle:[1,'pl','ani']
};
for(const lugar of lugares){
 const suf=lugar==='isla'?'':'_'+lugar;
 partidas['aldeaCopias'+suf]=['copias'];
 for(const modo of ['Cap','Lib']){
  const k='aldea'+modo+suf;
  partidas[k]=[1,'gen','arb'];
  partidas[k+'Antes']=['antes'];
 }
}
const fijas=['mjFavoritos',...Object.keys(opciones),...numeros,...Object.keys(partidas)];
function parse(t){
 exigir(typeof t==='string'&&t.length<=max);
 return JSON.parse(t.replace(/^\ufeff/,''),(k,v)=>{
  exigir(!['constructor','prototype','__proto__'].includes(k));
  if(typeof v==='string')exigir(!/[<>]/.test(v));
  if(typeof v==='number')exigir(Number.isFinite(v));
  return v;
 });
}
function partida(t,[version,...listas]){
 if(t==='')return;
 const d=parse(t);
 if(version==='copias'){
  exigir(Array.isArray(d)&&d.length<=3);
  for(const c of d)partida(c.s,partidas.aldeaCap);
 }else if(version==='antes'){
  partida(d.e,partidas.aldeaCap);partida(d.c,['copias']);
 }else{
  exigir(d&&(!version||d.v===version)&&listas.every(k=>Array.isArray(d[k])));
  if(listas[0]==='B')exigir(d.B.length===20&&d.B.every(r=>Array.isArray(r)&&r.length===10)&&Array.isArray(d.cur.m));
  if(listas[0]==='g')exigir(d.g.length===16);
  if(listas[0]==='board')exigir(d.board.length===64);
 }
}
function leer(s){
 const datos={};
 function toma(k){const v=s.getItem(k);if(v!==null)datos[k]=v}
 for(const k of fijas)toma(k);
 for(let i=1;i<=Math.min(estrellas,Number(datos.bsColores)||0);i++)toma('colStars'+i);
 toma(A.GLOBAL);toma(A.LISTA);
 if(A.LISTA in datos){
  const l=JSON.parse(datos[A.LISTA]);exigir(!A.falloLista(l));
  for(const id of l.ids)toma(A.PERFIL+id);
 }
 return JSON.stringify({app:'minijuegos',tipo:'integral',v:1,datos});
}
function preparar(texto,s){
 exigir(texto.length<=max);
 const c=JSON.parse(texto.replace(/^\ufeff/,''));
 exigir(c.app==='minijuegos'&&c.v===1);
 const d=c.datos;
 exigir(c.tipo==='integral'&&d&&typeof d==='object'&&!Array.isArray(d));
 const claves=new Set(fijas);
 if(A.LISTA in d){
  const l=JSON.parse(d[A.LISTA]);exigir(!A.falloLista(l));
  const previo=s.getItem(A.LISTA);
  const local=previo===null?{ids:[]}:JSON.parse(previo);
  if(previo!==null)exigir(!A.falloLista(local));
  for(const id of l.ids){
   const k=A.PERFIL+id;
   const p=JSON.parse(d[k]);exigir(!A.falloPerfil(p,id));
   const limpio=A.leeCopia(A.hazCopia([p],0));exigir(limpio.ok);
   d[k]=JSON.stringify(limpio.perfiles[0]);claves.add(k);
  }
  const ids=[...new Set([...local.ids,...l.ids])];exigir(ids.length<=A.MAX.perfiles);
  d[A.LISTA]=JSON.stringify({v:1,ids,activo:l.activo||local.activo||null});
  claves.add(A.LISTA);
 }
 if(A.GLOBAL in d){
  const g=parse(d[A.GLOBAL]);exigir(!A.falloGlobal(g));
  d[A.GLOBAL]=JSON.stringify({v:1,marcas:g.marcas,hechos:g.hechos});claves.add(A.GLOBAL);
 }
 const cambios=[];
 for(const [k,v] of Object.entries(d)){
  exigir(typeof v==='string');
  if(/^colStars[1-9]\d{0,4}$/.test(k))exigir(+k.slice(8)<=estrellas&&/^[1-3]$/.test(v));
  else{
   exigir(claves.has(k));
   if(Object.hasOwn(opciones,k))exigir(opciones[k].includes(v));
   if(k==='mjFavoritos'){const ids=parse(v);exigir(Array.isArray(ids)&&ids.length<=11&&ids.every(id=>opciones.mjUltimo.includes(id)))}
   if(numeros.includes(k))exigir(/^\d{1,12}$/.test(v));
   if(Object.hasOwn(partidas,k))partida(v,partidas[k]);
  }
  const antes=s.getItem(k);
  if(antes!==v)cambios.push({k,v,antes});
 }
 // Las reducciones liberan espacio antes de las escrituras mayores.
 return cambios.sort((a,b)=>(a.v.length-(a.antes||'').length)-(b.v.length-(b.antes||'').length));
}
function guardar(s,cambios){
 const hechos=[];
 try{
  for(const a of cambios){
   if(s.getItem(a.k)!==a.antes)throw Error('Otra ventana cambió los datos.');
   s.setItem(a.k,a.v);hechos.push(a);
   if(s.getItem(a.k)!==a.v)throw Error();
  }
 }catch{
  let fallo=false;
  for(const {k,antes} of hechos.reverse()){
   try{if(antes===null)s.removeItem(k);else s.setItem(k,antes)}catch{fallo=true}
  }
  throw Error(fallo?'Restauración parcial. Conserva tu copia anterior.':'No se pudo guardar. Comprueba el espacio y los permisos.');
 }
}
if(typeof module==='object'){module.exports={leer,preparar,guardar};return}
const el=id=>document.getElementById(id);
function mensaje(t){el('estadoCopia').textContent=t}
function exportar(){
 try{
  if(frames.some(f=>f.contentWindow.memoriaJuego?.pendiente()))throw Error('Reintenta los guardados pendientes primero.');
  const t=leer(localStorage);preparar(t,localStorage);
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([t],{type:'application/json'}));
  a.download='minijuegos-'+Date.now()+'.json';a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  mensaje('Copia preparada. Comprueba la descarga antes de restaurar.');
 }catch(e){mensaje('No se pudo exportar. '+e.message)}
}
el('exportarTodo').onclick=exportar;
el('archivoTodo').onchange=async e=>{
 const f=e.target.files[0],b=el('aplicarTodo');b.hidden=true;
 if(!f)return;
 e.target.value='';
 try{
  exigir(f.size<=max*4);
  const t=await f.text();
  if(A.leeCopia(t).ok){mensaje('Copia de perfiles de Fase 3. Abre Perfil → Copia de seguridad para elegir qué perfil recuperar.');return}
  const cambios=preparar(t,localStorage);
  mensaje('Copia integral v1. '+cambios.length+' cambios, '+cambios.filter(a=>a.antes!==null).length+' sustituciones. '+cambios.map(a=>a.k).join(', '));
  b.hidden=!cambios.length;
  b.onclick=()=>{
   if(frames.some(f=>f.src)){mensaje('Para restaurar, recarga la portada sin abrir juegos y elige de nuevo el archivo.');return}
   if(!confirm('¿Aplicar estos cambios? Se sustituirán los datos indicados. Cierra las demás pestañas y asegúrate de tener una copia previa.'))return;
   try{
    exigir(JSON.stringify(preparar(t,localStorage))===JSON.stringify(cambios));
    guardar(localStorage,cambios);location.reload();
   }catch(error){mensaje(error.message);b.hidden=true}
  };
 }catch(error){mensaje('No se puede importar esta copia. Comprueba el archivo y los permisos.')}
};
})(typeof module==='object'?require('./almacen.js'):MetaJuegos.almacen);
