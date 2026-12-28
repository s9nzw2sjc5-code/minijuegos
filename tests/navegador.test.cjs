// La portada y el Perfil en un Chrome de verdad: node --test tests/navegador.test.cjs
// Con CAPTURAS=/una/carpeta guarda también las pantallas.
'use strict';
const test=require('node:test'),as=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const{servidor,chrome,espera}=require('./chrome.cjs'),A=require('../meta/almacen.js');
const JUEGOS=['aldea','granjita','bloques','colores','lineas','caminos','hilos','tuberias','atasco','2048','tetris'],PRE=A.PRE;
const TODO="Object.fromEntries(Object.keys(localStorage).sort().map(k=>[k,localStorage.getItem(k)]))";
const PERF="JSON.parse(localStorage.getItem('"+A.LISTA+"')||'null')",ACT="JSON.parse(localStorage.getItem('"+A.PERFIL+"'+"+PERF+".activo))";
const MOTOR="window.__m=window.__m||MetaJuegos.motor.crea({almacen:MetaJuegos.almacen.crea(()=>localStorage)});";
const foto=(p,n)=>process.env.CAPTURAS?p.foto(path.join(process.env.CAPTURAS,n+'.png')):null;
const viejas=o=>Object.fromEntries(Object.entries(o).filter(([k])=>!k.startsWith(PRE)));
async function crea(p,alias,av){await p.toca('#pf-otro');await p.escribe(alias);if(av)await p.js("document.querySelector('#pf-form input[value="+av+"]').click()");await p.toca('#pf-form button','Crear');await p.hasta("document.querySelector('#pf-activo h2').textContent==="+JSON.stringify(alias));}
let sv,nav;test.before(async()=>{sv=await servidor();nav=await chrome();});test.after(async()=>{await nav.cierra();await sv.para().catch(()=>{});});
const vacia=async p=>{await p.js('localStorage.clear();return 1');await p.recarga();}; // solo en este navegador de pruebas

