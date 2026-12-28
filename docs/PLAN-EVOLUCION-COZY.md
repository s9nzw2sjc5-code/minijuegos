# Especificación técnica y plan de evolución — Minijuegos Cozy

**Estado:** propuesta aprobada para planificación; todavía no implementada.  
**Ámbito:** exclusivamente el repositorio `s9nzw2sjc5-code/minijuegos`.  
**Rama de documentación:** `docs/cozy-progression-plan`.

## 1. Decisiones de producto confirmadas

- **Identidad:** plataforma cozy, tranquila, amable y centrada en jugar, descubrir y coleccionar.
- **Prioridad:** progresión, recompensas y logros.
- **Jugadores:** perfiles locales en el dispositivo; no se exige registro, correo ni contraseña.
- **Monedas:** sirven para comprar cosméticos y desbloqueos de contenido. No compran ventajas competitivas ni permiten pagar para ganar.
- **Aldea:** continúa siendo un juego independiente, con su propia partida y progresión. No será el centro ni el contenedor del metajuego.
- **CASA:** queda completamente fuera del alcance. No compartir usuarios, datos, Firebase, autenticación, código, configuración ni dependencias con CASA.

## 2. Objetivo

Añadir una capa de metaprogresión común a los minijuegos compatibles: perfil local, XP, niveles, monedas, logros, colecciones y retos. Cada juego conserva sus reglas, partidas, récords y guardados actuales.

La progresión general debe ser una capa adicional y desacoplada: si el motor de recompensas falla o no está disponible, el juego debe seguir funcionando y guardando su partida como hasta ahora.

## 3. Estado actual observado

El proyecto es una web estática publicada mediante GitHub Pages, construida principalmente con HTML, CSS y JavaScript sin framework. La portada `index.html` carga cada juego en un iframe. Los juegos guardan récords y partidas en `localStorage`; el README documenta, entre otras, las claves de Aldea y los dos modos de Granjita.

Hay un service worker (`sw.js`) para uso sin conexión. Algunos juegos comparten utilidades, mientras que Aldea y Granjita tienen sus propios ficheros y sistemas de guardado.

**Consecuencia técnica:** el primer lanzamiento debe seguir siendo local-first y offline-first. No introducir backend ni autenticación en esta etapa.

## 4. Principios no negociables

1. No perder ni sobrescribir partidas, récords, preferencias o ajustes existentes.
2. No cambiar la economía ni el balance interno de Aldea o Granjita para hacerlos depender del metajuego.
3. No dar XP por abrir una página, cargar un iframe o pulsar repetidamente un botón.
4. Recompensar resultados verificables: completar una partida, superar un récord o completar un objetivo definido.
5. Evitar recompensas repetibles sin límite por la misma acción trivial.
6. No penalizar ausencias: sin rachas obligatorias, caducidad de monedas ni pérdida de progreso.
7. Respetar la opción de sonido, vibración y las preferencias existentes.
8. La capa nueva no debe bloquear el funcionamiento de los juegos si el almacenamiento falla o está lleno.

## 5. Arquitectura propuesta

Mantener JavaScript nativo y añadir un módulo común independiente de los juegos:

```text
core/
  profile-store.js       # Perfiles locales y selección del jugador
  progression.js         # XP, niveles y cálculo de progreso
  wallet.js              # Monedas, saldo y transacciones
  rewards.js             # Reglas y concesión idempotente
  achievements.js        # Catálogo y desbloqueo de logros
  quests.js              # Retos diarios/semanales (fase posterior)
  game-events.js         # Contrato y validación de eventos de juego
  storage.js             # Acceso, versión, migración y recuperación
  catalog.js             # Catálogo de juegos, recompensas y cosméticos
profile/
  index.html             # Perfil, progreso, logros e inventario
shop/
  index.html             # Tienda de cosméticos y desbloqueos
```

Los nombres y rutas son orientativos: antes de crear ficheros, comprobar el árbol real y adaptar la organización a los patrones ya presentes.

