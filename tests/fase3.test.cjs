// Fase 3: logros y tienda. node --test tests/fase3.test.cjs   (CAPTURAS=/carpeta guarda capturas)
'use strict';
const test=require('node:test'),as=require('node:assert/strict'),path=require('node:path');
const{servidor,chrome,espera}=require('./chrome.cjs'),A=require('../meta/almacen.js'),M=require('../meta/motor.js'),C=require('../meta/catalogo.js'),R=require('../meta/reglas.js'),D=require('../meta/dibujos.js');
const{limpia,abre,vuelve,crea,elige,doc,riega,partida}=require('./juegos.cjs');

// ---------- El motor, sin navegador ----------
function memoria(ini={}){const d=new Map(Object.entries(ini)),m={d,falla:null,getItem:k=>d.has(k)?d.get(k):null,setItem:(k,v)=>{if(m.falla&&m.falla(k))throw Object.assign(new Error('no'),{name:'QuotaExceededError'});d.set(k,String(v));}};return m;}
const cola=()=>{let c=Promise.resolve();return f=>{const r=c.then(f);c=r.catch(()=>{});return r;};};
const monta=(m=memoria(),h={t:new Date(2026,11,28,12).getTime()},cerrojo=cola())=>({m,h,motor:M.crea({almacen:A.crea(()=>m),reloj:()=>h.t,cerrojo})});
let n=0;const T=(puntos=100,lineas=6,id='tetris:n'+(++n))=>({id,juego:'tetris',tipo:'partida',puntos,lineas}),N=(nivel,id='tuberias:'+nivel)=>({id,juego:'tuberias',tipo:'nivel',nivel});
const dos=async m=>{const x=monta(m);x.a=(await x.motor.creaPerfil('Lola','gato')).id;x.b=(await x.motor.creaPerfil('Ana','oso')).id;x.de=id=>JSON.parse(x.m.d.get(A.PERFIL+id));return x;};
// Un perfil con monedas para gastar, ganadas con niveles
const rico=async(x,id,desde=1,cuantos=20)=>{for(let i=desde;i<desde+cuantos;i++)await x.motor.registra(id,N(i));return x.de(id);};
const sano=p=>{as.equal(A.falloPerfil(p),null);return p;};

test('catálogo: nombres internos válidos, precios y premios con sentido, y todo con dibujo',()=>{
 for(const[k,o]of Object.entries(C.LOGROS)){as.match(k,/^[a-z0-9]{2,20}$/);as.ok(o.nombre&&o.texto&&o.grupo&&o.meta>0&&R.entero(o.xp,0,100)&&R.entero(o.monedas,0,20),k);}
 const dib={avatar:D.AVATAR,marco:D.MARCO,fondo:D.FONDO};for(const[k,q]of Object.entries(C.TIENDA)){as.match(k,/^[a-z]{2,12}$/);as.ok(dib[q.tipo][k],k);as.ok(R.entero(q.precio,1,100),k);}
 for(const k of C.LIBRES)as.ok(D.AVATAR[k]&&!C.TIENDA[k]);as.equal(Object.values(C.TIENDA).some(q=>!['avatar','marco','fondo'].includes(q.tipo)),false);});

test('logros: se consiguen al cumplirlos, con su premio y una sola vez',async()=>{const x=await dos();
 let r=await x.motor.registra(x.a,N(1));as.deepEqual(r.logros,['primera']);as.deepEqual([r.xp,r.monedas],[15,3]);let p=sano(x.de(x.a));as.deepEqual([p.xp,p.monedas],[25,6]);
 r=await x.motor.registra(x.a,T(100,10));as.deepEqual(r.logros.sort(),['diezlineas','variado']);p=sano(x.de(x.a));as.deepEqual([p.xp,p.monedas],[65,18]);
 as.deepEqual((await x.motor.registra(x.a,T(100,12))).logros,[]);as.deepEqual((await x.motor.registra(x.a,T(200,6))).logros,['record']);
 for(let i=0;i<60;i++){x.h.t+=36e5*3;await x.motor.registra(x.a,T(10,31));}p=sano(x.de(x.a));for(const k of['diez','cincuenta','encaja','treintalineas'])as.ok(p.logros[k],k);
 const de=p.mov.ultimos.filter(o=>o.j==='logros').map(o=>o.m);as.equal(new Set(de).size,de.length);as.equal(p.monedas,p.mov.base.monedas+p.mov.ultimos.reduce((s,o)=>s+o.monedas,0));});

