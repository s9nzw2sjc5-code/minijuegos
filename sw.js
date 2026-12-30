// Permite jugar sin internet. Con red se usa siempre lo último publicado; sin red (o si tarda), lo guardado.
const CACHE='minijuegos-v42';
const JUEGOS=['aldea','granjita','bloques','2048','tetris','colores','lineas','caminos','hilos','tuberias','atasco'];
const LISTA=['./','comun.css','comun.js','fx.js','meta/reglas.js','meta/almacen.js','meta/catalogo.js','meta/dibujos.js','meta/motor.js','meta/puente.js','meta/vitrina.js','meta/portada.js','aldea-arte.js','aldea-historia.js','aldea-lugares.js','aldea-sucesos.js','aldea-rumbo.js','aldea-trueque.js','aldea.js','aldea-mini.webp','granjita-arte.js','granjita-historia.js','granjita.js','granjita-mini.webp','manifest.webmanifest',...['bloques','colores','lineas','caminos','hilos','tuberias','atasco','2048','tetris'].map(m=>'mini-'+m+'.webp'),'icon-180.png','icon-192.png',...JUEGOS.map(j=>j+'.html')];
const AMBITO=new URL('./',location.href).pathname;
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(LISTA.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
// Solo se borran las copias viejas de esta app: en la misma dirección viven otras apps.
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('minijuegos-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(e.request.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(AMBITO)||u.pathname.startsWith(AMBITO+'familia/'))return;
 e.respondWith((async()=>{const c=await caches.open(CACHE),clave=u.pathname.endsWith('/index.html')?AMBITO:u.pathname;
  const red=fetch(e.request).then(r=>{if(r.ok)e.waitUntil(c.put(clave,r.clone()));return r;});red.catch(()=>{});
  const guardado=await c.match(clave);if(!guardado)return red;
  return Promise.race([red.catch(()=>guardado),new Promise(s=>setTimeout(()=>s(guardado),2500))]);})());});