### Flujo de eventos

1. El jugador selecciona un perfil local desde la portada.
2. Abre un juego; la portada conoce el perfil activo.
3. Al completar una acción relevante, el juego emite un evento estructurado al módulo de progresión.
4. El módulo valida tipo, juego, resultado, límites y clave de idempotencia.
5. Se registra una transacción y se actualizan XP, monedas y logros.
6. El juego muestra un feedback discreto, sin interrumpir innecesariamente la partida.

Para los iframes del mismo origen se puede utilizar `postMessage` con comprobación estricta de `event.origin`, `event.source` y un esquema de mensaje versionado. No aceptar mensajes de orígenes externos ni confiar en importes de XP o monedas enviados por el juego: el motor central determina las recompensas según el catálogo.

Contrato conceptual de evento:

```js
{
  schemaVersion: 1,
  eventId: "identificador-unico",
  profileId: "perfil-local",
  gameId: "bloques",
  type: "game_completed",
  occurredAt: 0,
  payload: {
    result: "win",
    score: 1200,
    level: 4
  }
}
```

El contrato es una guía, no una API ya existente. Los campos concretos se ajustarán a cada juego y nunca se aceptarán como autoridad los campos de recompensa enviados por el iframe.

## 6. Modelo de datos local

Usar claves namespaced para no colisionar con las claves antiguas:

- `mj:meta:v1:profiles`
- `mj:meta:v1:activeProfileId`
- `mj:meta:v1:profile:<profileId>`
- `mj:meta:v1:ledger:<profileId>`
- `mj:meta:v1:settings`

Perfil conceptual:

```js
{
  schemaVersion: 1,
  id: "uuid-local",
  displayName: "Explorador",
  avatarId: "fox",
  createdAt: 0,
  xp: 0,
  coins: 0,
  unlockedItems: [],
  ownedCosmetics: [],
  achievements: {},
  stats: {
    gamesPlayed: 0,
    gamesCompleted: 0,
    recordsImproved: 0
  }
}
```

### Perfiles

- Permitir crear, renombrar, seleccionar y borrar perfiles desde el propio dispositivo.
- Eliminar un perfil requiere confirmación clara y explicar que sus datos locales se perderán.
- Mantener un perfil inicial sencillo para no obligar a configurar nada.
- El perfil activo se conserva al recargar la web.
- Los perfiles comparten el mismo dispositivo y navegador; no se promete sincronización entre dispositivos.
- No guardar datos personales innecesarios. El nombre visible es un alias elegido por el jugador.

### Registro de transacciones

Cada concesión o gasto debe quedar registrado en un ledger append-only con `transactionId`, `profileId`, `type`, `reason`, `amount`, `createdAt` y `sourceEventId`. Evitar aplicar dos veces el mismo evento. El saldo del perfil debe poder reconciliarse con las transacciones.

### Persistencia y límites

- Envolver todas las operaciones de almacenamiento en `try/catch`.
- Guardar de forma atómica cuando sea posible: preparar el nuevo estado, validar y sustituir la clave.
- Mantener copias/migraciones versionadas antes de modificar estructuras.
- Si `localStorage` no está disponible, mostrar aviso y permitir jugar sin metaprogresión.
- No introducir datos de perfil en claves de guardado de Aldea o Granjita.

## 7. Economía y progresión inicial

Los valores siguientes son parámetros iniciales para probar, no balance definitivo:

| Acción | XP orientativa | Monedas orientativas |
|---|---:|---:|
| Completar una partida válida | 10 | 2 |
| Ganar o superar el objetivo del juego | +5 | +1 |
| Mejorar récord personal | +20 | +5 |
| Primer logro de una categoría | Según logro | Según logro |

- No conceder XP por iniciar un juego o por eventos de carga.
- El evento de finalización debe ser emitido una sola vez por partida.
- Aplicar límites por tipo de recompensa y perfil, y recompensas decrecientes o no repetibles cuando una acción pueda farmearse.
- Los logros únicos conceden su recompensa una sola vez.
- Las cantidades deben residir en un catálogo central y ser ajustables sin editar cada juego.

