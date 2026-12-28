// Ayudas para jugar de verdad a Tuberías y Tetris en las pruebas
'use strict';
const as=require('node:assert/strict'),{espera}=require('./chrome.cjs'),A=require('../meta/almacen.js'),PERF="JSON.parse(localStorage.getItem('"+A.LISTA+"')||'null')";
const W=j=>"document.getElementById('f-"+j+"').contentWindow",ev=(p,j,c)=>p.js("return "+W(j)+".eval("+JSON.stringify(c)+")");
const limpia=async(p,seed={})=>{await p.js("localStorage.clear();for(const[k,v]of Object.entries("+JSON.stringify(seed)+"))localStorage.setItem(k,v);return 1");await p.recarga();};
async function abre(p,j){await p.toca('.card[data-g='+j+']');await p.hasta(W(j)+".dbg&&"+W(j)+".document.readyState==='complete'");await espera(150);}
const vuelve=async p=>{await p.toca('#back');await p.hasta("!document.body.classList.contains('playing')");};
async function crea(p,alias){await p.toca('#verPerfil');await p.toca('#pf-otro');await p.escribe(alias);await p.toca('#pf-form button','Crear');await p.hasta("document.querySelector('#pf-activo h2').textContent==="+JSON.stringify(alias));await p.toca('#pf-volver');await p.hasta("document.getElementById('menu').offsetParent");return p.js(PERF+'.activo');}
async function elige(p,alias){await p.toca('#verPerfil');await p.toca('.pf-lista button',alias);await p.hasta("document.querySelector('#pf-activo h2').textContent==="+JSON.stringify(alias));await p.toca('#pf-volver');await p.hasta("document.getElementById('menu').offsetParent");}
const doc=(p,id)=>p.js("return JSON.parse(localStorage.getItem('"+A.PERFIL+id+"'))");
// Lo ganado con los juegos, sin contar lo que dan los logros (eso se comprueba en fase3.test.cjs)
const jugado=d=>d.mov.ultimos.filter(o=>o.j==='logros').reduce((s,o)=>[s[0]-o.xp,s[1]-o.monedas],[d.xp,d.monedas]);
async function saldo(p,id,xp,monedas,q){for(let i=0;i<30;i++){const d=jugado(await doc(p,id));if(d[0]===xp&&d[1]===monedas)break;await espera(50);}await espera(120);const d=await doc(p,id);as.equal(A.falloPerfil(d),null);as.deepEqual(jugado(d),[xp,monedas],q);return d;}
// Resuelve el jardín girando cada pieza con toques de ratón de verdad
const ventana=async p=>{for(let i=0;i<60;i++){if(await ev(p,'tuberias',"document.getElementById('win').classList.contains('show')"))return;await espera(50);}throw new Error('No sale el premio del juego');};
async function riega(p){await p.manda('Page.bringToFront');for(let n=0;n<400;n++){const t=await ev(p,'tuberias',"(()=>{const s=dbg.s;if(s.ganado)return null;const i=s.cur.findIndex((m,i)=>dbg.vueltas(m,s.sol[i])>0&&!s.fijas.includes(i)),r=document.getElementById('cv').getBoundingClientRect(),f=frameElement.getBoundingClientRect();return{x:f.left+r.left+s.ox+(i%s.C+.5)*s.cell,y:f.top+r.top+s.oy+(Math.floor(i/s.C)+.5)*s.cell}})()");if(!t)return;for(const type of['mousePressed','mouseReleased'])await p.manda('Input.dispatchMouseEvent',{type,x:t.x,y:t.y,button:'left',clickCount:1});}throw new Error('No se riega');}
// Líneas de verdad: se dejan filas a falta de un hueco y se suelta la pieza larga en él
const filas=async(p,n)=>{await ev(p,'tetris',"B=Array.from({length:H},(_,y)=>y>=H-"+n+"?Array(W).fill('#5AA2FF').map((c,x)=>x===9?0:c):Array(W).fill(0));cur={n:'I',m:[[1],[1],[1],[1]],x:9,y:0};ACT.drop();1");await espera(260);};
const cae=async p=>{await ev(p,'tetris',"for(let i=0;i<40&&!over;i++)dispatchEvent(new KeyboardEvent('keydown',{key:' '}));1");as.equal(await ev(p,'tetris','over'),true);};
async function partida(p,{lineas=0,puntos=0}={}){await ev(p,'tetris',"document.getElementById('start').onclick();1");if(lineas)await ev(p,'tetris',"dbg.setLines("+lineas+");1");if(puntos)await ev(p,'tetris','score+='+puntos+';1');await cae(p);await espera(60);}
module.exports={W,ev,limpia,abre,vuelve,crea,elige,doc,jugado,saldo,ventana,riega,filas,cae,partida};
