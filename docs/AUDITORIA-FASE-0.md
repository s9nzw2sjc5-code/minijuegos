# Fase 0 · Auditoría técnica para la progresión cozy

- **Fecha:** 28-dic-2026.
- **Versión auditada:** `a314bfd`, caché `minijuegos-v38`. Es la punta de `claude/project-thread-vdekmo`, la rama por defecto y la que figura como publicada. La configuración de GitHub Pages no se ha podido consultar desde aquí.
- **Especificación:** [`PLAN-EVOLUCION-COZY.md`](PLAN-EVOLUCION-COZY.md).
- **Alcance:** solo lectura. No se ha cambiado ningún juego, ni la portada, ni `sw.js`.

Marcas usadas: **[probado]** se ha ejecutado en Chromium simulando un iPhone 13; **[código]** se ha leído en el código, sin ejecutarlo; **[estimado]** es un cálculo. Nada se ha probado en un iPhone real.

## 1. Conclusiones

1. El plan es viable sin reescribir nada y sin tocar los guardados actuales.
2. Cuatro puntos del plan hay que adaptarlos al código real:
   - `profile/index.html` y `shop/index.html` **romperían la portada sin conexión** (apartado 5).
   - Un registro de movimientos que crece sin límite acabaría **impidiendo guardar a los juegos**, Aldea incluida, y sin avisar (R1).
   - Perfil y registro en claves separadas pueden quedar descuadrados. Deben ir en una sola clave (R4).
   - El récord no sirve como señal tal cual: se reescribe decenas de veces en cada partida (R3).
3. Piloto recomendado: **Tuberías** (juego de niveles) y **Tetris** (juego de puntos).
4. Aldea queda fuera por completo. Granjita no se toca hasta la Fase 4.
5. Hay cuatro decisiones pendientes de aprobación (apartado 10).

## 2. Estructura actual

Web estática, sin framework, sin compilación, sin `package.json`, **sin pruebas automáticas y sin integración continua**.

| Pieza | Qué es |
|---|---|
| `index.html` | Portada: tarjetas, un iframe por juego, récords y botón de sonido |
| `sw.js` | Uso sin conexión de la portada y los 11 juegos |
| `bloques`, `2048`, `tetris`, `colores`, `lineas`, `caminos` (`.html`) | Un archivo por juego, con su propio `LS` (envoltorio de `localStorage`) |
| `hilos`, `tuberias`, `atasco` (`.html`) | Comparten `comun.js` y `comun.css`, incluida la ventana de premio `premio()` |
| `fx.js` | Sonido, vibración y chispas; lo usan todos menos Granjita |
| `aldea.html` y `aldea*.js` | Aldea |
| `granjita.html` y `granjita*.js` | Granjita |
| `familia/` | 21 juegos aparte, con su portada, su `sw.js` y sus claves `fam-*`. La portada principal no los enlaza ni usan iframes |
| `tools/` | Generador de niveles de Atasco |

### Iframes

- Cada juego se carga la primera vez que se abre y **ya no se descarga**: al volver al menú queda oculto. Tras abrir tres juegos siguen vivos los tres **[probado]**.
- La portada solo envía `postMessage('pause','*')`. No escucha ningún mensaje **[código]**.
- Los juegos comparan `e.data==='pause'` de forma estricta, así que un mensaje nuevo con forma de objeto no les afecta. Tetris lo recibe sin errores **[probado]**.
- Desde la portada, un mensaje del iframe trae el mismo origen y su `event.source` identifica qué juego lo envía **[probado]**.
- El botón de volver usa `history.pushState`. Abrir y volver tres veces seguidas deja la portada bien **[probado]**.
- La portada relee los récords solo al cerrar un juego.

## 3. Inventario de claves de `localStorage`

Regla para todas: **ni borrar, ni renombrar, ni escribir desde la progresión**.

### Juegos clásicos

