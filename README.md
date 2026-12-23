# Minijuegos

Minijuegos tranquilos para el móvil: Granja, Bloques, Colores, Líneas, Caminos, Hilos, Tuberías, Atasco, Solitario, 2048 y Tetris.
Se publica con GitHub Pages. Los récords se guardan solo en el navegador de cada móvil.

Cada juego es un `.html`; `comun.css` y `comun.js` los comparten Hilos, Tuberías, Atasco, Solitario y Granja.
Para añadir un juego: tarjeta, iframe y récord en `index.html`, y su nombre en `JUEGOS` de `sw.js` (funcionar sin internet) subiendo `CACHE`.
Los niveles de Atasco salen de `node tools/atasco-niveles.cjs` (unos 8 minutos).

En `familia/` están los juegos sencillos con fotos (¿Qué es?, Parejas, Paso a paso, Cada cosa a su sitio, Busca, Puzzle, Colores y ¿Dónde está?).
Las fotos de `familia/img/` están hechas con IA: no hay ninguna persona real ni fotos de la familia, y no deben subirse aquí.
Si se cambia una foto ya publicada, hay que subir el número de `CACHE` en `familia/sw.js`.