test('perfiles, recarga, copia y datos antiguos intactos',async()=>{const p=await nav.pagina(sv.url);
 // Partidas de verdad: se abre cada juego y se deja que guarde lo suyo
 for(const j of JUEGOS){await p.js("open('"+j+"')");await espera(350);await p.js("close();history.replaceState(null,'');return 1");}
 await p.js("for(const[k,v]of Object.entries({bsTetris:'1234',bsBloques:'77','bloques-best':'4321',tubosNivel:'9',bsGranjita:'6',bsAldea:'23',granjitaSave:localStorage.granjitaSave||'{\"prueba\":1}',granjitaValle:'{\"prueba\":2}',aldeaCap:localStorage.aldeaCap||'{\"prueba\":3}',aldeaLib:'{\"prueba\":4}','otra-app':'no tocar'}))localStorage.setItem(k,v);return 1");
 await p.recarga();const antes=await p.js(TODO);as.ok(Object.keys(antes).length>=11);as.ok(!Object.keys(antes).some(k=>k.startsWith(PRE)),'sin crear perfil no se guarda nada');
 p.escrituras.length=0;await foto(p,'1-portada');as.equal(await p.js("document.querySelectorAll('.card').length"),11);
 await p.toca('#verPerfil');await foto(p,'2-sin-perfil');await crea(p,'Lola','zorro');await foto(p,'3-perfil');as.equal(await p.js(ACT+'.alias'),'Lola');
 await crea(p,'Un nombre muy largo');const dos=await p.js(ACT+'.id');await p.js(MOTOR+"for(let i=1;i<=12;i++)await __m.registra("+PERF+".activo,{id:'tub:'+i,juego:'tuberias',tipo:'nivel',nivel:i});return 1");await p.recarga();
 as.equal(await p.js("!document.getElementById('perfil').hidden"),true,'al recargar sigue en Perfil');await p.hasta("document.querySelector('#pf-activo .pf-linea').textContent.startsWith('Nivel 3')");as.match(await p.js("document.querySelector('.pf-mon').textContent"),/^36 monedas$/);await foto(p,'4-con-progreso');
 const doc=await p.js("localStorage.getItem('"+A.PERFIL+dos+"')");await p.toca('.pf-lista button','Lola');await p.hasta("document.querySelector('#pf-activo h2').textContent==='Lola'");as.equal(await p.js("localStorage.getItem('"+A.PERFIL+dos+"')"),doc,'cambiar no toca el otro perfil');
 // Copia: guardar, seguir jugando, abrir y reemplazar con dos toques
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'mj-copia-'));await nav.manda('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:dir});await p.toca('#pf-guardar');let f;for(let i=0;i<60&&!f;i++){await espera(100);f=fs.readdirSync(dir).find(x=>x.endsWith('.json'));}as.ok(f,'se descarga la copia');await espera(200);
 const ruta=path.join(dir,f),copia=JSON.parse(fs.readFileSync(ruta,'utf8'));as.equal(copia.perfiles.length,2);as.ok(!/bsTetris|granjita|aldea/.test(JSON.stringify(copia)));
 await p.js(MOTOR+"return (await __m.registra('"+dos+"',{id:'tub:13',juego:'tuberias',tipo:'nivel',nivel:13})).ok");const nuevo=await p.js("localStorage.getItem('"+A.PERFIL+dos+"')");
 await p.archivo('#pf-archivo',ruta);await p.hasta("document.querySelectorAll('.pf-copia').length===2");as.equal(await p.js("localStorage.getItem('"+A.PERFIL+dos+"')"),nuevo,'abrir la copia no cambia nada');
 await p.toca('.pf-copia button','Reemplazar');await foto(p,'5-confirmar');as.equal(await p.js("localStorage.getItem('"+A.PERFIL+dos+"')"),nuevo,'un toque no basta');await p.toca('.pf-copia button','No');as.equal(await p.js("localStorage.getItem('"+A.PERFIL+dos+"')"),nuevo);
 await p.toca('.pf-copia button','Reemplazar');await p.toca('.pf-copia button','Sí, reemplazar');await p.hasta("localStorage.getItem('"+A.PERFIL+dos+"')==="+JSON.stringify(doc));
 fs.writeFileSync(path.join(dir,'mala.json'),JSON.stringify({...copia,perfiles:[{...copia.perfiles[0],monedas:999}]}));const t=await p.js(TODO);await p.archivo('#pf-archivo',path.join(dir,'mala.json'));await p.hasta("document.getElementById('pf-aviso').textContent.includes('dañada')");as.deepEqual(await p.js(TODO),t);
 await p.js('history.back()');await p.hasta("document.getElementById('perfil').hidden&&document.getElementById('menu').offsetParent");
 as.deepEqual(viejas(await p.js(TODO)),antes,'todas las claves de los juegos, letra por letra');const metas=p.escrituras.filter(e=>/index\.html$|\/$/.test(e.d));as.ok(metas.length>5);as.ok(metas.every(e=>e.f==='setItem'&&(e.k===A.LISTA||e.k===A.GLOBAL||e.k.startsWith(A.PERFIL))),JSON.stringify(metas.filter(e=>!e.k||!e.k.startsWith(PRE))));
 as.deepEqual(p.errores,[]);fs.rmSync(dir,{recursive:true,force:true});await p.cierra();});

test('volver atrás y los juegos siguen igual, sin dar progreso',async()=>{const p=await nav.pagina(sv.url);await vacia(p);await p.toca('#verPerfil');await crea(p,'Lola');await p.toca('#pf-volver');await p.hasta("document.getElementById('menu').offsetParent");
 const doc=await p.js("localStorage.getItem('"+A.PERFIL+"'+"+PERF+".activo)");for(const j of JUEGOS){await p.toca('.card[data-g="'+j+'"]');await p.hasta("document.querySelector('#f-"+j+"').classList.contains('on')&&document.querySelector('#f-"+j+"').contentDocument.readyState==='complete'&&document.querySelector('#f-"+j+"').contentDocument.body.childElementCount>0");as.equal(await p.js("!document.getElementById('verPerfil').offsetParent"),true);await p.toca('#back');await p.hasta("!document.body.classList.contains('playing')");}
 as.equal(await p.js("localStorage.getItem('"+A.PERFIL+"'+"+PERF+".activo)"),doc,'jugar todavía no cambia el perfil');as.ok(p.escrituras.filter(e=>!/\/$|index\.html$/.test(e.d)).every(e=>!String(e.k).startsWith(PRE)));as.deepEqual(p.errores,[]);await p.cierra();});