| Juego | Partida en curso | Récord o nivel | Otras |
|---|---|---|---|
| Bloques | `bloques-save` | `bloques-best` | |
| 2048 | `save2048` | `bs2048` | `gano2048` (ya llegó a 2048 en esta partida) |
| Tetris | `saveTetris` | `bsTetris` | |
| Colores | `saveColores` | `colLevel`, `bsColores` | `colStars<N>`, una por nivel superado |
| Líneas | `saveLineas` | `bsLineas` | `speedLineas` |
| Caminos | `saveCaminos` | `bsCaminos`, `caminosRec_<ciudad>` | `caminosCiudad`, `caminosParar`, `speedCaminos` |
| Hilos | `saveHilos` | `hilosNivel` | `hilosVisto` |
| Tuberías | `saveTubos` | `tubosNivel` | `tubosVisto` |
| Atasco | `saveAtasco` | `atascoNivel` | `atascoVisto` |
| Todos menos Granjita | | | `sonidoJuegos` |

Los prefijos no siguen una norma: Tuberías usa `tubos*`, no `tuberias*`.

### Aldea

La isla no lleva sufijo. Los otros cuatro lugares añaden `_rio`, `_archi`, `_sierra` o `_costa`.

| Clave | Contenido |
|---|---|
| `aldeaCap<sufijo>` | Partida en modo historia |
| `aldeaLib<sufijo>` | Partida en modo libre |
| `aldeaCopias<sufijo>` | Hasta 3 copias completas, una por estación |
| `aldeaCap<sufijo>Antes`, `aldeaLib<sufijo>Antes` | Aldea anterior, con sus copias dentro. **No está en el README** |
| `aldeaModo`, `aldeaLugar`, `aldeaPlegado` | Dónde estaba y ajuste de pantalla |
| `bsAldea` | Máximo de vecinos, para la portada |

### Granjita

| Clave | Contenido |
|---|---|
| `granjitaSave` | Partida en modo relajado |
| `granjitaValle` | Partida en modo valle |
| `granjitaModo`, `granjitaSon` | Modo activo y sonido propio |
| `bsGranjita` | Nivel del **último modo guardado**, no el máximo |

`bsGranjita` puede bajar: con un nivel 9 en valle pasa a 1 al abrir relajado **[probado]**. No se pierde ninguna partida, solo cambia el número de la portada. No sirve como récord.

### `familia/`

`fam-ajustes`, `fam-modo`, `fam-niv-<modo>-<juego>`, `fam-niv-<juego>` (versión antigua, se lee para migrar), `fam-visto` y `fam-hoy`.

### Claves de juegos retirados

Pueden seguir en los móviles: `saveGranja`, `bsGranja`, `sonidoGranja`, `saveSolitario` y `bsSolitario`. No se tocan ni se reutilizan sus nombres.

## 4. Dónde termina cada partida y dónde cambia el récord

| Juego | Final real | Récord o nivel | ¿Una sola vez por partida? |
|---|---|---|---|
| **Tuberías** | `comprobar()`, `tuberias.html:38` | sube `tubosNivel` ahí mismo | **Sí [probado]** |
| **Hilos** | `comprobar()`, `hilos.html:78` | sube `hilosNivel` ahí mismo | **Sí [probado]** |
| Atasco | `gana()`, `atasco.html:29` | sube `atascoNivel` ahí mismo | Sí **[código]**, pero se gana solo con pistas, que son ilimitadas **[probado]** |
| Colores | `win()`, `colores.html:241` | `colLevel` y `bsColores` ahí mismo | Sí **[código]** |
| **Tetris** | `endGame()`, `tetris.html:112` | en `draw()`, durante la partida | Sí **[código]** |
| Líneas | `end()`, `lineas.html:196` | en `arrive()`, durante la partida | Sí **[código]** |
| Caminos | `end()`, `caminos.html:258` | en `punto()`, `caminos.html:250`, durante la partida | Sí **[código]**. «Empezar otra ciudad» abandona sin pasar por aquí |
| 2048 | `stats()`, `2048.html:110`, cuando no hay movimientos | en `stats()`, en cada jugada | **No**: «Deshacer» revive la partida. Tres finales seguidos **[probado]** |
| Bloques | `checkOver()`, `bloques.html:194` | en `place()`, durante la partida | **No**: «Seguir» permite hasta tres finales **[probado]** |

En Tuberías, Hilos, Atasco y Colores el nivel ya queda sumado y guardado en el momento de ganar. En Atasco se ha recargado sin pulsar «Siguiente» y no se repite el nivel **[probado]**. Por eso el número de nivel es un identificador natural.

