// Guarda los juegos en la tablet para que funcionen sin internet.
const CACHE='juegos-familia-v4';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','datos.js','motor.js','juegos.js','juegos2.js','escenas.js','dibujos.js','fotos.js','portada.js','juegos3.js','juegos4.js','juegos5.js','inicio.js','letra.woff2','manifest.webmanifest','icon-192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('juegos-familia-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const guarda=r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(k=>k.put(e.request,c)));}return r;};
  // La página y sus .js: primero la red, para recibir los cambios. Las fotos: primero lo guardado.
  if(e.request.mode==='navigate'||u.pathname.endsWith('.js'))e.respondWith(fetch(e.request,{cache:'no-cache'}).then(guarda).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match('./'):Response.error()))));
  else e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(guarda)));
});
