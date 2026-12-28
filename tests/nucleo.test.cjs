// Núcleo de la progresión, sin navegador: node --test tests/nucleo.test.cjs
'use strict';
const test=require('node:test'),as=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const R=require('../meta/reglas.js'),A=require('../meta/almacen.js'),M=require('../meta/motor.js');
const DIA=86400000,T0=new Date(2026,11,28,12).getTime();

// Una memoria de mentira que apunta cada escritura y puede fallar cuando se le pida
function memoria(ini={}){const d=new Map(Object.entries(ini)),m={d,escritas:[],falla:null,
 getItem:k=>{if(m.falla==='bloqueada')throw Object.assign(new Error('no'),{name:'SecurityError'});return d.has(k)?d.get(k):null;},
 setItem:(k,v)=>{const f=typeof m.falla==='function'?m.falla(k,v):m.falla;if(f==='bloqueada')throw Object.assign(new Error('no'),{name:'SecurityError'});if(f==='llena')throw Object.assign(new Error('no'),{name:'QuotaExceededError'});m.escritas.push(k);if(f!=='muda')d.set(k,String(v));},
 removeItem:()=>{throw new Error('nadie debe borrar');},clear:()=>{throw new Error('nadie debe vaciar');}};
 Object.defineProperty(m,'length',{get(){throw new Error('nadie debe recorrer la memoria');}});m.key=()=>{throw new Error('nadie debe recorrer la memoria');};return m;}
const cola=()=>{let c=Promise.resolve();return f=>{const r=c.then(f);c=r.catch(()=>{});return r;};};
let semilla=1;const azar=()=>(semilla=(semilla*16807)%2147483647)/2147483647;
// Sin logros (logros:{}): aquí se comprueban los premios de los juegos. Los logros tienen su archivo, fase3.test.cjs
function monta(m=memoria(),cerrojo=cola()){const h={t:T0};return{m,h,motor:M.crea({almacen:A.crea(()=>m),reloj:()=>h.t,azar,cerrojo,logros:{}})};}
const act=x=>{const e=x.motor.estado();return e.perfiles.find(p=>p.id===e.activo);};
const nivel=(n,id='tub:'+n+':aa')=>({id,juego:'tuberias',tipo:'nivel',nivel:n});
const tetris=(id,puntos=500,lineas=12)=>({id,juego:'tetris',tipo:'partida',puntos,lineas});
const cuadra=p=>{as.equal(A.falloPerfil(p),null);as.equal(p.mov.base.xp+p.mov.ultimos.reduce((a,o)=>a+o.xp,0),p.xp);as.equal(p.mov.base.monedas+p.mov.ultimos.reduce((a,o)=>a+o.monedas,0),p.monedas);};

test('niveles: la curva sube siempre y los bordes son exactos',()=>{
 as.equal(R.xpDeNivel(1),0);as.equal(R.xpDeNivel(2),50);as.equal(R.xpDeNivel(3),125);
 for(let n=2;n<=R.AJUSTES.nivelMax;n++){const x=R.xpDeNivel(n);as.ok(x>R.xpDeNivel(n-1));as.equal(R.nivelDeXp(x),n);as.equal(R.nivelDeXp(x-1),n-1);}
 as.equal(R.nivelDeXp(R.AJUSTES.topeXp),99);as.equal(R.nivelDeXp(-5),1);as.equal(R.nivelDeXp(NaN),1);
 as.deepEqual(R.avance(60),{nivel:2,lleva:10,pide:75,parte:10/75});as.equal(R.avance(R.AJUSTES.topeXp).parte,1);});

test('catálogo: solo Tuberías y Tetris',()=>{as.deepEqual(Object.keys(R.JUEGOS).sort(),['tetris','tuberias']);for(const j of['aldea','granjita','familia','bloques','__proto__','constructor'])as.equal(R.juego(j),null);});