for(const con of[true,false])test('dos pestañas a la vez, '+(con?'con':'sin')+' cerrojo del navegador',async()=>{const op=con?{}:{antes:";Object.defineProperty(Navigator.prototype,'locks',{get:()=>undefined});"},a=await nav.pagina(sv.url,op);await vacia(a);const b=await nav.pagina(sv.url,op);
 as.equal(await a.js('!!navigator.locks'),con);await b.toca('#verPerfil');await a.toca('#verPerfil');await crea(a,'Lola');await b.hasta("document.querySelector('#pf-activo h2').textContent==='Lola'",'la otra pestaña se entera');
 const id=await a.js(PERF+'.activo'),r=(q,n)=>q.js(MOTOR+"addEventListener('storage',()=>__m.revisa());let ok=0;for(let i=0;i<60;i++){const r=await __m.registra('"+id+"',{id:'"+n+":'+i+':aa',juego:'tetris',tipo:'partida',puntos:100,lineas:9});if(r.ok)ok++;if(i%5===0)await new Promise(f=>setTimeout(f,3));}return ok");
 const[x,y]=await Promise.all([r(a,'aaa'),r(b,'bbb')]);as.deepEqual([x,y],[60,60]);await espera(600);await a.js(MOTOR+'await __m.revisa();return 1');await espera(200);await b.js(MOTOR+'await __m.revisa();return 1');await espera(300);
 for(const q of[a,b]){const p=await q.js(ACT);as.equal(A.falloPerfil(p),null);as.equal(p.est.partidas.tetris,120,'ni una perdida ni una repetida');as.deepEqual([p.xp,p.monedas],[75,15]);}as.deepEqual([...a.errores,...b.errores],[]);await a.cierra();await b.cierra();});

test('memoria llena: avisa y se puede seguir jugando',async()=>{const p=await nav.pagina(sv.url);await vacia(p);await p.toca('#verPerfil');await crea(p,'Lola');
 await p.js("let n=1<<20,s='';while(n){try{localStorage.setItem('relleno',s+'x'.repeat(n));s+='x'.repeat(n);}catch(_){n>>=1;}}return 1");const antes=await p.js(TODO);await p.toca('#pf-otro');await p.escribe('Ana');await p.toca('#pf-form button','Crear');await p.hasta("document.getElementById('pf-aviso').textContent.includes('No queda sitio')");await foto(p,'6-sin-sitio');
 as.deepEqual(await p.js(TODO),antes);await p.toca('#pf-volver');await p.toca('.card[data-g=tetris]');await p.hasta("document.getElementById('f-tetris').contentDocument.body.childElementCount>0");as.deepEqual(p.errores,[]);await vacia(p);await p.cierra();});

test('memoria bloqueada: la portada funciona y lo explica',async()=>{const p=await nav.pagina(sv.url,{antes:";Object.defineProperty(window,'localStorage',{get(){throw new DOMException('no','SecurityError')}});"});await p.toca('#verPerfil');await p.hasta("document.querySelector('#pf-activo h2').textContent==='Aquí no se puede guardar'");await foto(p,'7-bloqueada');await p.toca('#pf-volver');
 for(const j of['tuberias','tetris']){await p.toca('.card[data-g='+j+']');await p.hasta("document.getElementById('f-"+j+"').contentDocument.readyState==='complete'");await p.toca('#back');await p.hasta("!document.body.classList.contains('playing')");}as.deepEqual(p.errores,[]);await p.cierra();});

