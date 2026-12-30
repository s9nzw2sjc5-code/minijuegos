// Progresión · reglas: solo cálculos. No lee ni guarda nada, ni toca la pantalla.
(function(raiz,fab){const m=fab();if(typeof module==='object'&&module.exports)module.exports=m;else(raiz.MetaJuegos=raiz.MetaJuegos||{}).reglas=m;})(typeof self!=='undefined'?self:globalThis,function(){
'use strict';
// Lo que se puede ajustar para equilibrar la progresión está todo aquí
const AJUSTES={
 nivelMax:99,topeXp:10000000,topeMonedas:1000000,
 // De un nivel al siguiente: base + extra por cada nivel ya subido
 curva:{base:50,extra:25},
 premios:{terminar:{xp:10,monedas:2},ganar:{xp:5,monedas:1},record:{xp:20,monedas:5}},
 // Partidas premiadas por juego y día: las primeras enteras, las siguientes a la mitad y después nada
 dia:{enteras:5,mitad:5},
};
// Juegos que dan progreso. Avisan por puente.js.
// tipo 'nivel': se premia cada nivel nuevo. tipo 'partida': se premia al terminar, con un mínimo de juego real.
const JUEGOS={
 tuberias:{nombre:'Tuberías',tipo:'nivel'},
 tetris:{nombre:'Tetris',tipo:'partida',minLineas:5,record:'bsTetris'}, // record: dónde guarda el juego el suyo; solo se lee, y una vez
};
const tiene=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const entero=(v,min,max)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
const juego=k=>typeof k==='string'&&tiene(JUEGOS,k)?JUEGOS[k]:null;

// XP total que hace falta para estar en el nivel n (el 1 empieza en 0)
function xpDeNivel(n){const k=Math.max(1,Math.min(AJUSTES.nivelMax,Math.floor(n)||1))-1;return AJUSTES.curva.base*k+AJUSTES.curva.extra*k*(k-1)/2;}
function nivelDeXp(xp){const x=Number.isFinite(xp)?xp:0;let a=1,b=AJUSTES.nivelMax;while(a<b){const m=Math.ceil((a+b)/2);if(xpDeNivel(m)<=x)a=m;else b=m-1;}return a;}
// Para la barra: cuánto se lleva y cuánto pide el nivel actual
function avance(xp){const nivel=nivelDeXp(xp),d=xpDeNivel(nivel);if(nivel>=AJUSTES.nivelMax)return{nivel,lleva:0,pide:0,parte:1};const pide=xpDeNivel(nivel+1)-d,lleva=Math.max(0,xp-d);return{nivel,lleva,pide,parte:lleva/pide};}

// ¿El aviso tiene sentido? Devuelve null si vale, o el motivo por el que no
function revisaEvento(e){
 if(!e||typeof e!=='object'||Array.isArray(e))return'mal-formado';
 if(typeof e.id!=='string'||!/^[A-Za-z0-9:._-]{4,40}$/.test(e.id))return'id';
 const j=juego(e.juego);if(!j)return'juego';if(e.tipo!==j.tipo)return'tipo';
 if(j.tipo==='nivel')return entero(e.nivel,1,100000)?null:'nivel';
 return entero(e.puntos,0,1e9)&&entero(e.lineas,0,1e6)?null:'puntos';
}
const factor=n=>n<AJUSTES.dia.enteras?1:n<AJUSTES.dia.enteras+AJUSTES.dia.mitad?.5:0;
// Decide el premio mirando el perfil, lo ocurrido y lo común a todos los perfiles: {hechos, marcas}. Si el aviso trae XP o monedas, ni se miran.
// Devuelve {repetido}, {corta} o {xp,monedas,motivo,record}
function premio(e,p,dia,comun){
 const j=JUEGOS[e.juego],P=AJUSTES.premios;
 if(j.tipo==='nivel'){if(tiene(comun.hechos,e.juego)&&e.nivel<=comun.hechos[e.juego])return{repetido:true}; // ya premiado, a este perfil o a otro
 
  return{xp:P.terminar.xp+P.ganar.xp,monedas:P.terminar.monedas+P.ganar.monedas,motivo:'nivel',record:false};}
 if(e.lineas<j.minLineas)return{corta:true};
 // Solo es récord si supera el que ya tenía el juego, sea de quien sea. El primero (antes 0) y los empates no cuentan
 const f=factor(p.hoy.dia===dia&&tiene(p.hoy.partidas,e.juego)?p.hoy.partidas[e.juego]:0),antes=tiene(comun.marcas,e.juego)?comun.marcas[e.juego]:0,record=antes>0&&e.puntos>antes;
 return{xp:Math.floor((P.terminar.xp+(record?P.record.xp:0))*f),monedas:Math.floor((P.terminar.monedas+(record?P.record.monedas:0))*f),motivo:record?'record':'partida',record};
}
return{AJUSTES,JUEGOS,juego,entero,tiene,xpDeNivel,nivelDeXp,avance,revisaEvento,factor,premio};
});