test('primer perfil: hasta crearlo no se escribe nada',async()=>{const x=monta();as.equal(x.motor.estado().lista,'vacio');as.equal(x.m.escritas.length,0);
 const r=await x.motor.creaPerfil('  Lola  ','gato');as.ok(r.ok);const p=act(x);as.equal(p.datos.alias,'Lola');as.equal(p.datos.xp,0);as.equal(p.datos.monedas,0);as.deepEqual(x.m.escritas,[A.PERFIL+r.id,A.LISTA,A.GLOBAL]);});

test('alias raros se rechazan sin escribir',async()=>{const x=monta();for(const a of['','   ','x'.repeat(21),'a\u202eb',null])as.equal((await x.motor.creaPerfil(a,'gato')).error,'alias');as.equal((await x.motor.creaPerfil('Ana','<b>')).error,'invalido');as.equal(x.m.escritas.length,0);});

test('varios perfiles: cambiar no toca los demás, y el máximo es 8',async()=>{const x=monta(),a=(await x.motor.creaPerfil('Uno','gato')).id,b=(await x.motor.creaPerfil('Dos','zorro')).id;
 as.equal(act(x).id,b);await x.motor.registra(b,nivel(1));const antesB=x.m.d.get(A.PERFIL+b),antesA=x.m.d.get(A.PERFIL+a);
 x.m.escritas.length=0;as.ok((await x.motor.elige(a)).ok);as.deepEqual(x.m.escritas,[A.LISTA]);as.equal(x.m.d.get(A.PERFIL+a),antesA);as.equal(x.m.d.get(A.PERFIL+b),antesB);
 await x.motor.registra(a,nivel(1));as.equal(x.m.d.get(A.PERFIL+b),antesB);as.equal((await x.motor.elige('pnoexiste00000000')).error,'no-existe');
 for(let i=0;i<6;i++)as.ok((await x.motor.creaPerfil('P'+i,'gato')).ok);as.equal((await x.motor.creaPerfil('Nueve','gato')).error,'muchos');as.equal(x.motor.estado().perfiles.length,8);});

test('persistencia: otro motor sobre la misma memoria ve lo mismo',async()=>{const x=monta(),{id}=await x.motor.creaPerfil('Lola','gato');await x.motor.registra(id,nivel(3));const y=monta(x.m);as.deepEqual(y.motor.estado(),x.motor.estado());});

test('XP y monedas: nivel, partida, récord y límite diario',async()=>{const x=monta(),{id}=await x.motor.creaPerfil('Lola','gato');
 let r=await x.motor.registra(id,nivel(5));as.deepEqual([r.xp,r.monedas],[15,3]);as.ok((await x.motor.registra(id,nivel(4))).repetido);as.ok((await x.motor.registra(id,nivel(5,'otro:id'))).repetido);
  r=await x.motor.registra(id,tetris('t:001',900));as.deepEqual([r.xp,r.monedas,r.motivo],[10,2,'partida'],'la primera marca no cuenta como récord');
 r=await x.motor.registra(id,tetris('t:002',901));as.deepEqual([r.xp,r.monedas,r.motivo],[30,7,'record']);
 as.ok((await x.motor.registra(id,tetris('t:corta',50,4))).corta);
 for(let i=3;i<=5;i++)as.equal((await x.motor.registra(id,tetris('t:00'+i))).xp,10);
 for(let i=6;i<=10;i++){r=await x.motor.registra(id,tetris('t:0'+(10+i)));as.deepEqual([r.xp,r.monedas],[5,1]);}
 r=await x.motor.registra(id,tetris('t:099',5000));as.deepEqual([r.xp,r.monedas],[0,0]);let p=act(x).datos;as.equal(p.est.partidas.tetris,11);as.equal(p.est.records,2);as.equal(p.marcas.tetris,5000);cuadra(p);
 x.h.t+=DIA;as.equal((await x.motor.registra(id,tetris('t:100'))).xp,10);cuadra(act(x).datos);});