### Niveles

Crear una función pura y testeable `getLevelFromXp(xp)` y otra `getXpForNextLevel(level)`. Usar una curva progresiva suave, editable desde configuración. No fijar XP dentro de cada juego.

### Monedas, cosméticos y desbloqueos

- Tienda con precio visible y confirmación antes de gastar.
- Cosméticos: avatares, marcos, fondos, temas, elementos decorativos e insignias visuales.
- Desbloqueos: contenido opcional, modos o paquetes adicionales cuando el juego los admita.
- Ningún objeto comprado debe alterar velocidad, dificultad, puntuación o probabilidad de ganar.
- Evitar ventas aleatorias, cajas de botín y compras con dinero real.
- Comprobar saldo y propiedad en una única operación lógica para evitar compras duplicadas.

## 8. Logros y colecciones

Categorías iniciales:
- **Explorador:** probar juegos diferentes.
- **Habilidoso:** superar marcas personales.
- **Constante:** completar objetivos variados sin exigir días consecutivos.
- **Coleccionista:** reunir cosméticos.
- **Maestro de juegos:** hitos específicos por juego.

Cada logro tendrá identificador estable, nombre, descripción, icono, condición, rareza opcional y recompensa. La condición se evalúa en el motor central y el logro es idempotente.

## 9. Relación con los juegos existentes

- **Aldea:** completamente independiente. Mantener sus claves, modos, capítulos, lugares, vecinos, oficios y copias. No conceder recompensas de metaprogresión en la primera integración salvo que se apruebe expresamente más adelante; no usar su estado interno para modificar el perfil.
- **Granjita:** mantener los guardados actuales de modo relajado y valle. Integrar eventos de forma no invasiva cuando se conozcan bien sus condiciones de finalización.
- **Juegos clásicos y familiares:** integrar uno a uno, empezando por los que tengan un evento de final de partida claro y récord verificable.
- **Récords:** mantener las claves actuales como fuente del récord del juego. El perfil puede mantener estadísticas agregadas separadas, sin migrar ni renombrar esas claves.

## 10. Migración y compatibilidad

La primera versión no debe mover ni borrar las claves antiguas. La metaprogresión comienza en cero y convive con los guardados actuales.

Si posteriormente se decide importar récords antiguos:
1. Leer las claves antiguas en modo solo lectura.
2. Crear una marca de migración por perfil y por versión.
3. Importar únicamente estadísticas verificables.
4. No convertir automáticamente récords históricos en grandes cantidades de monedas.
5. Comprobar que la operación repetida no duplique XP ni recompensas.

## 11. Experiencia de usuario

Navegación propuesta:
- **Inicio:** saludo, perfil activo, nivel, XP y acceso a los mundos/juegos.
- **Jugar:** catálogo actual, conservando las tarjetas y accesos existentes.
- **Perfil:** progreso, estadísticas, logros y colecciones.
- **Tienda:** cosméticos y desbloqueos.
- **Retos:** se añade en una fase posterior.

Dirección visual:
- Paleta suave y cálida, fondos claros, verdes naturales, crema y tonos tierra.
- Ilustraciones y microanimaciones contenidas; evitar exceso de estímulos.
- Feedback corto al conseguir XP o un logro, con opción de reducir/ocultar animaciones.
- Diseño mobile-first y accesible: objetivos táctiles grandes, contraste suficiente, foco visible y respeto a `prefers-reduced-motion`.

## 12. Plan de implementación por fases

### Fase 0 — Auditoría y pruebas de seguridad de datos
- Inventariar claves de almacenamiento por juego.
- Identificar el punto exacto de finalización y récord de cada juego candidato.
- Verificar service workers, cachés y navegación actual.
- Crear pruebas/manuales de regresión para Aldea, Granjita y juegos existentes.
- No modificar todavía las partidas.