test('logros: repetir el aviso, recargar o pedirlo a la vez no los vuelve a dar',async()=>{const x=await dos(),e=T(100,10);await Promise.all(Array.from({length:20},()=>x.motor.registra(x.a,e)));const antes=x.m.d.get(A.PERFIL+x.a);
 const y=monta(x.m,x.h);as.ok((await y.motor.registra(x.a,e)).repetido);await y.motor.revisa();await y.motor.prepara();as.equal(x.m.d.get(A.PERFIL+x.a),antes);as.equal(x.de(x.a).mov.ultimos.filter(o=>o.m==='diezlineas').length,1);});

test('logros: una partida corta, un nivel repetido o un aviso falso no dan ninguno',async()=>{const x=await dos();await x.motor.registra(x.a,T(100,4));as.deepEqual(x.de(x.a).logros,{});await x.motor.registra(x.b,N(3));await x.motor.registra(x.a,N(3));await x.motor.registra(x.a,{...T(),id:'x',logros:['cincuenta']});as.deepEqual(x.de(x.a).logros,{});});

test('logros y compras: cada perfil, los suyos',async()=>{const x=await dos();await rico(x,x.a);const b=x.m.d.get(A.PERFIL+x.b);as.ok((await x.motor.compra(x.a,'buho')).ok);await x.motor.pone(x.a,'avatar','buho');as.equal(x.m.d.get(A.PERFIL+x.b),b);
 as.equal((await x.motor.pone(x.b,'avatar','buho')).error,'no-es-tuyo');as.equal((await x.motor.compra(x.b,'buho')).error,'sin-saldo');await x.motor.registra(x.b,N(50));as.ok(x.de(x.b).logros.primera);as.equal(x.de(x.b).logros.jardinero,undefined);});

test('sin premios retroactivos: un perfil de las Fases 1 y 2 sigue valiendo y lo ya cumplido no se paga',async()=>{const x=await dos();for(let i=1;i<=12;i++)await x.motor.registra(x.a,N(i));
 const v=x.de(x.a),q=v.mov.ultimos.filter(o=>o.j==='logros');v.ids=v.ids.filter(i=>!i.startsWith('logro:'));v.mov.ultimos=v.mov.ultimos.filter(o=>o.j!=='logros');for(const o of q){v.xp-=o.xp;v.monedas-=o.monedas;}for(const k of['logros','compras','puesto'])delete v[k];sano(v);as.deepEqual([v.xp,v.monedas],[180,36]);
 x.m.d.set(A.PERFIL+x.a,JSON.stringify(v));const y=monta(x.m,x.h);as.equal(y.motor.estado().perfiles[0].estado,'ok');await y.motor.prepara();as.equal(x.m.d.get(A.PERFIL+x.a),JSON.stringify(v),'abrir no lo cambia');
 as.deepEqual((await y.motor.registra(x.a,N(13))).logros,[]);const p=sano(x.de(x.a));as.deepEqual([p.xp,p.monedas],[195,39]);as.ok(p.logros.primera&&p.logros.diez&&p.logros.jardinero);as.deepEqual((await y.motor.registra(x.a,T())).logros,['variado'],'los nuevos sí');
 const c=y.motor.exporta().texto,viejo=JSON.parse(c);for(const p of viejo.perfiles)for(const k of['logros','compras','puesto'])delete p[k];as.ok(y.motor.analiza(JSON.stringify(viejo)).ok,'copia de antes');});

test('compras: saldo justo, sin saldo, producto que no existe y dinero siempre cuadrado',async()=>{const x=await dos();await rico(x,x.a,1,3);let p=x.de(x.a);as.equal(p.monedas,12);
 as.equal((await x.motor.compra(x.a,'madera')).error,'sin-saldo');as.deepEqual(x.de(x.a),p,'no se ha tocado nada');await x.motor.registra(x.a,N(4));as.equal(x.de(x.a).monedas,15);
 const r=await x.motor.compra(x.a,'madera');as.ok(r.ok);as.deepEqual(r.logros,['compra']);p=sano(x.de(x.a));as.equal(p.monedas,0);as.ok(p.compras.madera);for(const k of['nada','__proto__','constructor','',null,{}])as.equal((await x.motor.compra(x.a,k)).error,'producto');as.equal((await x.motor.compra('pnoexiste000000','madera')).ok,false);});

