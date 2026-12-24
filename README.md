# Minijuegos

Minijuegos tranquilos para el móvil: Aldea, Granjita, Granja, Bloques, Colores, Líneas, Caminos, Hilos, Tuberías, Atasco, 2048 y Tetris.
Se publica con GitHub Pages. Los récords se guardan solo en el navegador de cada móvil.

Cada juego es un `.html`; `fx.js` (sonidos, vibración y chispas; se callan con la clave `sonidoJuegos`) lo usan todos menos las granjas; `comun.css` y `comun.js` los comparten Hilos, Tuberías, Atasco y Granja. La Granja usa además `granja-datos.js` (cultivos, peces, recetas, vecinos), `granja-arte.js` (dibujos), `granja-historia.js` (capítulos, cuaderno, cueva, feria y tareas) y `granja.js` (el juego).
Granjita es la granja cozy en vista isométrica: `granjita-arte.js` (dibujos vectoriales) y `granjita.js` (el juego). `granjita-historia.js` lleva los capítulos y los vecinos. Tiene dos modos con partidas separadas: relajado (`granjitaSave`) y valle, con días, energía y estaciones (`granjitaValle`). Es independiente de la Granja de píxeles.
Aldea es un juego de construir un pueblo en una isla: `aldea-arte.js` (dibujos), `aldea-historia.js` (edificios, capítulos y frases) y `aldea.js` (el juego). Modos con partidas separadas: historia (`aldeaCap`, con cuatro dificultades en `DIFI`, la Veterana con sucesos en `suceso()` y copias por estación en `aldeaCopias`) y libre (`aldeaLib`).
Para añadir un juego: tarjeta, iframe y récord en `index.html`, y su nombre en `JUEGOS` de `sw.js` (funcionar sin internet) subiendo `CACHE`.
Los niveles de Atasco salen de `node tools/atasco-niveles.cjs` (unos 8 minutos).

En `familia/` están los juegos sencillos con fotos: 18 juegos, tres modos (fácil, medio y difícil) y 10 niveles por modo. `datos.js` tiene el contenido (nombres, refranes, fotos…), `motor.js` lo común, `juegos.js` y `juegos2.js` los juegos e `inicio.js` la portada y los ajustes. Los niveles de Atasco salen de `node familia/niveles-atasco.cjs`.
Las fotos de `familia/img/` están hechas con IA: no hay ninguna persona real ni fotos de la familia, y no deben subirse aquí.
Si se cambia una foto ya publicada, hay que subir el número de `CACHE` en `familia/sw.js`.
