// Una instalación completa por versión. La actualización espera al cierre de los clientes.
const CACHE='minijuegos-v45';
const JUEGOS=['aldea','granjita','bloques','2048','tetris','colores','lineas','caminos','hilos','tuberias','atasco'];
const LISTA=['./','memoria.js','comun.css','comun.js','fx.js','meta/postales.js','meta/inicio.js','meta/copias.js','meta/reglas.js','meta/almacen.js','meta/catalogo.js','meta/dibujos.js','meta/motor.js','meta/puente.js','meta/vitrina.js','meta/portada.js','aldea-arte.js','aldea-historia.js','aldea-lugares.js','aldea-sucesos.js','aldea-rumbo.js','aldea-trueque.js','aldea-viajes.js','aldea.js','aldea-mini.webp','granjita-arte.js','granjita-historia.js','granjita.js','granjita-mini.webp','manifest.webmanifest',...['bloques','colores','lineas','caminos','hilos','tuberias','atasco','2048','tetris'].map(m=>'mini-'+m+'.webp'),'icon-180.png','icon-192.png','icon-512.png',...JUEGOS.map(j=>j+'.html')];
const FIRMA={
 "./": "sha256-2A3a5F45Gx9f3CZOd1LqZ6frBMkH1s1HTcNfE/jV1/E=",
 "memoria.js": "sha256-MaKaAerETdKUE7/1JAeh13okJ8bOFXxVE3nX7QiBSt4=",
 "comun.css": "sha256-ouYtDW+u3KQr2v7HF8+VA2E26CXpyYC+gt6oybf+amY=",
 "comun.js": "sha256-cLKZpH5z8iosxW51vBZUs2DQTkWeSmbn+XXIyEjCE/E=",
 "fx.js": "sha256-38AtTqq22lZuYR8wjuNx6hIGFmEJ9gqmp7t5d4L7Sbo=",
 "meta/postales.js": "sha256-iSnHUk6ouiqM3IsMA12S77q7i4/NENesf6QmpGZ7yYo=",
 "meta/inicio.js": "sha256-WznZT7EJ0N9R9aPQIC+TLsM1iz9SpF7pfZW2P/OM8tY=",
 "meta/copias.js": "sha256-REm13G7ta+ecFa/PYnKjiYHmkA5dtwbrR1bMaCmRQHI=",
 "meta/reglas.js": "sha256-yE8m0CTrTClGzy6RG/433zm1D0hF01W1udjPvZLiCu0=",
 "meta/almacen.js": "sha256-FWeSQFvXlhXrJm9QB9pXhGzyK2A2FeN5gKsPlnh6xCY=",
 "meta/catalogo.js": "sha256-ioUIMzhAt/IRblmN+vN4twbtEcNbPVsG05uyW7bjYPs=",
 "meta/dibujos.js": "sha256-UbiAWvffUCkpQnj5kpOUGc3nxUIWg3I6Z+C08dvRIZM=",
 "meta/motor.js": "sha256-0TeeLruSdNxj2yOBNlZaavLu5xRSbGAjpj8gSlZvvFQ=",
 "meta/puente.js": "sha256-G8yUm4xXE3YOEy1Fy2axZKQ1db9ThQVpENRIzXhrHeE=",
 "meta/vitrina.js": "sha256-2MAYHOwoEJMphIP67+7L5n5LS/VJEPg84G6M1XotH1g=",
 "meta/portada.js": "sha256-O/YwwcYnSF3QgOU8EeBK4NK5FEzt6oULYixgZzyFVJc=",
 "aldea-arte.js": "sha256-SzLSWuV/FhC0+Zx83Dya3nNMC8TycHbY3oCv/vbW4/o=",
 "aldea-historia.js": "sha256-0+1I5XrzcDGS7/5tg0AemodNBXoyewJgxsTeZTIJExo=",
 "aldea-lugares.js": "sha256-uLxJZyXpxHe65aAylE11MbwzTfDrcnCEVl55Bg19iT8=",
 "aldea-sucesos.js": "sha256-y7+eKGQI9cEflFNktxiIWkuK37PjdKTpfBzXk50dRmE=",
 "aldea-rumbo.js": "sha256-TjSGtJ8gQNqXDOdtjRg1OL6TKFNzhitaZEGkVMkyCLQ=",
 "aldea-trueque.js": "sha256-P9pYygps7ahT87y2oYTDpLG1wbkbudVfquMGpS0guf4=",
 "aldea-viajes.js": "sha256-hxhGQ2jw6D/u9zeEbyzzo9BMQXLIwfV3hPsoxLGdPaI=",
 "aldea.js": "sha256-H1YPpEmAHTZjc/mr73AOgo4408K73GCOcBt/nhqNhJc=",
 "aldea-mini.webp": "sha256-pQZXh36Kc1VKutFE2+xUvBsWnq/6X75oWAVLkPrM+3s=",
 "granjita-arte.js": "sha256-ZrHG9l2bllF/cILk2jBhhRiTS6a6maWK0N7Bw1rfsEA=",
 "granjita-historia.js": "sha256-dkR72d9xVNGiDJ9h6X5z89N1E5jBengE8o9KZXao4qM=",
 "granjita.js": "sha256-ySATf/zj7IYW7RNi1jeLeo8WBP0pYFGuwOSu5tvsQgE=",
 "granjita-mini.webp": "sha256-FafqS9am4IyIbELaLfyXsImkXxSpTkdvb5DZuDUYD6Q=",
 "manifest.webmanifest": "sha256-p/BYIIlXohynFNphf7SiKfNig+eK7VDYOe4UY5rZkys=",
 "mini-bloques.webp": "sha256-PNY6KjVLYpeyGy6b6oCS4NWUW6GurUW/ViHx5eb6Pg8=",
 "mini-colores.webp": "sha256-LNNYzmfySdpyu4Q9+fBZftbEeUjMOxN3SFoU+lY+bEY=",
 "mini-lineas.webp": "sha256-9qipbb4EGl0dgU/m9EeeWocGzPlDTS3kqS56JzvtPyI=",
 "mini-caminos.webp": "sha256-rLkkq5jo0/Zcy6zE7BYK+nLEfRSO1744tefFfR8BOTM=",
 "mini-hilos.webp": "sha256-3Avlatru1pZsioSxmER7iocmYfWvHJrXI7MxPB84Z/s=",
 "mini-tuberias.webp": "sha256-Kp8SBL8bq6OF8kwp6Q4l5zeXDIhUwB+ZLKYZcG7OHnI=",
 "mini-atasco.webp": "sha256-hNtM4Lgq+U8xxIHbGm5DTEFV5IBZF78WVNqatF3xjD0=",
 "mini-2048.webp": "sha256-BzRfPrb3ADckUS+e6K6CgxSFK8sVb8+z0RgTkFQX8EY=",
 "mini-tetris.webp": "sha256-+hS+9xN98QpzgSi8wBLWmO7g0MUIEqL6A1dJN3A1x5E=",
 "icon-180.png": "sha256-SdS4l7isFyVNKrhEYhFp94mjc5Lw10mDkzfzvLC7QMg=",
 "icon-192.png": "sha256-DhkmC0wif1XGdjN8p8MYOAU/ju5+N3ZYPHE57MuEFDA=",
 "icon-512.png": "sha256-RnpJgw9zwsWMgosfCUNN3XoMQ+D4OjWGX5hxRuD99T4=",
 "aldea.html": "sha256-Paq84Go5Wld2ifdkYJDkVaYRIPJdzQBO1VRBlqgYuEQ=",
 "granjita.html": "sha256-d20UlKdOb6odmzTn/1JFj0JPPXuZSom81dYhHqq+hhE=",
 "bloques.html": "sha256-87pyTXlqaLrjRMMojy4Jz/luWHQByc0Fpszi0NuzC5A=",
 "2048.html": "sha256-JR/UGzxuF8u4TpUDsCLrAnFKth6Du9yaSAA5f6AJSpo=",
 "tetris.html": "sha256-zyDxnG9ln2bJI9lKOs1pQzbrxwRLzykwUoobJSHAqDk=",
 "colores.html": "sha256-Taf6svpGdnO38miZBR49OEpuU7uL/UELAs6uSwCPh1Y=",
 "lineas.html": "sha256-CtgoDfF8i0ZA040cN3y9djdiz+rJMhCJP4wKA/0nFRQ=",
 "caminos.html": "sha256-N5rn1l5sBhEa0SR9q7OHAR8wi1pyR9tZ5QK4m9RMQjk=",
 "hilos.html": "sha256-wu3ZmDq0j69MMK9FNxNC+CgP+ENftWbMC8yU1qYxyAc=",
 "tuberias.html": "sha256-X/mtAIfz5aCYLBTasvkATm/2YsHqGJ9hfE4hN6TXng8=",
 "atasco.html": "sha256-xxTqf2JXJUFppKS9udioVg7l7ENpG1+yRQ54ZadJ64A="
};
const AMBITO=new URL('./',location.href).pathname;
const rutas=new Set(LISTA.map(r=>new URL(r,location.href).pathname));
self.addEventListener('install',event=>{
 event.waitUntil(caches.open(CACHE).then(cache=>
  cache.addAll(LISTA.map(url=>new Request(url,{cache:'reload',integrity:FIRMA[url],redirect:'error'})))));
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