test('topes: nunca se pasan y el saldo sigue cuadrando',async()=>{const x=monta(),{id}=await x.motor.creaPerfil('Lola','gato'),p=act(x).datos;
 p.xp=p.mov.base.xp=R.AJUSTES.topeXp-4;p.monedas=p.mov.base.monedas=R.AJUSTES.topeMonedas-1;x.m.d.set(A.PERFIL+id,JSON.stringify(p));
 const r=await x.motor.registra(id,nivel(1));as.deepEqual([r.xp,r.monedas],[4,1]);const q=act(x).datos;as.equal(q.xp,R.AJUSTES.topeXp);as.equal(q.monedas,R.AJUSTES.topeMonedas);cuadra(q);});

test('no se fía del aviso: premios inventados o avisos raros',async()=>{const x=monta(),{id}=await x.motor.creaPerfil('Lola','gato');
 const r=await x.motor.registra(id,{...nivel(1),xp:99999,monedas:99999,motivo:'regalo'});as.deepEqual([r.xp,r.monedas],[15,3]);const antes=x.m.d.get(A.PERFIL+id);
 for(const e of[null,[],{},'x',{...nivel(2),juego:'aldea'},{...nivel(2),juego:'__proto__'},{...nivel(2),tipo:'partida'},{...nivel(2),nivel:2.5},{...nivel(2),nivel:-1},{...nivel(2),nivel:'2'},{...nivel(2),id:'a b c d'},{...nivel(2),id:'x'.repeat(41)},tetris('t:nan',NaN),tetris('t:inf',Infinity),tetris('t:neg',-1)])as.equal((await x.motor.registra(id,e)).ok,false);
 as.equal(x.m.d.get(A.PERFIL+id),antes);as.equal((await x.motor.registra('pnoexiste00000000',nivel(2))).error,'perfil-vacio');});

test('idempotencia: el mismo aviso 50 veces, seguidas o a la vez, cuenta una',async()=>{const x=monta(),{id}=await x.motor.creaPerfil('Lola','gato');
 await Promise.all(Array.from({length:50},()=>x.motor.registra(id,tetris('t:igual'))));const p=act(x).datos;as.deepEqual([p.xp,p.monedas,p.est.partidas.tetris,p.mov.ultimos.length],[10,2,1,1]);
 as.ok((await monta(x.m).motor.registra(id,tetris('t:igual'))).repetido,'tampoco tras recargar');});

test('compactación: 500 movimientos conservan exactamente XP y monedas',async()=>{const x=monta(),{id}=await x.motor.creaPerfil('Lola','gato');let xp=0,mo=0;
 for(let i=1;i<=500;i++){const r=await x.motor.registra(id,nivel(i));as.ok(r.ok);xp+=r.xp;mo+=r.monedas;}
 const p=act(x).datos;as.deepEqual([p.xp,p.monedas],[xp,mo]);as.deepEqual([xp,mo],[7500,1500]);as.equal(p.mov.ultimos.length,200);as.equal(p.mov.base.n,300);as.deepEqual([p.mov.base.xp,p.mov.base.monedas],[4500,900]);cuadra(p);
 as.ok((await x.motor.registra(id,nivel(500,'tub:1:aa'))).repetido);as.ok(x.m.d.get(A.PERFIL+id).length<60000);});

test('compactación con gastos de por medio (los usará la tienda)',()=>{const p=A.perfilNuevo('p00000000000000000','Lola','gato',T0);let s=7;const z=()=>(s=s*48271%2147483647);
 for(let i=0;i<500;i++){const mo=p.monedas>20&&z()%3===0?-(z()%20):z()%9,xp=z()%30;p.xp+=xp;p.monedas+=mo;p.ids.push('ev:'+i);p.mov.ultimos.push({id:'ev:'+i,t:T0,j:'tetris',m:'partida',xp,monedas:mo});}
 const xp=p.xp,mo=p.monedas;A.compacta(p);as.equal(p.mov.ultimos.length,200);as.deepEqual([p.xp,p.monedas],[xp,mo]);cuadra(p);});