**No son finales válidos:** abrir o cargar el iframe, «Nueva partida», «Reiniciar», pausar, restaurar una partida ni cambiar de ciudad.

### Aldea

Fuera de la integración. No se añade ningún script ni aviso, y no figurará en el catálogo, así que cualquier evento con ese nombre se rechazará.

### Granjita: candidatos para la Fase 4

Solo se anotan; no se propone tocar nada ahora **[código]**.

- Terminar un capítulo (`capitulo()`, `granjita.js:305`): cada capítulo, una vez por modo.
- Subir de nivel (`xp()`, `granjita.js:38`): identificador por modo y nivel. Una sola llamada puede subir varios.
- Los favores y pedidos se repiten sin fin: necesitarían tope diario o quedarse fuera.
- Sus monedas y experiencia (`din`, `xp`) son internas. No deben mezclarse con las del perfil, tampoco en los nombres que ve la persona.

### `familia/`

Tiene un final común (`fin()` en `motor.js`), pero se diseñó sin puntos ni récords. Se recomienda dejarlo fuera (decisión 3).

## 5. Service worker

- `sw.js` intenta primero la red y, si tarda más de 2,5 s, usa lo guardado. Con todo cacheado, los 11 juegos abren sin conexión **[probado]**.
- **Problema con las rutas del plan.** `sw.js:11` guarda cualquier dirección acabada en `/index.html` con la clave de la portada. Se creó en una copia un `profile/index.html`, se visitó y se cortó la red: **la portada mostraba la página de perfil [probado]**. Lo mismo pasaría con `shop/index.html`.
- **La lista es todo o nada.** Si falta un solo archivo de `LISTA`, la versión nueva no se instala **[probado]**. Habrá que comprobar en las pruebas que todos existen.
- Con mala conexión pueden convivir archivos de dos versiones, porque cada uno decide por su cuenta entre red y caché **[código]**. El mensaje entre juego y portada debe llevar versión y tolerar desajustes.
- `familia/` tiene su propia caché y queda excluida de esta. No se mezclan.

## 6. Riesgos de pérdida o duplicación de datos