test('compras: pedir lo mismo muchas veces cobra una',async()=>{const x=await dos();await rico(x,x.a);const antes=x.de(x.a).monedas,r=await Promise.all(Array.from({length:10},()=>x.motor.compra(x.a,'buho')));as.equal(r.filter(v=>v.ok&&!v.repetido).length,1);as.equal(x.de(x.a).monedas,antes-25);
 const y=monta(x.m,x.h);as.ok((await y.motor.compra(x.a,'buho')).repetido);await y.motor.revisa();await x.motor.revisa();as.equal(sano(x.de(x.a)).monedas,antes-25);});

test('compras: dos cosas a la vez con saldo para una',async()=>{const x=await dos();await rico(x,x.a,1,4);const y=monta(x.m,x.h,x.motor&&cola()),r=await Promise.all([x.motor.compra(x.a,'madera'),x.motor.compra(x.a,'prado')]);as.equal(r.filter(v=>v.ok).length,1);as.equal(sano(x.de(x.a)).monedas,0);as.equal((await y.motor.compra(x.a,'hojas')).error,'sin-saldo');});

test('compras sin cerrojo: lo pisado por otra pestaña se repone entero, una vez',async()=>{const x=await dos();await rico(x,x.a);const k=A.PERFIL+x.a,viejo=x.m.d.get(k),m=x.de(x.a).monedas;await x.motor.compra(x.a,'buho');x.m.d.set(k,viejo);await x.motor.revisa();await x.motor.revisa();const p=sano(x.de(x.a));as.ok(p.compras.buho);as.equal(p.monedas,m-25);});

test('compras: si no se puede guardar, ni se cobra ni se entrega',async()=>{const x=await dos();await rico(x,x.a);const t=x.m.d.get(A.PERFIL+x.a);x.m.falla=()=>true;as.equal((await x.motor.compra(x.a,'buho')).error,'lleno');as.equal((await x.motor.pone(x.a,'avatar','oso')).error,'lleno');as.equal(x.m.d.get(A.PERFIL+x.a),t);x.m.falla=null;as.ok((await x.motor.compra(x.a,'buho')).ok);});

test('ponerse cosas: solo lo propio y en su sitio; se puede quitar',async()=>{const x=await dos();await rico(x,x.a,1,40);for(const k of['buho','madera','noche'])as.ok((await x.motor.compra(x.a,k)).ok,k);
 as.ok((await x.motor.pone(x.a,'marco','madera')).ok);as.ok((await x.motor.pone(x.a,'fondo','noche')).ok);as.ok((await x.motor.pone(x.a,'avatar','buho')).ok);let p=sano(x.de(x.a));as.deepEqual([p.avatar,p.puesto],['buho',{marco:'madera',fondo:'noche'}]);
 for(const[t,k]of[['marco','noche'],['fondo','buho'],['avatar','madera'],['avatar','panda'],['avatar',''],['gorro','buho'],['marco','__proto__']])as.equal((await x.motor.pone(x.a,t,k)).ok,false,t+k);as.ok((await x.motor.pone(x.a,'marco','')).ok);as.ok((await x.motor.pone(x.a,'avatar','rana')).ok);p=sano(x.de(x.a));as.deepEqual([p.avatar,p.puesto.marco],['rana','']);});

