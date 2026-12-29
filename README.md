# Minijuegos

Minijuegos tranquilos para el móvil: Aldea, Granjita, Bloques, Colores, Líneas, Caminos, Hilos, Tuberías, Atasco, 2048 y Tetris.
Se publica con GitHub Pages. Los récords se guardan solo en el navegador de cada móvil.

Cada juego es un `.html`; `fx.js` (sonidos, vibración y chispas; se callan con la clave `sonidoJuegos`) lo usan todos menos Granjita; `comun.css` y `comun.js` los comparten Hilos, Tuberías y Atasco.
Granjita es la granja cozy en vista isométrica: `granjita-arte.js` (dibujos vectoriales) y `granjita.js` (el juego). `granjita-historia.js` lleva los capítulos y los vecinos. Tiene dos modos con partidas separadas: relajado (`granjitaSave`) y valle, con días, energía y estaciones (`granjitaValle`).
Aldea es un juego de construir un pueblo en una isla: `aldea-arte.js` (dibujos), `aldea-historia.js` (edificios, capítulos y frases), `aldea-lugares.js` (los cinco lugares: terreno, clima, gente y niveles) y `aldea.js` (el juego). Cada lugar guarda su partida (`aldeaCap_rio`, `aldeaCap_archi`…; la isla usa `aldeaCap`). Modos con partidas separadas: historia (`aldeaCap`, con cuatro dificultades en `DIFI`, con sucesos en `suceso()` desde Difícil y copias por estación en `aldeaCopias`) y libre (`aldeaLib`).
En Aldea, «Todos a ayudar» (`E.tod`, `acude()` y `necesita()` en `aldea.js`) manda a cada vecino, viaje a viaje, a lo que más falta hace; los oficios quedan guardados y vuelven al quitarlo. Entre cosas igual de necesarias elige lo parecido a su oficio (`VECI`). Con el botón puesto, los cambios de oficio y casa que piden los vecinos se hacen solos y solo saltan los avisos urgentes. Los leñadores sin árboles plantan a su alcance (`replanta()`), con o sin el botón. «Repartir oficios» (`reparteOf()`) da un puesto fijo a cada uno y se puede deshacer.
Desde Difícil (`vej` en `DIFI`), los vecinos envejecen (`vejez()`): se hacen mayores, trabajan más despacio, enseñan su mejor oficio y mueren 14 días después, con aviso. Los cinco fundadores no envejecen.
Para añadir un juego: tarjeta, iframe y récord en `index.html`, y su nombre en `JUEGOS` de `sw.js` (funcionar sin internet) subiendo `CACHE`.
Las ciudades de Caminos están en `CIUDADES` (`caminos.html`): colores y terreno de cada una en una cuadrícula de 16x22. Bosque, montaña y agua no se quitan; un puente o un túnel cruza de lado a lado. El récord de cada ciudad va en `caminosRec_*` y el mejor de todos, en `bsCaminos`.
Los niveles de Atasco salen de `node tools/atasco-niveles.cjs` (unos 8 minutos).

En `familia/` están los juegos sencillos con fotos: 22 juegos, cuatro modos (fácil, medio, difícil y experto) y 10 niveles por modo. `datos.js` tiene el contenido (nombres, refranes, fotos…), `motor.js` lo común, `juegos.js`, `juegos2.js`, `juegos3.js`, `juegos4.js` (En movimiento) y `juegos5.js` (Sopa de letras) los juegos, `escenas.js` los escenarios de Busca y coloca (lo escribe un generador), `dibujos.js` las escenas dibujadas de Las diferencias, `fotos.js` sus fotos con cambios, `portada.js` los dibujos de la portada e `inicio.js` la portada y los ajustes. Los niveles de Atasco salen de `node familia/niveles-atasco.cjs`.
Cada grupo de juegos tiene su color (`data-s` en `familia/index.html`). Los puzzles son paisajes (`img/pa-*.webp`, autores en `familia/CREDITOS.md`); las piezas de cada nivel están en `PIEZAS`, en `juegos.js`.
Las demás fotos de `familia/img/` están hechas con IA: no hay ninguna persona real ni fotos de la familia, y no deben subirse aquí.
Si se cambia una foto ya publicada, hay que subir el número de `CACHE` en `familia/sw.js`.

Los escenarios (`familia/img/s-*`, y `z-*` para sus iconos) están hechos con modelos y fotos de [Poly Haven](https://polyhaven.com) (CC0). Los billetes son las imágenes oficiales del BCE, con «SPECIMEN».

En `.claude/skills/` hay guías de diseño y animación que lee Claude; los juegos no las usan. Origen, licencias y cómo quitarlas: `.claude/skills-externas/README.md`.