test('memoria llena: da error, no lanza, y lo anterior queda intacto',async()=>{const x=monta(),{id}=await x.motor.creaPerfil('Lola','gato'),antes=x.m.d.get(A.PERFIL+id);
 x.m.falla='llena';as.equal((await x.motor.registra(id,nivel(1))).error,'lleno');as.equal((await x.motor.creaPerfil('Otra','gato')).error,'lleno');as.equal(x.m.d.get(A.PERFIL+id),antes);
 x.m.falla='muda';as.equal((await x.motor.registra(id,nivel(1))).error,'no-guardado');x.m.falla=null;as.equal((await x.motor.registra(id,nivel(1))).xp,15,'al haber sitio, el mismo aviso entra');});

test('memoria bloqueada: da error y no lanza, aunque falle el simple acceso',async()=>{const x=monta();x.m.falla='bloqueada';as.equal(x.motor.estado().lista,'bloqueado');as.equal((await x.motor.creaPerfil('Lola','gato')).error,'lista-bloqueado');
 const y=M.crea({almacen:A.crea(()=>{throw new Error('SecurityError');}),cerrojo:cola()});as.equal(y.estado().lista,'bloqueado');as.equal((await y.creaPerfil('Lola','gato')).ok,false);as.equal(y.exporta().ok,false);});

test('datos corruptos: se detectan y nunca se pisan solos',async()=>{const x=monta(),{id}=await x.motor.creaPerfil('Lola','gato'),bueno=act(x).datos,k=A.PERFIL+id;
 const malos=['{"v":1,"id"','null','[]','{}',JSON.stringify({...bueno,xp:5000}),JSON.stringify({...bueno,monedas:-1}),JSON.stringify({...bueno,ids:['a']}),JSON.stringify({...bueno,id:'p11111111111111111'})];
 for(const t of malos){x.m.d.set(k,t);x.m.escritas.length=0;as.equal(act(x).estado,'ilegible',t);as.equal((await x.motor.registra(id,nivel(1))).error,'perfil-ilegible');await x.motor.revisa();as.equal(x.m.d.get(k),t);as.equal(x.m.escritas.length,0);}
 x.m.d.set(k,'{"v":2,"nuevo":true}');as.equal(act(x).estado,'version');as.equal((await x.motor.registra(id,nivel(1))).ok,false);as.equal(x.m.d.get(k),'{"v":2,"nuevo":true}');});

test('lista dañada: no se pisa; se recupera solo al pedirlo',async()=>{const x=monta(),a=(await x.motor.creaPerfil('Uno','gato')).id,b=(await x.motor.creaPerfil('Dos','gato')).id,rota=x.m.d.get(A.LISTA).slice(0,-3);x.m.d.set(A.LISTA,rota);
 as.equal((await x.motor.creaPerfil('Tres','gato')).error,'lista-ilegible');as.equal((await x.motor.elige(a)).ok,false);as.equal(x.m.d.get(A.LISTA),rota);
 as.equal((await x.motor.repara('otro texto')).error,'cambiado');const r=await x.motor.repara(rota);as.ok(r.ok);as.equal(r.cuantos,2);as.deepEqual(x.motor.estado().perfiles.map(p=>p.id).sort(),[a,b].sort());as.equal((await x.motor.repara(rota)).error,'no-hace-falta');});

