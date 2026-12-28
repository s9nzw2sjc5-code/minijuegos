// Progresión · catálogo: los logros y lo que se vende. Solo datos y cálculos; no guarda nada ni toca la pantalla.
// Los nombres internos (primera, buho…) no se cambian nunca: es lo que queda guardado en cada perfil.
(function(raiz,fab){const nodo=typeof module==='object'&&module.exports,M=nodo?null:(raiz.MetaJuegos=raiz.MetaJuegos||{}),m=fab(nodo?require('./reglas.js'):M.reglas);if(nodo)module.exports=m;else M.catalogo=m;})(typeof self!=='undefined'?self:globalThis,function(R){
'use strict';
const suma=o=>Object.values(o).reduce((s,n)=>s+n,0),de=(o,k)=>R.tiene(o,k)?o[k]:0;
const partidas=p=>suma(p.est.partidas),juego=k=>p=>de(p.est.partidas,k),compras=p=>Object.keys(p.compras||{}).length;
// Solo valen las líneas de la partida que acaba de terminar: no se guardan, así que no llevan cuenta en pantalla
const lineas=(p,e)=>e&&e.juego==='tetris'?e.lineas:0;

// cuanto(perfil, aviso) tiene que llegar a meta. Cada logro se consigue una vez por perfil.
const LOGROS={
 primera:{grupo:'Explorador',nombre:'Primeros pasos',texto:'Termina una partida de Tetris o supera un nivel de Tuberías.',meta:1,cuanto:partidas,xp:10,monedas:3},
 variado:{grupo:'Explorador',nombre:'De todo un poco',texto:'Gana experiencia en dos juegos distintos.',meta:2,cuanto:p=>Object.keys(p.est.partidas).length,xp:15,monedas:5},
 diezlineas:{grupo:'Habilidoso',nombre:'Diez de una vez',texto:'Haz 10 líneas en una partida de Tetris.',meta:10,cuanto:lineas,suelto:true,xp:15,monedas:5},
 treintalineas:{grupo:'Habilidoso',nombre:'Manos ágiles',texto:'Haz 30 líneas en una partida de Tetris.',meta:30,cuanto:lineas,suelto:true,xp:30,monedas:10},
 record:{grupo:'Habilidoso',nombre:'Nuevo récord',texto:'Supera el récord de Tetris.',meta:1,cuanto:p=>p.est.records,xp:10,monedas:3},
 cincorecords:{grupo:'Habilidoso',nombre:'Cada vez mejor',texto:'Supera el récord de Tetris cinco veces.',meta:5,cuanto:p=>p.est.records,xp:30,monedas:10},
 diez:{grupo:'Constante',nombre:'Diez ratos buenos',texto:'Suma 10 partidas o niveles, a tu ritmo.',meta:10,cuanto:partidas,xp:15,monedas:5},
 cincuenta:{grupo:'Constante',nombre:'Como en casa',texto:'Suma 50 partidas o niveles, a tu ritmo.',meta:50,cuanto:partidas,xp:40,monedas:15},
 compra:{grupo:'Coleccionista',nombre:'Un capricho',texto:'Consigue tu primera cosa de la tienda.',meta:1,cuanto:compras,xp:10,monedas:0},
 cincocompras:{grupo:'Coleccionista',nombre:'Colección en marcha',texto:'Reúne 5 cosas de la tienda.',meta:5,cuanto:compras,xp:25,monedas:0},
 jardinero:{grupo:'Maestro',nombre:'Manos de jardín',texto:'Supera 10 niveles nuevos de Tuberías.',meta:10,cuanto:juego('tuberias'),xp:20,monedas:8},
 fontanero:{grupo:'Maestro',nombre:'El agua obedece',texto:'Supera 30 niveles nuevos de Tuberías.',meta:30,cuanto:juego('tuberias'),xp:40,monedas:15},
 encaja:{grupo:'Maestro',nombre:'Todo encaja',texto:'Termina 25 partidas de Tetris de 5 líneas o más.',meta:25,cuanto:juego('tetris'),xp:30,monedas:10},
};
// Todo es adorno del Perfil: nada cambia un juego. tipo: avatar, marco o fondo.
const TIENDA={
 buho:{tipo:'avatar',nombre:'Búho',precio:25},
 panda:{tipo:'avatar',nombre:'Panda',precio:25},
 pinguino:{tipo:'avatar',nombre:'Pingüino',precio:30},
 erizo:{tipo:'avatar',nombre:'Erizo',precio:30},
 koala:{tipo:'avatar',nombre:'Koala',precio:40},
 tortuga:{tipo:'avatar',nombre:'Tortuga',precio:40},
 madera:{tipo:'marco',nombre:'Madera',precio:15},
 hojas:{tipo:'marco',nombre:'Hojas',precio:20},
 flores:{tipo:'marco',nombre:'Flores',precio:30},
 prado:{tipo:'fondo',nombre:'Prado',precio:20},
 playa:{tipo:'fondo',nombre:'Playa',precio:20},
 otono:{tipo:'fondo',nombre:'Otoño',precio:30},
 noche:{tipo:'fondo',nombre:'Noche',precio:40},
};
// Dibujos que tiene todo el mundo desde el principio
const LIBRES=['gato','zorro','oso','conejo','rana','pollito'];
const producto=k=>typeof k==='string'&&R.tiene(TIENDA,k)?TIENDA[k]:null;
const cumplidos=(p,e,logros=LOGROS)=>Object.keys(logros).filter(k=>logros[k].cuanto(p,e)>=logros[k].meta);
return{LOGROS,TIENDA,LIBRES,producto,cumplidos};
});
