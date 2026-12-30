// Una instalación completa por versión. La actualización espera al cierre de los clientes.
const CACHE='minijuegos-v43';
const JUEGOS=['aldea','granjita','bloques','2048','tetris','colores','lineas','caminos','hilos','tuberias','atasco'];
const LISTA=['./','memoria.js','comun.css','comun.js','fx.js','meta/inicio.js','meta/copias.js','meta/reglas.js','meta/almacen.js','meta/catalogo.js','meta/dibujos.js','meta/motor.js','meta/puente.js','meta/vitrina.js','meta/portada.js','aldea-arte.js','aldea-historia.js','aldea-lugares.js','aldea-sucesos.js','aldea-rumbo.js','aldea-trueque.js','aldea.js','aldea-mini.webp','granjita-arte.js','granjita-historia.js','granjita.js','granjita-mini.webp','manifest.webmanifest',...['bloques','colores','lineas','caminos','hilos','tuberias','atasco','2048','tetris'].map(m=>'mini-'+m+'.webp'),'icon-180.png','icon-192.png','icon-512.png',...JUEGOS.map(j=>j+'.html')];
const AMBITO=new URL('./',location.href).pathname;
const rutas=new Set(LISTA.map(r=>new URL(r,location.href).pathname));
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>
  cache.addAll(LISTA.map(url=>new Request(url,{cache:'reload',redirect:'error'})))));
});
self.addEventListener('activate',event=>{
 event.waitUntil(caches.keys().then(keys=>Promise.all(
  keys.filter(k=>/^minijuegos-v[1-9]\d*$/.test(k)&&Number(k.slice(12))<Number(CACHE.slice(12)))
   .map(k=>caches.delete(k)))));
});
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 const path=u.pathname===AMBITO+'index.html'?AMBITO:u.pathname;
 if(req.method!=='GET'||u.origin!==location.origin||!rutas.has(path))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  return await cache.match(path)||fetch(req);
 })());
});