test('cierre inesperado en cada punto de escritura: nunca queda a medias',async()=>{
 for(let corte=0;corte<4;corte++){const x=monta(),{id}=await x.motor.creaPerfil('Lola','gato');await x.motor.registra(id,nivel(1));const antes=new Map(x.m.d);let n=0;x.m.falla=()=>n++>=corte?'bloqueada':null;
  await x.motor.registra(id,nivel(2));await x.motor.creaPerfil('Otra','gato');x.m.falla=null;
  const y=monta(x.m),e=y.motor.estado();as.equal(e.lista,'ok');for(const p of e.perfiles){as.equal(p.estado,'ok');cuadra(p.datos);}
  const p=e.perfiles[0].datos;as.ok(corte===0?p.xp===15:p.xp===30);if(corte===0)as.deepEqual(x.m.d,antes);as.equal((await y.motor.registra(id,nivel(2))).repetido||false,corte>0);as.equal(act({motor:y.motor}).estado,'ok');}});

test('dos pestañas con cerrojo: no se pierde ni se duplica nada',async()=>{const m=memoria(),c=cola(),x=monta(m,c),y=monta(m,c),{id}=await x.motor.creaPerfil('Lola','gato');
 const todo=[];for(let i=1;i<=100;i++){todo.push(x.motor.registra(id,tetris('x:'+i+':aaa')),y.motor.registra(id,tetris('y:'+i+':aaa')),x.motor.registra(id,tetris('z:'+i+':aaa')),y.motor.registra(id,tetris('z:'+i+':aaa')));}
 await Promise.all(todo);const p=act(x).datos;as.equal(p.est.partidas.tetris,300);as.deepEqual([p.xp,p.monedas],[75,15]);cuadra(p);});

test('dos pestañas sin cerrojo: lo pisado se repone solo, una vez',async()=>{const m=memoria(),x=monta(m),y=monta(m),{id}=await x.motor.creaPerfil('Lola','gato'),k=A.PERFIL+id,viejo=m.d.get(k);
 await x.motor.registra(id,nivel(1));const deX=m.d.get(k);m.d.set(k,viejo);await y.motor.registra(id,tetris('y:001'));as.equal(act(x).datos.xp,10,'la segunda pisó a la primera');
 as.equal((await x.motor.revisa()).repuestos,1);as.equal(act(x).datos.xp,25);as.equal((await x.motor.revisa()).repuestos,0);as.equal((await y.motor.revisa()).repuestos,0);cuadra(act(x).datos);as.notEqual(deX,m.d.get(k));
 const lista=m.d.get(A.LISTA),b=(await x.motor.creaPerfil('Dos','gato')).id;m.d.set(A.LISTA,lista);await x.motor.revisa();as.ok(x.motor.estado().perfiles.some(p=>p.id===b),'un perfil recién creado tampoco se pierde');});

test('copia: ida y vuelta exacta en otro móvil',async()=>{const x=monta(),a=(await x.motor.creaPerfil('Uno','gato')).id;await x.motor.creaPerfil('Dos','zorro');for(let i=1;i<=30;i++)await x.motor.registra(a,nivel(i));
 const c=x.motor.exporta();as.equal(c.cuantos,2);const y=monta(),q=y.motor.analiza(c.texto);as.ok(q.ok);as.equal(y.m.escritas.length,0,'mirar el archivo no escribe');for(const p of q.perfiles){as.equal(p.hay,'vacio');as.ok((await y.motor.importa(p,'anadir')).ok);}
 as.deepEqual(y.motor.estado().perfiles.map(p=>p.datos),x.motor.estado().perfiles.map(p=>p.datos));as.ok(y.motor.analiza(c.texto).perfiles.every(p=>p.igual));});

