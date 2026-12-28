// Progresión · almacén: leer, validar y guardar. Solo puede escribir en sus tres tipos de clave;
// las partidas y los récords de los juegos no pasan por aquí. Nunca borra nada.
(function(raiz,fab){const nodo=typeof module==='object'&&module.exports,M=nodo?null:(raiz.MetaJuegos=raiz.MetaJuegos||{}),m=fab(nodo?require('./reglas.js'):M.reglas);if(nodo)module.exports=m;else M.almacen=m;})(typeof self!=='undefined'?self:globalThis,function(R){
'use strict';
const V=1,PRE='minijuegos:meta:v1:',LISTA=PRE+'perfiles',PERFIL=PRE+'perfil:',GLOBAL=PRE+'global';
const MAX={movimientos:200,ids:600,perfiles:8,alias:20,texto:150000,copia:1500000};
const ID=/^p[a-z0-9]{12,20}$/,NOMBRE=/^[a-z0-9]{2,20}$/,EV=/^[A-Za-z0-9:._-]{4,40}$/,DIA=/^\d{4}-\d\d-\d\d$/;
const obj=o=>!!o&&typeof o==='object'&&!Array.isArray(o),nat=(v,max=Number.MAX_SAFE_INTEGER)=>R.entero(v,0,max),mapa=(o,max)=>obj(o)&&Object.keys(o).length<=100&&Object.keys(o).every(k=>NOMBRE.test(k)&&nat(o[k],max));
const aliasBien=a=>typeof a==='string'&&a.trim()===a&&[...a].length>=1&&[...a].length<=MAX.alias&&!/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u2028-\u202e\u2066-\u2069\ufeff]/.test(a);

const perfilNuevo=(id,alias,avatar,t)=>({v:V,id,alias,avatar,creado:t,xp:0,monedas:0,hechos:{},marcas:{},hoy:{dia:'',partidas:{}},est:{partidas:{},records:0},mov:{base:{n:0,xp:0,monedas:0},ultimos:[]},ids:[],logros:{},compras:{},puesto:{marco:'',fondo:''}});
// Campos de la Fase 3: un perfil anterior no los trae y vale igual
const puestoBien=o=>obj(o)&&['marco','fondo'].every(k=>o[k]===''||typeof o[k]==='string'&&NOMBRE.test(o[k]));
const completa=p=>{p.logros=p.logros||{};p.compras=p.compras||{};p.puesto=p.puesto||{marco:'',fondo:''};return p;};

// Devuelve null si el perfil está sano, o qué le pasa
function falloPerfil(p,id){
 if(!obj(p))return'no es un perfil';if(p.v!==V)return'version';
 if(typeof p.id!=='string'||!ID.test(p.id)||(id&&p.id!==id))return'id';
 if(!aliasBien(p.alias))return'alias';if(typeof p.avatar!=='string'||!/^[a-z]{2,12}$/.test(p.avatar))return'avatar';
 if(!nat(p.creado)||!nat(p.xp,R.AJUSTES.topeXp)||!nat(p.monedas,R.AJUSTES.topeMonedas))return'cantidades';
 if(!mapa(p.hechos,100000)||!mapa(p.marcas,1e9))return'marcas';
 if(!obj(p.hoy)||!(p.hoy.dia===''||typeof p.hoy.dia==='string'&&DIA.test(p.hoy.dia))||!mapa(p.hoy.partidas))return'hoy';
 if(!obj(p.est)||!mapa(p.est.partidas)||!nat(p.est.records))return'estadisticas';
 if(p.logros!==undefined&&!mapa(p.logros)||p.compras!==undefined&&!mapa(p.compras)||p.puesto!==undefined&&!puestoBien(p.puesto))return'coleccion';
 const m=p.mov;if(!obj(m)||!obj(m.base)||!nat(m.base.n)||!nat(m.base.xp)||!nat(m.base.monedas)||!Array.isArray(m.ultimos)||m.ultimos.length>MAX.movimientos)return'movimientos';
 if(!Array.isArray(p.ids)||p.ids.length>MAX.ids||!p.ids.every(i=>typeof i==='string'&&EV.test(i)))return'ids';
 const ids=new Set(p.ids);if(ids.size!==p.ids.length)return'ids repetidos';
 // El saldo tiene que salir de sumar los movimientos, y nunca puede quedar en negativo por el camino
 let x=m.base.xp,c=m.base.monedas;const vistos=new Set();
 for(const o of m.ultimos){if(!obj(o)||typeof o.id!=='string'||!ids.has(o.id)||vistos.has(o.id)||!nat(o.t)||typeof o.j!=='string'||!NOMBRE.test(o.j)||typeof o.m!=='string'||!NOMBRE.test(o.m)||!nat(o.xp)||!Number.isSafeInteger(o.monedas))return'movimientos';vistos.add(o.id);x+=o.xp;c+=o.monedas;if(c<0)return'saldo negativo';}
 return x===p.xp&&c===p.monedas?null:'el saldo no cuadra';
}
function falloLista(l){
 if(!obj(l))return'no es una lista';if(l.v!==V)return'version';
 if(!Array.isArray(l.ids)||l.ids.length>MAX.perfiles||!l.ids.every(i=>typeof i==='string'&&ID.test(i))||new Set(l.ids).size!==l.ids.length)return'ids';
 return l.activo===null&&!l.ids.length||l.ids.includes(l.activo)?null:'activo';
}
// Lo común a todos los perfiles: récord de cada juego (0 si aún no hay) y nivel más alto premiado
const falloGlobal=g=>!obj(g)?'no es un registro':g.v!==V?'version':mapa(g.marcas,1e9)&&mapa(g.hechos,100000)?null:'marcas';
// Los movimientos más antiguos se suman a la base: se pierde el detalle, no el saldo
// Un movimiento cuyo nombre ya no se recuerda también va a la base (pasa con muchas partidas sin premio seguidas)
function compacta(p){const m=p.mov;if(p.ids.length>MAX.ids)p.ids.splice(0,p.ids.length-MAX.ids);const hay=new Set(p.ids);while(m.ultimos.length>MAX.movimientos||m.ultimos.length&&!hay.has(m.ultimos[0].id)){const o=m.ultimos.shift();m.base.n++;m.base.xp+=o.xp;m.base.monedas+=o.monedas;}return p;}

// dame() devuelve localStorage. Es una función porque con la memoria bloqueada el simple acceso ya falla.
function crea(dame){
 function lee(clave,fallo){let t;try{t=dame().getItem(clave);}catch(_){return{estado:'bloqueado',texto:null,datos:null};}
  if(t===null)return{estado:'vacio',texto:null,datos:null};
  let d;try{d=JSON.parse(t);}catch(_){return{estado:'ilegible',por:'no es JSON',texto:t,datos:null};}
  if(obj(d)&&Number.isSafeInteger(d.v)&&d.v>V)return{estado:'version',texto:t,datos:null};
  const por=fallo(d);return por?{estado:'ilegible',por,texto:t,datos:null}:{estado:'ok',texto:t,datos:d};}
 const leeLista=()=>lee(LISTA,falloLista),leePerfil=id=>lee(PERFIL+id,p=>falloPerfil(p,id));
 // antes: el texto que se espera encontrar. Si hay otra cosa, no se escribe.
 function escribe(clave,datos,fallo,antes){
  if(clave!==LISTA&&clave!==GLOBAL&&!(clave.startsWith(PERFIL)&&ID.test(clave.slice(PERFIL.length))))return{ok:false,error:'clave'};
  if(fallo(datos))return{ok:false,error:'invalido'};
  const t=JSON.stringify(datos);if(t.length>MAX.texto)return{ok:false,error:'grande'};
  let s;try{s=dame();if(s.getItem(clave)!==antes)return{ok:false,error:'cambiado'};}catch(_){return{ok:false,error:'bloqueado'};}
  try{s.setItem(clave,t);return s.getItem(clave)===t?{ok:true,texto:t}:{ok:false,error:'no-guardado'};}
  catch(e){return{ok:false,error:e&&(e.name==='SecurityError'||e.name==='InvalidStateError')?'bloqueado':'lleno'};}}
 // Récord que ya tenía un juego antes de los perfiles. Solo lectura, y solo de las claves que nombran las reglas
 function leeRecord(k){const j=R.juego(k);if(!j||!j.record)return 0;try{const n=Number(dame().getItem(j.record));return nat(n,1e9)?n:0;}catch(_){return 0;}}
 return{leeLista,leePerfil,leeRecord,leeGlobal:()=>lee(GLOBAL,falloGlobal),guardaGlobal:(g,antes)=>escribe(GLOBAL,g,falloGlobal,antes),
  guardaLista:(l,antes)=>escribe(LISTA,l,falloLista,antes),
  guardaPerfil:(p,antes)=>escribe(PERFIL+p.id,p,q=>falloPerfil(q,p.id),antes)};
}

// ---------- Copias de seguridad ----------
const TIPO='copia-progreso';
const hazCopia=(perfiles,t)=>JSON.stringify({app:'minijuegos',tipo:TIPO,v:V,fecha:t,perfiles});
// Se queda solo con los campos conocidos: lo demás que traiga un archivo no entra
const soloMapa=o=>Object.fromEntries(Object.keys(o).map(k=>[k,o[k]]));
const limpia=p=>({v:V,id:p.id,alias:p.alias,avatar:p.avatar,creado:p.creado,xp:p.xp,monedas:p.monedas,hechos:soloMapa(p.hechos),marcas:soloMapa(p.marcas),hoy:{dia:p.hoy.dia,partidas:soloMapa(p.hoy.partidas)},est:{partidas:soloMapa(p.est.partidas),records:p.est.records},
 mov:{base:{n:p.mov.base.n,xp:p.mov.base.xp,monedas:p.mov.base.monedas},ultimos:p.mov.ultimos.map(o=>({id:o.id,t:o.t,j:o.j,m:o.m,xp:o.xp,monedas:o.monedas}))},ids:p.ids.slice(),logros:soloMapa(p.logros||{}),compras:soloMapa(p.compras||{}),puesto:p.puesto?{marco:p.puesto.marco,fondo:p.puesto.fondo}:{marco:'',fondo:''}});
function leeCopia(texto){
 if(typeof texto!=='string'||texto.length>MAX.copia)return{ok:false,error:'grande'};
 let c;try{c=JSON.parse(texto.replace(/^\ufeff/,''));}catch(_){return{ok:false,error:'no-es-copia'};}
 if(!obj(c)||c.app!=='minijuegos'||c.tipo!==TIPO)return{ok:false,error:'no-es-copia'};
 if(c.v!==V)return{ok:false,error:'version'};
 if(!Array.isArray(c.perfiles)||!c.perfiles.length||c.perfiles.length>MAX.perfiles)return{ok:false,error:'danada'};
 for(const p of c.perfiles){const f=falloPerfil(p);if(f)return{ok:false,error:'danada',por:f};}
 if(new Set(c.perfiles.map(p=>p.id)).size!==c.perfiles.length)return{ok:false,error:'danada'};
 return{ok:true,perfiles:c.perfiles.map(limpia)};
}
return{V,PRE,LISTA,PERFIL,GLOBAL,MAX,ID,aliasBien,perfilNuevo,completa,falloPerfil,falloLista,falloGlobal,compacta,crea,hazCopia,leeCopia};
});