test('datos dañados: ni se pisan ni estropean la portada',async()=>{const p=await nav.pagina(sv.url);await vacia(p);await p.toca('#verPerfil');await crea(p,'Lola');await crea(p,'Ana');const id=await p.js(PERF+'.activo');await p.js("localStorage.setItem('"+A.PERFIL+id+"','{\"v\":1,roto');return 1");await p.recarga();await p.hasta("document.querySelector('#pf-activo h2').textContent==='Este perfil está dañado'");await foto(p,'8-danado');
 await p.toca('.pf-lista button','Lola');await p.hasta("document.querySelector('#pf-activo h2').textContent==='Lola'");as.equal(await p.js("localStorage.getItem('"+A.PERFIL+id+"')"),'{"v":1,roto');
 const rota=(await p.js("localStorage.getItem('"+A.LISTA+"')")).slice(0,-3);await p.js("localStorage.setItem('"+A.LISTA+"',"+JSON.stringify(rota)+");return 1");await p.recarga();as.equal(await p.js("localStorage.getItem('"+A.LISTA+"')"),rota);await p.toca('#pf-activo button','Recuperar');await p.hasta("document.querySelector('#pf-activo h2').textContent==='Lola'");as.equal(await p.js("document.querySelectorAll('.pf-lista button').length"),2);as.deepEqual(p.errores,[]);await p.cierra();});

test('cerrar Chrome de golpe en plena ráfaga: lo guardado sigue sano',async()=>{const c=fs.mkdtempSync(path.join(os.tmpdir(),'mj-golpe-'));let n=await chrome(c),p=await n.pagina(sv.url);await p.toca('#verPerfil');await crea(p,'Lola');await espera(6000);let xp=0;
 for(let v=1;v<=2;v++){p.js(MOTOR+"for(let i=1;i<4000;i++)await __m.registra("+PERF+".activo,{id:'g"+v+":'+i,juego:'tuberias',tipo:'nivel',nivel:"+v+"*10000+i});return 1").catch(()=>{});await espera(v*3000);await n.mata();n=await chrome(c);p=await n.pagina(sv.url);const d=await p.js(ACT);as.equal(A.falloPerfil(d),null);as.equal(d.alias,'Lola');as.ok(d.xp>=xp);xp=d.xp;}as.ok(xp>0,'algo de la ráfaga llegó al disco');await n.cierra();});

test('sin internet: portada, Perfil y los once juegos',async()=>{const s=await servidor(),p=await nav.pagina(s.url);await p.js("const r=await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;return 1");await p.hasta('!!navigator.serviceWorker.controller');await p.toca('#verPerfil');await crea(p,'Lola');await p.toca('#pf-volver');await s.para();
 await p.recarga();as.equal(await p.js("fetch('no-existe.txt').then(()=>false,()=>true)"),true,'de verdad no hay servidor');await p.toca('#verPerfil');await p.hasta("document.querySelector('#pf-activo h2').textContent==='Lola'");await crea(p,'Ana');await p.recarga();await p.hasta("document.querySelector('#pf-activo h2').textContent==='Ana'");await p.toca('#pf-volver');
 for(const j of JUEGOS){await p.toca('.card[data-g="'+j+'"]');await p.hasta("const d=document.getElementById('f-"+j+"').contentDocument;return !!d&&d.readyState==='complete'&&d.body.childElementCount>0&&!d.getElementById('main-frame-error')");await p.toca('#back');await p.hasta("!document.body.classList.contains('playing')");}as.deepEqual(p.errores,[]);await p.cierra();});

test('si falta un archivo de meta, la portada sigue y no aparece el botón',async()=>{const p=await nav.pagina(null);await p.manda('Network.enable');await p.manda('Network.setBlockedURLs',{urls:['*meta/motor.js']});await p.ve(sv.url);as.equal(await p.js("document.getElementById('verPerfil').hidden"),true);await p.toca('.card[data-g=tetris]');await p.hasta("document.body.classList.contains('playing')");as.deepEqual(p.errores,[]);await p.cierra();});