test('copia: no pisa un perfil sin confirmación, ni si cambió mientras tanto',async()=>{const x=monta(),{id}=await x.motor.creaPerfil('Uno','gato');await x.motor.registra(id,nivel(1));const c=x.motor.exporta().texto;await x.motor.registra(id,nivel(2));const k=A.PERFIL+id,ahora=x.m.d.get(k),q=x.motor.analiza(c).perfiles[0];
 as.equal(q.hay,'ok');as.equal(q.igual,false);as.equal((await x.motor.importa(q,'anadir')).error,'existe');as.equal((await x.motor.importa(q)).error,'modo');as.equal(x.m.d.get(k),ahora);
 const n=await x.motor.importa(q,'nuevo');as.ok(n.ok);as.notEqual(n.id,id);as.equal(x.m.d.get(k),ahora);
 await x.motor.registra(id,nivel(3));as.equal((await x.motor.importa(q,'reemplazar')).error,'cambiado');as.ok((await x.motor.importa(x.motor.analiza(c).perfiles[0],'reemplazar')).ok);as.equal(act(x).datos.xp,15);await x.motor.revisa();as.equal(act(x).datos.xp,15,'lo reemplazado no vuelve solo');});

test('copia: archivos falsos, rotos o de otra versión se rechazan enteros',async()=>{const x=monta(),{id}=await x.motor.creaPerfil('Uno','gato');await x.motor.registra(id,nivel(1));const c=JSON.parse(x.motor.exporta().texto),p=c.perfiles[0],t=o=>JSON.stringify(o);x.m.escritas.length=0;
 const malos={'no-es-copia':['','hola','{}',t({...c,app:'otra'})],version:[t({...c,v:2})],danada:[t({...c,perfiles:[]}),t({...c,perfiles:[p,p]}),t({...c,perfiles:[p,{...p,id:'p22222222222222222',xp:999999}]}),t({...c,perfiles:[{...p,monedas:3.5}]}),t({...c,perfiles:[{...p,alias:'x'.repeat(99)}]}),t({...c,perfiles:Array(9).fill(p)})],grande:['x'.repeat(A.MAX.copia+1)]};
 for(const e in malos)for(const s of malos[e])as.equal(x.motor.analiza(s).error,e,s.slice(0,60));as.equal(x.m.escritas.length,0);
 const extra=x.motor.analiza(t({...c,perfiles:[{...p,bsTetris:'9999',aldeaCap1:'x'}]}));as.ok(extra.ok);as.equal('bsTetris'in extra.perfiles[0].datos,false);});

test('claves: el almacén solo acepta las suyas y no toca las de los juegos',async()=>{const viejas={bsTetris:'1234',bsTuberias:'8',aldeaCap1:'{"x":1}',granjitaSave:'{"d":9}',granjitaValle:'{"d":2}',sonido:'0',ajena:'z'},x=monta(memoria(viejas)),{id}=await x.motor.creaPerfil('Lola','gato');
 await x.motor.creaPerfil('Dos','zorro');await x.motor.elige(id);await x.motor.registra(id,tetris('t:001'));const c=x.motor.exporta().texto;await x.motor.importa(x.motor.analiza(c).perfiles[0],'nuevo');await x.motor.revisa();
 for(const k in viejas){as.equal(x.m.d.get(k),viejas[k]);as.ok(!c.includes(k));}as.ok(x.m.escritas.every(k=>k===A.LISTA||k===A.GLOBAL||/^minijuegos:meta:v1:perfil:p[a-z0-9]{17}$/.test(k)));as.equal(act(x).datos.marcas.tetris,500,'la marca del perfil es solo suya');
 const al=A.crea(()=>x.m);as.equal(al.guardaPerfil({...act(x).datos,id:'../bsTetris'},null).error,'clave');});

test('el código no borra, no recorre la memoria y no carga nada de fuera',()=>{for(const f of['reglas','almacen','motor','portada']){const p=path.join(__dirname,'../meta/'+f+'.js');if(!fs.existsSync(p))continue;const s=fs.readFileSync(p,'utf8');
 as.ok(!/\.clear\(\)(?!.*recientes)|removeItem|localStorage\.(key|length)|Object\.keys\(localStorage|fetch\(|XMLHttpRequest|firebase|import\s|https?:\/\/(?!www\.w3\.org)/i.test(s),f);if(f==='reglas')as.ok(!/localStorage|document|window/.test(s));}});