| # | Riesgo | Gravedad | Cómo evitarlo |
|---|---|---|---|
| R1 | **Memoria llena.** Todos los guardados comparten unos 5,2 millones de caracteres. Al llenarla, Bloques sigue jugando, **no guarda y no avisa [probado]**. Los demás juegos ignoran el error igual **[código]** | Alta | Tope de tamaño para la progresión; registro compactado; nunca borrar claves ajenas para hacer sitio |
| R2 | **Dirección compartida.** Todas las webs de la misma cuenta en `github.io` comparten origen y memoria. `mj:` es un prefijo muy corto, y comprobar el origen de un mensaje no distingue una web de otra | Alta | Prefijo `minijuegos:meta:v1:`; validar `event.source` contra los iframes propios; prohibido `localStorage.clear()` y recorrer claves ajenas |
| R3 | **Premiar el récord muchas veces.** En una partida se escribió 63 veces en Bloques y 10 en Tetris **[probado]**. Además, al terminar, la clave ya contiene la puntuación nueva | Alta | El motor guarda por perfil su propia marca y compara una vez, al terminar |
| R4 | **Escritura a medias** entre perfil y registro si la app se cierra entre dos guardados | Media | Una sola clave por perfil: XP, monedas, registro y premios dados se guardan de una vez |
| R5 | **Partidas perdidas a propósito.** En Tetris, soltar 12 piezas sin moverlas da 200 puntos y cero líneas **[probado]** | Media | Mínimo de juego real en líneas, no en puntos, y premio decreciente a lo largo del día |
| R6 | **Varios finales por partida** en 2048 y Bloques | Media | Fuera del piloto. Después, identificador de partida en una clave nueva, sin tocar su guardado |
| R7 | **Dos perfiles, una sola partida.** Los guardados son del aparato: si un perfil llega al nivel 20 de Tuberías, el otro continúa en el 21 | Media | Decisión 1 |
| R8 | **Cambiar de perfil con un juego abierto**, porque los iframes siguen vivos | Media | El perfil lo pone la portada, no el juego, y solo se cambia desde el menú |
| R9 | **Guardado ilegible.** Granjita lo trata como si no existiera y lo sobrescribe al guardar **[probado]**. Aldea tampoco lo carga **[probado]** y lo sustituiría al empezar otra **[código]**. Es un riesgo que ya existe hoy | Media | No se cambia en estos juegos. La progresión sí apartará una copia antes de empezar de cero |
| R10 | **Dos ventanas abiertas** escribiendo a la vez | Baja | Releer justo antes de escribir y escuchar `storage` |
| R11 | **Safari y app instalada no comparten datos** en iPhone. Safari puede borrar los de una web tras 7 días sin uso; la app en pantalla de inicio está exenta ([WebKit](https://webkit.org/tracking-prevention/)) | Media | Explicarlo en Perfil y ofrecer copia de seguridad antes de la Fase 5 |
| R12 | **Cierre justo al ganar**, antes de anotar el premio | Baja | Se pierde un premio pequeño, nunca la partida. No compensa complicarlo en el piloto |

**Por qué importa R1.** Una Aldea forzada a 100 vecinos y 120 edificios ocupa unos 30.000 caracteres **[probado]**. Sumando copias y aldea anterior, los cinco lugares podrían rondar 1,2 millones **[estimado]**. Un registro ilimitado, con 30 movimientos diarios de 200 caracteres, sumaría unos 2,2 millones al año por perfil **[estimado]**.

## 7. Arquitectura propuesta

Un solo escritor: la portada. Los juegos solo avisan de lo ocurrido.

```text
juego (iframe) ──aviso──> portada ──> motor ──> una clave por perfil
   sigue guardando            valida quién lo envía,
   sus claves de siempre      qué juego es y si ya se premió
```

### Archivos

Menos piezas que en el plan, con los nombres en español del resto del proyecto. Logros, tienda y retos se añaden en su fase.

```text
meta/
  reglas.js    Funciones puras: niveles, premios, topes y catálogo de juegos
  almacen.js   Leer, validar, versionar y guardar
  motor.js     Aplicar un evento o un gasto una sola vez
  portada.js   Recibir avisos, perfiles y pantalla de Perfil
  puente.js    Lo único que carga un juego: META.fin(...)
tests/
```

- **Perfil y, más adelante, Tienda son vistas dentro de `index.html`**, no páginas sueltas. Así se evita el problema del apartado 5, funciona el gesto de volver y solo escribe un documento.
- Scripts clásicos, como los actuales. Sin dependencias.
- Si `meta/` falla, el juego sigue: `puente.js` nunca lanza errores y no hace nada si el juego se abre suelto.

### Aviso del juego

```js
{ app: 'minijuegos', v: 1, tipo: 'nivel',   nivel: 12 }              // Tuberías
{ app: 'minijuegos', v: 1, tipo: 'partida', puntos: 5400, lineas: 23 } // Tetris
```

El juego **no envía** perfil, nombre del juego, XP ni monedas. La portada deduce el juego por el iframe que habla y decide el premio con `reglas.js`.

### Datos

- `minijuegos:meta:v1:perfiles`: lista de perfiles y cuál está activo.
- `minijuegos:meta:v1:perfil:<id>`: todo lo de ese perfil.

```js
{
  v: 1, id, alias, avatar, creado,
  xp, monedas,
  hechos: { tuberias: 12 },      // último nivel premiado
  marcas: { tetris: 5400 },      // récord propio del perfil
  hoy: { dia: '2026-12-28', tetris: 3 },
  mov: { base: { xp, monedas }, ultimos: [] }  // máximo 200
}
```

- **Sin duplicados.** Los niveles se premian solo si superan el último premiado. Las partidas llevan identificador y se comparan con los últimos movimientos.
- **Cuadre.** `base` más `ultimos` debe dar siempre el saldo. Al pasar de 200, los más antiguos se suman a `base`: se pierde el detalle, no el saldo.
- **Tamaño.** Unos 40.000 caracteres por perfil **[estimado]**.
- **Primera vez.** La marca de Tetris se inicia con `bsTetris`, en solo lectura, al abrir el juego por primera vez con progresión. No se dan monedas por récords antiguos. Una partida ya empezada antes de activarlo puede quedarse sin el premio de récord.
- **Si no se puede guardar.** Aviso discreto y a seguir jugando.

## 8. Piloto

| Juego | Por qué | Cambio previsto |
|---|---|---|
| **Tuberías** | Final único comprobado, nivel como identificador y 3 pistas como máximo | Cargar `puente.js` y una llamada en `comprobar()` |
| **Tetris** | Un único `endGame()` y sin segundas oportunidades. Obliga a resolver récords y partidas regaladas | Cargar `puente.js` y una llamada en `endGame()` |

Entre los dos cubren las dos formas de premiar que usarán casi todos.

Orden posterior: Hilos y Colores; Líneas y Caminos; Atasco, decidiendo qué valen las pistas; 2048 y Bloques, con identificador de partida; Granjita al final.

## 9. Archivos y pruebas

### Archivos

| Fase | Crear | Modificar |
|---|---|---|
| 1 | `meta/reglas.js`, `almacen.js`, `motor.js`, `portada.js`, `tests/` | `index.html` (acceso a Perfil), `sw.js` (lista y caché), `README.md` |
| 2 | `meta/puente.js` | `tuberias.html`, `tetris.html`, `sw.js` |
| 3 | Logros y tienda en `meta/` | `index.html`, `sw.js` |
| 4 | | Un juego por cambio |

No se modifican: `aldea*`, `familia/`, `fx.js`, `comun.js` ni, hasta la Fase 4, `granjita*`.

### Antes de escribir la Fase 1

Fijan el comportamiento actual, para saber si algo se rompe:

1. **Foto de claves.** Cargar un guardado de cada juego, abrir y cerrar la portada y comprobar que las claves siguen idénticas.
2. **Aldea.** Los cinco lugares, los dos modos, las copias y la aldea anterior se cargan igual.
3. **Granjita.** Los dos modos mantienen partidas separadas al alternar.
4. **Los 11 juegos** abren sin errores sueltos, en iframe y sin conexión.
5. **`sw.js`.** Todos los archivos de `LISTA` existen.
6. **Navegación.** Abrir, volver, volver a abrir y gesto atrás.

### Con la Fase 1

- Cálculo de niveles y premios, con valores límite.
- Dos perfiles independientes que se conservan al recargar.
- El mismo evento dos veces da un solo premio.
- Memoria llena, bloqueada y JSON dañado: se puede jugar y no se borra nada.
- El saldo cuadra después de compactar 500 movimientos.

### Con la Fase 2

- Una partida válida da un premio. Abrir, pausar, recargar y reiniciar, ninguno.
- Mensaje mal formado, de otra ventana, de un juego desconocido o de Aldea: ignorado.
- Sin `meta/` disponible, Tuberías y Tetris funcionan igual que hoy.
- Actualización desde `minijuegos-v38` con partidas a medias.
- Repaso manual en un iPhone real, con la app instalada, antes de publicar.

## 10. Decisiones pendientes de aprobación

1. **¿Qué separan los perfiles?** Recomendado: solo XP, monedas, logros y estadísticas; las partidas y récords siguen siendo del aparato. Separar también las partidas obligaría a cambiar cómo guardan los 11 juegos, con más riesgo.
2. **¿Piloto con Tuberías y Tetris?** Bloques, que aparece de ejemplo en el plan, tiene una indicación previa de no tocarse y además admite varios finales. No se integraría sin un sí expreso.
3. **¿`familia/` se queda fuera?** Recomendado: sí. El plan prevé integrar los juegos familiares, pero se diseñaron a propósito sin puntos ni récords.
4. **¿Se aceptan los ajustes técnicos al plan?** Prefijo `minijuegos:meta:v1:`, una sola clave por perfil, registro limitado a 200 movimientos y Perfil dentro de la portada.

## 11. Lo que no se ha comprobado

- iPhone real, Safari y app instalada.
- Partidas reales de Aldea y Granjita: se usaron partidas nuevas o fabricadas.
- Los finales de Líneas, Caminos y Colores se han leído en el código, no jugado hasta el final.
- Qué claves usan otras webs de la misma dirección: quedan fuera del alcance.
- Los juegos de `familia/`, uno a uno.

**Siguiente paso:** aprobación de las decisiones y permiso para empezar la Fase 1 en una rama aparte, sin publicar.