test('restaurar: la copia trae logros y compras, y volver a una antigua no regala nada',async()=>{const x=await dos();await rico(x,x.a);const antigua=x.motor.exporta().texto,sal=x.de(x.a).monedas;await x.motor.compra(x.a,'buho');await x.motor.pone(x.a,'avatar','buho');const copia=x.motor.exporta().texto;
 const y=monta(),q=y.motor.analiza(copia).perfiles[0];as.ok((await y.motor.importa(q,'anadir')).ok);const p=JSON.parse(y.m.d.get(A.PERFIL+x.a));as.ok(p.compras.buho&&p.logros.compra&&p.logros.diez);as.equal(p.avatar,'buho');as.ok((await y.motor.compra(x.a,'buho')).repetido);
 as.ok((await x.motor.importa(x.motor.analiza(antigua).perfiles.find(q=>q.datos.id===x.a),'reemplazar')).ok);await x.motor.revisa();const r=sano(x.de(x.a));as.equal(r.monedas,sal);as.deepEqual(r.compras,{},'vuelven las monedas, pero no se queda el producto');as.deepEqual((await x.motor.registra(x.a,N(21))).logros,[]);
 for(const malo of[{logros:[]},{logros:{A:1}},{compras:{buho:-1}},{puesto:{marco:'madera'}},{puesto:{marco:'<b>',fondo:''}}]){const c=JSON.parse(copia);Object.assign(c.perfiles[0],malo);as.equal(x.motor.analiza(JSON.stringify(c)).ok,false,JSON.stringify(malo));}});

test('muchas partidas sin premio seguidas no bloquean el perfil (fallo de la Fase 1)',async()=>{const x=await dos();for(let d=0;d<30;d++){for(let i=0;i<45;i++)as.ok((await x.motor.registra(x.a,T(100,6))).ok);x.h.t+=864e5;}const p=sano(x.de(x.a));as.equal(p.est.partidas.tetris,1350);as.equal(p.xp-Object.keys(p.logros).reduce((s,k)=>s+C.LOGROS[k].xp,0),30*75);});

// ---------- En el navegador, jugando y tocando ----------
let sv,nav;test.before(async()=>{sv=await servidor();nav=await chrome();});test.after(async()=>{await nav.cierra();await sv.para().catch(()=>{});});
const foto=(p,f)=>process.env.CAPTURAS?p.foto(path.join(process.env.CAPTURAS,f)):null;
const premio=p=>p.js("document.getElementById('premio').textContent");
const dinero=(p,id,m)=>p.js("const k='"+A.PERFIL+id+"',d=JSON.parse(localStorage.getItem(k));d.mov.base.monedas+="+m+";d.monedas+="+m+";localStorage.setItem(k,JSON.stringify(d));return 1");
const VIEJOS={bsTetris:'1000',tubosNivel:'3',granjitaSave:'{"g":1}',granjitaValle:'{"v":2}',aldeaCap:'{"a":3}',bsBloques:'77',caminosRec_vega:'5'};

test('jugar da logros y se ven en su pestaña',async()=>{const p=await nav.pagina(sv.url);await limpia(p,VIEJOS);const a=await crea(p,'Lola');await abre(p,'tuberias');await riega(p);await espera(300);as.match(await premio(p),/^\+25 XP, \+6 monedas.*Logro: Primeros pasos$/);await vuelve(p);
 await abre(p,'tetris');await partida(p,{lineas:10,puntos:50});await espera(200);as.match(await premio(p),/2 logros nuevos/);await vuelve(p);let d=await doc(p,a);as.deepEqual(Object.keys(d.logros).sort(),['diezlineas','primera','variado']);as.deepEqual([d.xp,d.monedas],[65,18]);
 await p.toca('#verPerfil');await p.toca('#pt-logros');await p.hasta("document.querySelectorAll('.pf-logros .si').length===3");as.match(await p.js("document.getElementById('pf-t-logros').textContent"),/Tienes 3 de 13/);await foto(p,'logros.png');
 await p.recarga();as.deepEqual(await doc(p,a),d,'recargar no da nada');as.deepEqual(await p.js("return Object.fromEntries(Object.keys("+JSON.stringify(VIEJOS)+").filter(k=>!['bsTetris','tubosNivel'].includes(k)).map(k=>[k,localStorage.getItem(k)]))"),Object.fromEntries(Object.entries(VIEJOS).filter(([k])=>!['bsTetris','tubosNivel'].includes(k))));as.deepEqual(p.errores,[]);await p.cierra();});

