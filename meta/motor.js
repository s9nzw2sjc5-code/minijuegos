// Progresión · motor: la única puerta para cambiar un perfil. Cada operación relee, comprueba y guarda de una vez.
(function(raiz,fab){const nodo=typeof module==='object'&&module.exports,M=nodo?null:(raiz.MetaJuegos=raiz.MetaJuegos||{}),m=nodo?fab(require('./reglas.js'),require('./almacen.js'),require('./catalogo.js')):fab(M.reglas,M.almacen,M.catalogo);if(nodo)module.exports=m;else M.motor=m;})(typeof self!=='undefined'?self:globalThis,function(R,A,C){
'use strict';
const VUELTA=8000; // ms durante los que se vigila que otra pestaña no haya pisado lo recién guardado
const copia=o=>JSON.parse(JSON.stringify(o));
const fecha=t=>{const d=new Date(t),z=n=>String(n).padStart(2,'0');return d.getFullYear()+'-'+z(d.getMonth()+1)+'-'+z(d.getDate());};
// Una operación cada vez, también entre pestañas. Sin cerrojo del navegador se hace en el acto.
function cerrojoDelNavegador(){const L=typeof navigator!=='undefined'&&navigator.locks;
 return async f=>{if(!L)return f();let hecho=false;try{return await L.request('minijuegos:meta:v1',()=>{hecho=true;return f();});}catch(e){if(hecho)throw e;return f();}};}

function crea({almacen,reloj=()=>Date.now(),azar=Math.random,cerrojo=cerrojoDelNavegador(),logros=C.LOGROS}){
 const recientes=new Map(),creados=new Map(),oyentes=[];
 const avisa=()=>oyentes.forEach(f=>{try{f();}catch(_){}});
 const nuevoId=()=>{let s='p'+reloj().toString(36);while(s.length<18)s+=Math.floor(azar()*36).toString(36);return s.slice(0,18);};
 const no=error=>({ok:false,error});
 const listaLibre=()=>{const l=almacen.leeLista();return l.estado==='vacio'?{...l,datos:{v:A.V,activo:null,ids:[]}}:l.estado==='ok'?{...l,datos:copia(l.datos)}:l;};
 const paso=f=>cerrojo(()=>{const r=f();if(r.ok&&!r.repetido&&!r.corta)avisa();return r;});

 // ---------- Lo común a todos los perfiles ----------
 // Manda lo más alto entre el registro global y lo que consta en los perfiles. Así, si algo se corta entre
 // guardar el perfil y guardar el registro, el récord nuevo ya cuenta y nadie puede cobrarlo otra vez.
 const sube=(o,k,v)=>{if(!R.tiene(o,k)||v>o[k]){o[k]=v;return true;}return false;};
 function comun(id){const g=almacen.leeGlobal(),l=almacen.leeLista(),marcas={},hechos={},ids=new Set();
  if(g.datos){Object.assign(marcas,g.datos.marcas);Object.assign(hechos,g.datos.hechos);}
  for(const i of new Set([...(l.datos?l.datos.ids:[]),...(id?[id]:[])])){const p=almacen.leePerfil(i).datos;if(!p)continue;for(const k in p.marcas)sube(marcas,k,p.marcas[k]);for(const k in p.hechos)sube(hechos,k,p.hechos[k]);p.ids.forEach(x=>ids.add(x));}
  return{anotado:k=>!!g.datos&&R.tiene(g.datos.marcas,k),fiable:g.estado==='ok'||g.estado==='vacio',estado:g.estado,texto:g.texto,marcas,hechos,ids};}
 const guardaComun=(c,forzar)=>{if(!c.fiable&&!forzar)return no('global-'+c.estado);const t={v:A.V,marcas:c.marcas,hechos:c.hechos};return JSON.stringify(t)===c.texto?{ok:true}:almacen.guardaGlobal(t,c.texto);};
 // Punto de partida: el récord que ya tenía el juego. Se lee una sola vez; después lleva la cuenta el registro
 function conRecords(c){for(const k in R.JUEGOS)if(R.JUEGOS[k].record&&!c.anotado(k))sube(c.marcas,k,almacen.leeRecord(k));return c;}
 function asienta(){const l=almacen.leeLista();return l.datos&&l.datos.ids.length?guardaComun(conRecords(comun())):{ok:true};}
 const prepara=()=>cerrojo(asienta);
 // Registro global dañado: solo a petición expresa. Se rehace con los perfiles y el récord del juego
 const reparaGlobal=antes=>paso(()=>{const c=comun();if(c.estado!=='ilegible')return no('no-hace-falta');if(c.texto!==antes)return no('cambiado');return guardaComun(conRecords(c),true);});

 // El perfil se guarda antes que la lista: si se corta en medio, lo que había sigue igual
 function apunta(p,activar){const l=listaLibre();if(!l.datos)return no('lista-'+l.estado);
  if(!l.datos.ids.includes(p.id)){if(l.datos.ids.length>=A.MAX.perfiles)return no('muchos');l.datos.ids.push(p.id);}
  if(activar||l.datos.activo===null)l.datos.activo=p.id;
  return almacen.guardaLista(l.datos,l.texto);}
 function anade(p,activar){const l=listaLibre();if(!l.datos)return no('lista-'+l.estado);if(l.datos.ids.length>=A.MAX.perfiles)return no('muchos');
  let r=almacen.guardaPerfil(p,null);if(!r.ok)return r;r=apunta(p,activar);if(r.ok){creados.set(p.id,reloj()+VUELTA);return{ok:true,id:p.id};}return r;}

 const creaPerfil=(alias,avatar)=>paso(()=>{const a=String(alias??'').replace(/\s+/g,' ').trim();if(!A.aliasBien(a))return no('alias');
  const r=anade(A.perfilNuevo(nuevoId(),a,avatar,reloj()),true);if(r.ok)asienta();return r;});
 // Editar nunca crea un perfil ni cambia el propietario de la partida.
 const edita=(id,alias,avatar,anterior)=>paso(()=>{
  const a=String(alias??'').replace(/\s+/g,' ').trim();
  if(!A.aliasBien(a))return no('alias');
  const l=almacen.leePerfil(id);
  if(almacen.leeLista().datos?.activo!==id||!l.datos||l.datos.alias!==anterior.alias||l.datos.avatar!==anterior.avatar)return no('cambiado');
  if(avatar!==l.datos.avatar&&!C.LIBRES.includes(avatar))return no('no-es-tuyo');
  return almacen.guardaPerfil({...l.datos,alias:a,avatar},l.texto);
 });
 const elige=id=>paso(()=>{const l=listaLibre();if(!l.datos)return no('lista-'+l.estado);if(!l.datos.ids.includes(id))return no('no-existe');if(l.datos.activo===id)return{ok:true};
  l.datos.activo=id;return almacen.guardaLista(l.datos,l.texto);});

 // Todo el premio de un aviso va en un solo guardado: o entra entero o no entra.
 // previo: lo común tal como estaba la primera vez, para reponer lo pisado con el mismo premio
 function aplica(id,e,previo){
  const mal=R.revisaEvento(e);if(mal)return no(mal);
  const c=comun(id),r=premia(id,e,c,previo||{marcas:c.anotado(e.juego)?{...c.marcas}:{},hechos:{...c.hechos}}); // sin récord anotado no hay con qué comparar
  // El récord del juego sube aunque la partida no tenga premio; un nivel solo consta si se ha premiado
  if(e.tipo==='partida'){conRecords(c);sube(c.marcas,e.juego,e.puntos);}else if(r.ok&&!r.repetido)sube(c.hechos,e.juego,e.nivel);
  guardaComun(c); // solo escribe si algo cambia; de paso repone lo que un corte dejara sin anotar
  return r;}
 function premia(id,e,c,antes){
  const l=almacen.leePerfil(id);if(l.estado!=='ok')return no('perfil-'+l.estado);
  const p=A.completa(copia(l.datos)),ya=C.cumplidos(p,null,logros);if(c.ids.has(e.id))return{ok:true,repetido:true}; // en este perfil o en cualquier otro
  const t=reloj(),dia=fecha(t),r=R.premio(e,p,dia,antes);if(r.repetido||r.corta)return{ok:true,...r};
  const xp=Math.min(r.xp,R.AJUSTES.topeXp-p.xp),monedas=Math.min(r.monedas,R.AJUSTES.topeMonedas-p.monedas),suma=(o,k)=>{o[k]=(R.tiene(o,k)?o[k]:0)+1;};
  if(e.tipo==='nivel')p.hechos[e.juego]=e.nivel;
  else{if(p.hoy.dia!==dia)p.hoy={dia,partidas:{}};suma(p.hoy.partidas,e.juego);p.marcas[e.juego]=Math.max(R.tiene(p.marcas,e.juego)?p.marcas[e.juego]:0,e.puntos);}
  suma(p.est.partidas,e.juego);if(r.record)p.est.records++;
  p.xp+=xp;p.monedas+=monedas;p.ids.push(e.id);if(xp||monedas)p.mov.ultimos.push({id:e.id,t,j:e.juego,m:r.motivo,xp,monedas});
  const nuevos=logra(p,e,ya,t);
  const g=almacen.guardaPerfil(A.compacta(p),l.texto);if(!g.ok)return g;
  recientes.set(id+' '+e.id,{id,e:copia(e),antes,hasta:t+VUELTA});
  return{ok:true,xp,monedas,motivo:r.motivo,logros:nuevos,nivel:R.nivelDeXp(p.xp),sube:R.nivelDeXp(p.xp)>R.nivelDeXp(l.datos.xp)};}
 // Logros: se apuntan en el mismo guardado que lo que los consigue. ya: los que se cumplían antes de esto.
 // Uno que ya se cumplía y no constaba (perfil anterior a los logros) queda conseguido, sin premio.
 function logra(p,e,ya,t){const nuevos=[];
  for(const k of ya)if(!R.tiene(p.logros,k))p.logros[k]=t;
  for(const k of C.cumplidos(p,e,logros)){if(R.tiene(p.logros,k))continue;const o=logros[k];p.logros[k]=t;nuevos.push(k);
   const xp=Math.min(o.xp,R.AJUSTES.topeXp-p.xp),monedas=Math.min(o.monedas,R.AJUSTES.topeMonedas-p.monedas);if(!xp&&!monedas)continue;
   p.xp+=xp;p.monedas+=monedas;anota(p,{id:'logro:'+k,t,j:'logros',m:k,xp,monedas});}
  return nuevos;}
 function anota(p,o){if(!p.ids.includes(o.id))p.ids.push(o.id);p.mov.ultimos.push(o);}

 // ---------- Tienda ----------
 // Saldo, propiedad y cobro van en el mismo guardado. Pedir dos veces lo mismo no cobra dos veces.
 function vende(id,k){const q=C.producto(k);if(!q)return no('producto');
  const l=almacen.leePerfil(id);if(l.estado!=='ok')return no('perfil-'+l.estado);
  const p=A.completa(copia(l.datos));if(R.tiene(p.compras,k))return{ok:true,repetido:true};
  if(p.monedas<q.precio)return no('sin-saldo');
  const t=reloj(),ya=C.cumplidos(p,null,logros);p.monedas-=q.precio;p.compras[k]=t;anota(p,{id:'tienda:'+k,t,j:'tienda',m:k,xp:0,monedas:-q.precio});
  const nuevos=logra(p,null,ya,t),g=almacen.guardaPerfil(A.compacta(p),l.texto);if(!g.ok)return g;
  recientes.set(id+' tienda:'+k,{id,compra:k,hasta:t+VUELTA});
  return{ok:true,precio:q.precio,monedas:p.monedas,logros:nuevos};}
 const compra=(id,k)=>paso(()=>vende(id,k));
 // Ponerse algo: un dibujo de los de siempre o algo comprado. k vacío quita el marco o el fondo.
 const pone=(id,tipo,k)=>paso(()=>{const l=almacen.leePerfil(id);if(l.estado!=='ok')return no('perfil-'+l.estado);const p=A.completa(copia(l.datos)),q=C.producto(k);
  if(tipo==='avatar'){if(!C.LIBRES.includes(k)&&!(q&&q.tipo==='avatar'&&R.tiene(p.compras,k)))return no('no-es-tuyo');p.avatar=k;}
  else if(tipo==='marco'||tipo==='fondo'){if(k!==''&&!(q&&q.tipo===tipo&&R.tiene(p.compras,k)))return no('no-es-tuyo');p.puesto[tipo]=k;}
  else return no('tipo');
  return almacen.guardaPerfil(p,l.texto);});

 // id: lo pone la portada (el perfil activo), nunca el juego
 const registra=(id,e)=>paso(()=>aplica(id,e));

 // Si otra pestaña guardó a la vez y pisó algo nuestro, se vuelve a poner. Repetirlo no suma dos veces.
 const revisa=()=>cerrojo(()=>{const t=reloj();let n=0;
  for(const[k,o]of[...recientes]){if(o.hasta<t){recientes.delete(k);continue;}const r=o.compra?vende(o.id,o.compra):aplica(o.id,o.e,o.antes);if(r.ok&&!r.repetido&&!r.corta)n++;}
  for(const[id,hasta]of[...creados]){if(hasta<t){creados.delete(id);continue;}const l=almacen.leeLista(),p=almacen.leePerfil(id);if((l.estado==='ok'&&!l.datos.ids.includes(id)||l.estado==='vacio')&&p.estado==='ok'&&apunta(p.datos,false).ok)n++;}
  avisa();return{ok:true,repuestos:n};});

 function estado(){const l=almacen.leeLista(),ids=l.datos?l.datos.ids:[];
  return{global:almacen.leeGlobal(),lista:l.estado,texto:l.texto,activo:l.datos?l.datos.activo:null,perfiles:ids.map(id=>{const p=almacen.leePerfil(id);return{id,estado:p.estado,datos:p.datos,texto:p.texto};})};}

 // ---------- Copias ----------
 const exporta=()=>{const e=estado(),b=e.perfiles.filter(p=>p.datos);return b.length?{ok:true,texto:A.hazCopia(b.map(p=>p.datos),reloj()),cuantos:b.length,fuera:e.perfiles.length-b.length}:no('nada');};
 // Mira el archivo sin escribir nada. antes: lo que hay ahora con ese mismo id, para poder comparar
 function analiza(texto){const c=A.leeCopia(texto);if(!c.ok)return c;const l=almacen.leeLista();
  return{ok:true,perfiles:c.perfiles.map(p=>{const a=almacen.leePerfil(p.id);return{datos:p,hay:a.estado,actual:a.datos,antes:a.texto,enLista:!!l.datos&&l.datos.ids.includes(p.id),igual:!!a.datos&&JSON.stringify(A.leeCopia(A.hazCopia([a.datos],0)).perfiles[0])===JSON.stringify(p)};})};}
 // modo: 'anadir' (no existe), 'nuevo' (como perfil aparte) o 'reemplazar' (solo tras confirmarlo la persona)
 const importa=(q,modo)=>paso(()=>{
  const c=A.leeCopia(A.hazCopia([q.datos],0));if(!c.ok)return c;const p=c.perfiles[0];
  const s=asienta();if(!s.ok&&!s.error.startsWith('global-'))return s; // lo ya premiado consta antes de cambiar ningún perfil
  const mete=()=>{const r=anade(p,false);if(r.ok)asienta();return r;};
  if(modo==='nuevo'){p.id=nuevoId();return mete();}
  const a=almacen.leePerfil(p.id);if(a.estado==='bloqueado')return no('bloqueado');
  if(modo==='anadir'){if(a.estado!=='vacio')return no('existe');return mete();}
  if(modo!=='reemplazar')return no('modo');if(a.estado==='version')return no('version');
  const l=listaLibre();if(!l.datos)return no('lista-'+l.estado);if(!l.datos.ids.includes(p.id)&&l.datos.ids.length>=A.MAX.perfiles)return no('muchos');
  if(a.texto!==q.antes)return no('cambiado'); // ha cambiado desde que se enseñó: hay que volver a preguntar
  const g=almacen.guardaPerfil(p,a.texto);if(!g.ok)return g;for(const[k,o]of[...recientes])if(o.id===p.id)recientes.delete(k);
  const r=apunta(p,false);if(r.ok)asienta();return r.ok?{ok:true,id:p.id}:r;});
 // Lista de perfiles dañada: solo a petición expresa. Se recuperan los perfiles que sigan guardados.
 const repara=antes=>paso(()=>{const l=almacen.leeLista();if(l.estado!=='ilegible')return no('no-hace-falta');if(l.texto!==antes)return no('cambiado');
  const ids=[...new Set(l.texto.match(/\bp[a-z0-9]{17}\b/g)||[])].filter(i=>!['vacio','bloqueado'].includes(almacen.leePerfil(i).estado)).slice(0,A.MAX.perfiles),r=almacen.guardaLista({v:A.V,activo:ids[0]||null,ids},l.texto);return r.ok?{ok:true,cuantos:ids.length}:r;});

 return{estado,creaPerfil,edita,elige,registra,compra,pone,revisa,exporta,analiza,importa,repara,reparaGlobal,prepara,alCambiar:f=>{oyentes.push(f);}};
}
return{crea,fecha,VUELTA};
});
