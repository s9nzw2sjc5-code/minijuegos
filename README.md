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

## Perfiles y progreso (`meta/`)

Cada persona puede tener un perfil en el móvil, con nivel, monedas y estadísticas. No hay cuentas ni nada en la nube. Las partidas y los récords de los juegos son comunes a todos los perfiles. Dan progreso **Tuberías** (cada nivel nuevo) y **Tetris** (cada partida de 5 líneas o más); los demás juegos no saben que existe.

- `reglas.js`: solo cálculos (curva de niveles, premios, límite diario, topes y juegos que podrán dar progreso). Se ajusta en `AJUSTES` y `JUEGOS`.
- `catalogo.js`: los logros (`LOGROS`) y lo que vende la tienda (`TIENDA`), con condiciones, premios y precios. Los nombres internos no se cambian: son lo que queda guardado.
- `dibujos.js` y `vitrina.js`: los dibujos en SVG, y las pestañas Logros y Tienda del Perfil.
- `almacen.js`: lee, valida y guarda; también el formato de las copias. Solo puede escribir en sus tres tipos de clave y nunca borra.
- `motor.js`: la única puerta para cambiar un perfil. Cada operación relee, comprueba y guarda de una vez, con un cerrojo entre pestañas (`navigator.locks`); si no lo hay, vuelve a poner lo que otra pestaña haya pisado.
- `puente.js`: lo único que carga un juego. En el juego, `avisa()` cuenta a la portada qué ha pasado; en la portada, `escucha()` comprueba de qué marco viene y qué dice, y se lo pasa al motor. Un aviso con campos de más (por ejemplo, XP o monedas) se rechaza. Si falta o falla, el juego sigue igual.
- `portada.js`: el botón y la pantalla de Perfil. Si algo de `meta/` falla, el botón no aparece y la portada sigue igual.

Avisos: `{app, v, tipo:'nivel', nivel}` y `{app, v, tipo:'partida', ref, puntos, lineas}`. El premio es para el perfil activo al terminar. `ref` es el nombre de la partida: Tetris lo guarda como `id` dentro de `saveTetris`, para que la misma partida abierta en dos pestañas cuente una vez. El récord que se premia es el del juego, único para todos los perfiles, y cada nivel de Tuberías se premia una sola vez entre todos.

Para conectar otro juego: añadirlo a `JUEGOS` en `reglas.js`, cargar `meta/puente.js` y llamar a `avisa()` en su único final, siempre dentro de un `try`.

Claves: `minijuegos:meta:v1:perfiles` (`{v, activo, ids}`) y `minijuegos:meta:v1:perfil:<id>`, un documento por perfil:

| Campo | Qué es |
| --- | --- |
| `v`, `id`, `alias`, `avatar`, `creado` | versión del formato y datos del perfil |
| `xp`, `monedas` | saldo; tiene que coincidir con `mov` o el perfil se da por dañado |
| `hechos`, `marcas` | nivel más alto premiado y mejor puntuación, por juego, desde que existe el perfil |
| `hoy` | partidas premiadas hoy por juego, para el límite diario |
| `est` | partidas por juego y récords mejorados |
| `mov` | últimos 200 movimientos; los anteriores se suman en `base` |
| `ids` | últimos 600 avisos aplicados, para no contar ninguno dos veces |

Lo dañado o de una versión más nueva no se pisa nunca solo. El primer récord registrado y los empates no se premian; los récords antiguos, tampoco.

Logros y tienda: `logros` y `compras` guardan `{nombre: fecha}`, y `puesto` es `{marco, fondo}`. Un perfil sin esos campos vale igual. Un logro se guarda a la vez que la partida o la compra que lo consigue, y una sola vez. Lo que un perfil ya cumplía de antes queda conseguido sin premio. Comprar comprueba saldo y propiedad en el mismo guardado, y queda como movimiento con monedas en negativo. Todo lo que se vende es adorno del Perfil.

Lo común a todos los perfiles va en `minijuegos:meta:v1:global`: `{v, marcas:{tetris}, hechos:{tuberias}}`, el récord de cada juego y el nivel más alto premiado. Al estrenarse parte del récord que ya tuviera el juego (`bsTetris`), que se lee una vez y nunca se escribe. Manda lo más alto entre esta clave y lo que consta en los perfiles, así que un corte entre los dos guardados no deja cobrar dos veces. Las `marcas` de cada perfil son solo estadística.

Pruebas, sin instalar nada (Node 22 y Chrome; si no lo encuentra, `CHROME=/ruta`): `node --test tests/*.test.cjs`. `node tests/intactos.cjs` comprueba que, respecto a la versión auditada, solo han cambiado los juegos conectados.

En `familia/` están los juegos sencillos con fotos: 21 juegos, cuatro modos (fácil, medio, difícil y experto) y 10 niveles por modo. `datos.js` tiene el contenido (nombres, refranes, fotos…), `motor.js` lo común, `juegos.js`, `juegos2.js`, `juegos3.js` y `juegos4.js` (En movimiento) los juegos, `escenas.js` los escenarios de Busca y coloca (lo escribe un generador), `dibujos.js` las escenas dibujadas de Las diferencias, `fotos.js` sus fotos con cambios, `portada.js` los dibujos de la portada e `inicio.js` la portada y los ajustes. Los niveles de Atasco salen de `node familia/niveles-atasco.cjs`.
Cada grupo de juegos tiene su color (`data-s` en `familia/index.html`). Los puzzles son paisajes (`img/pa-*.webp`, autores en `familia/CREDITOS.md`); las piezas de cada nivel están en `PIEZAS`, en `juegos.js`.
Las demás fotos de `familia/img/` están hechas con IA: no hay ninguna persona real ni fotos de la familia, y no deben subirse aquí.
Si se cambia una foto ya publicada, hay que subir el número de `CACHE` en `familia/sw.js`.

Los escenarios (`familia/img/s-*`, y `z-*` para sus iconos) están hechos con modelos y fotos de [Poly Haven](https://polyhaven.com) (CC0). Los billetes son las imágenes oficiales del BCE, con «SPECIMEN».

En `.claude/skills/` hay guías de diseño y animación que lee Claude; los juegos no las usan. Origen, licencias y cómo quitarlas: `.claude/skills-externas/README.md`.