test('tienda: comprar con confirmación, usar, recargar y cambiar de perfil',async()=>{const p=await nav.pagina(sv.url);await limpia(p,VIEJOS);const b=await crea(p,'Ana'),a=await crea(p,'Lola');await dinero(p,a,100);await p.toca('#verPerfil');await p.toca('#pt-tienda');await foto(p,'tienda.png');
 await p.toca('.pf-cosa','Búho');as.match(await p.js("document.querySelector('.pf-pide').textContent"),/Búho, 25 monedas.*quedarán 75/);await foto(p,'confirmar.png');await p.toca('.pf-pide button','Ahora no');as.equal((await doc(p,a)).monedas,100);
 await p.toca('.pf-cosa','Búho');await p.js("const b=[...document.querySelectorAll('.pf-pide button')][0];b.click();b.click();b.click();return 1");await p.hasta("!document.querySelector('.pf-pide')");await espera(150);let d=await doc(p,a);as.equal(d.monedas,75,'tres toques, un cobro');as.ok(d.logros.compra);
 await p.toca('.pf-cosa','Búho');await p.hasta("JSON.parse(localStorage.getItem('"+A.PERFIL+a+"')).avatar==='buho'");for(const k of['Flores','Noche']){await p.toca('.pf-cosa',k);await p.toca('.pf-pide button','Comprar');await p.hasta("!document.querySelector('.pf-pide')");await p.toca('.pf-cosa',k);await espera(120);}
 d=await doc(p,a);as.deepEqual([d.monedas,d.puesto],[5,{marco:'flores',fondo:'noche'}]);await foto(p,'comprado.png');await p.toca('.pf-cosa','Panda');as.match(await p.js("document.querySelector('.pf-pide').textContent"),/Te faltan 20 monedas/);as.equal(await p.js("[...document.querySelectorAll('.pf-pide button')].some(b=>b.textContent==='Comprar')"),false);await p.toca('.pf-pide button','Cerrar');
 const ks=await p.js("return document.documentElement.scrollWidth<=innerWidth");as.ok(ks,'no se sale por los lados');await p.recarga();as.deepEqual(await doc(p,a),d);await p.toca('#pf-volver');await foto(p,'portada.png');
 await elige(p,'Ana');await p.toca('#verPerfil');await p.toca('#pt-tienda');as.equal(await p.js("document.querySelectorAll('.pf-cosa.mia').length"),6,'Ana solo tiene los de siempre');as.deepEqual(await doc(p,a),d);as.deepEqual((await doc(p,b)).compras,{});
 as.deepEqual(await p.js("return Object.fromEntries(Object.keys("+JSON.stringify(VIEJOS)+").map(k=>[k,localStorage.getItem(k)]))"),VIEJOS);as.ok(p.escrituras.filter(e=>e.d==='/').every(e=>e.f==='clear'||e.k in VIEJOS||e.k.startsWith(A.PRE)));as.deepEqual(p.errores,[]);await p.cierra();});

test('tienda en dos pestañas: la misma compra se cobra una vez',async()=>{const x=await nav.pagina(sv.url);await limpia(x);const a=await crea(x,'Lola');await dinero(x,a,60);const y=await nav.pagina(sv.url);for(const p of[x,y]){await p.manda('Page.bringToFront');await p.toca('#verPerfil');await p.toca('#pt-tienda');await p.toca('.pf-cosa','Koala');}
 await Promise.all([x,y].map(p=>p.js("[...document.querySelectorAll('.pf-pide button')][0].click();return 1")));await espera(400);const d=await doc(x,a);as.equal(d.monedas,20);as.equal(d.mov.ultimos.filter(o=>o.j==='tienda').length,1);as.deepEqual([...x.errores,...y.errores],[]);await x.cierra();await y.cierra();});

test('sin internet: logros y tienda funcionan',async()=>{const s2=await servidor(),p=await nav.pagina(s2.url);await p.js("await navigator.serviceWorker.register('sw.js');await navigator.serviceWorker.ready;return 1");await p.recarga();await p.hasta('!!navigator.serviceWorker.controller');const a=await crea(p,'Lola');await dinero(p,a,50);await s2.para();
 await p.recarga();await p.toca('#verPerfil');await p.toca('#pt-tienda');await p.toca('.pf-cosa','Playa');await p.toca('.pf-pide button','Comprar');await p.hasta("!document.querySelector('.pf-pide')");as.equal((await doc(p,a)).monedas,30);await p.toca('#pt-logros');await p.hasta("document.querySelectorAll('.pf-logros .si').length===1");as.deepEqual(p.errores,[]);await p.cierra();});
