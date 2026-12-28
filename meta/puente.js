// Progresión · puente: lo único de meta/ que carga un juego. Tiene dos lados:
//  · en el juego, avisa() cuenta a la portada qué ha pasado. Nunca lanza errores ni espera respuesta.
//  · en la portada, escucha() comprueba quién avisa y qué dice, y se lo pasa al motor.
// Aquí no hay premios ni se toca la memoria: eso es cosa del motor, las reglas y el almacén.
(function(raiz,fab){const nodo=typeof module==='object'&&module.exports;if(nodo)module.exports=fab(()=>require('./reglas.js'));else{const M=raiz.MetaJuegos=raiz.MetaJuegos||{};M.puente=fab(()=>M.reglas);}})(typeof self!=='undefined'?self:globalThis,function(reglas){
'use strict';
const APP='minijuegos',V=1,REF=/^[a-z0-9]{10,24}$/;
// Los únicos campos de cada aviso. Con uno de más (por ejemplo, xp o monedas) se rechaza entero.
const CAMPOS={nivel:['nivel'],partida:['ref','puntos','lineas']};

// ---------- En el juego ----------
function avisa(tipo,datos){try{if(typeof window==='undefined'||window.parent===window)return false;window.parent.postMessage({app:APP,v:V,tipo,...datos},window.location.origin);return true;}catch(_){return false;}}
// Nombre de una partida, para no contarla dos veces. De una partida guardada sin nombre sale siempre el mismo.
function partida(guardada){
 if(typeof guardada==='string'){let a=0xdeadbeef,b=0x41c6ce57;for(let i=0;i<guardada.length;i++){const c=guardada.charCodeAt(i);a=Math.imul(a^c,2654435761);b=Math.imul(b^c,1597334677);}return'g'+[a,b].map(x=>(x>>>0).toString(36).padStart(7,'0')).join('');}
 let s=Date.now().toString(36);while(s.length<18)s+=Math.floor(Math.random()*36).toString(36);return s;}

// ---------- En la portada ----------
// El juego lo dice el marco del que llega el aviso, no el propio aviso. Devuelve {evento} o {error}.
function traduce(m,juego){
 const R=reglas(),j=R.juego(juego);if(!j)return{error:'juego'};
 if(!m||typeof m!=='object'||Array.isArray(m)||m.app!==APP||m.v!==V)return{error:'mal-formado'};
 if(m.tipo!==j.tipo)return{error:'tipo'};
 const c=CAMPOS[j.tipo];if(Object.keys(m).length!==c.length+3||!c.every(k=>R.tiene(m,k)))return{error:'campos'};
 if(j.tipo==='partida'&&!(typeof m.ref==='string'&&REF.test(m.ref)))return{error:'ref'};
 const evento=j.tipo==='nivel'?{id:juego+':'+m.nivel,juego,tipo:'nivel',nivel:m.nivel}:{id:juego+':'+m.ref,juego,tipo:'partida',puntos:m.puntos,lineas:m.lineas};
 const error=R.revisaEvento(evento);return error?{error}:{evento};}

// marco(juego): la ventana de ese juego, o null. cuenta(resultado, juego): para enseñarlo.
function escucha({ventana,marco,motor,cuenta=()=>{}}){
 ventana.addEventListener('message',async e=>{try{
  if(e.origin!==ventana.location.origin||!e.source)return;
  const juego=Object.keys(reglas().JUEGOS).find(j=>marco(j)===e.source);if(!juego)return;
  const t=traduce(e.data,juego);if(t.error)return;
  const id=motor.estado().activo;if(!id)return; // sin perfil se juega igual, sin premio
  cuenta(await motor.registra(id,t.evento),juego);
 }catch(_){}});}
return{avisa,partida,traduce,escucha};
});