**Salida:** mapa de integración y lista de eventos seguros por juego.

### Fase 1 — Núcleo local de perfiles y progresión
- Implementar almacenamiento namespaced y versionado.
- Crear perfiles locales y selector de perfil.
- Implementar XP, niveles, monedas y ledger.
- Añadir pruebas unitarias a funciones puras y operaciones idempotentes.
- Añadir una pantalla de perfil mínima.

**Criterio de aceptación:** crear dos perfiles en un dispositivo produce progresos separados; recargar conserva ambos; las partidas antiguas siguen intactas.

### Fase 2 — Integración piloto
- Elegir uno o dos juegos sencillos con final de partida inequívoco.
- Añadir el puente de eventos con origen y esquema validados.
- Determinar recompensas desde el motor central.
- Evitar doble concesión al reintentar o recargar.
- Probar modo offline y almacenamiento no disponible.

**Criterio de aceptación:** una partida válida concede una única recompensa; abrir, pausar o recargar no concede nada.

### Fase 3 — Logros, inventario y tienda
- Añadir catálogo de logros.
- Crear inventario de cosméticos.
- Implementar tienda con confirmación y ledger de gastos.
- Añadir estadísticas generales y por juego.

**Criterio de aceptación:** los logros únicos no se duplican; una compra no puede dejar saldo negativo ni duplicar el objeto.

### Fase 4 — Integración gradual del catálogo
- Integrar juegos clásicos y familiares individualmente.
- Integrar Granjita tras verificar los eventos de sus dos modos.
- Mantener Aldea aislada de la metaprogresión en esta etapa.
- Actualizar el service worker y su versión de caché al añadir nuevos recursos.

**Criterio de aceptación:** cada juego sigue funcionando por separado y en iframe; no hay pérdida de partidas ni errores de navegación.

### Fase 5 — Retos y pulido cozy
- Añadir retos diarios/semanales sin rachas punitivas.
- Añadir eventos estacionales opcionales.
- Mejorar animaciones, sonidos, accesibilidad y diseño responsive.
- Añadir exportación/importación local de copia de seguridad antes de considerar sincronización en nube.

**Criterio de aceptación:** los retos no requieren conexión permanente, no penalizan ausencias y pueden reiniciarse con reglas horarias documentadas.

## 13. Pruebas obligatorias

- Dos o más perfiles con XP, monedas e inventarios independientes.
- Recarga, cierre y reapertura de la aplicación.
- Doble envío del mismo evento.
- Evento mal formado, de juego desconocido o de origen externo.
- Almacenamiento lleno, bloqueado o con JSON corrupto.
- Compra con saldo exacto, saldo insuficiente y doble pulsación.
- Logro repetido y récord no mejorado.
- Navegación atrás/adelante y apertura/cierre de iframes.
- Modo avión y actualización del service worker.
- Regresión de todas las claves actuales de Aldea y Granjita.

## 14. Fuera de alcance de esta evolución

- Cualquier integración con CASA.
- Firebase, Firestore, cuentas online o autenticación.
- Sincronización entre dispositivos.
- Multijugador online o clasificaciones globales.
- Monetización, anuncios, micropagos o cajas aleatorias.
- Reescritura completa de Aldea o Granjita.
- Cambios de reglas o dificultad de los juegos sin una fase específica de diseño.

## 15. Orden de trabajo recomendado

1. Completar la auditoría de almacenamiento y puntos de finalización.
2. Diseñar y probar el esquema local versionado.
3. Implementar perfiles y motor de progresión sin tocar los juegos.
4. Integrar un juego piloto.
5. Validar el comportamiento y solo entonces ampliar al resto.

**Regla de cambios:** trabajar en ramas pequeñas, commits acotados y pruebas de regresión. No modificar configuración, secretos o repositorios ajenos. La rama de esta especificación contiene únicamente documentación; la implementación debe comenzar en una rama de trabajo separada.
