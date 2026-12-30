# Cierre de la Fase 2

María autorizó el cierre el 28 de diciembre de 2026. La Fase 2 queda **validada**, sin publicar y sin merge.

- **Rama:** `feature/cozy-progression-validation`
- **Commit:** `1541027aff3a86ff183931069853b702c0c59185`, el mismo del informe final de validación.
- **Ramas que se conservan:** `feature/cozy-progression-core` (`81b8811`), `feature/cozy-progression-phase2` (`7de3e7c`) y la de validación.

## Pruebas repetidas en el cierre

- 67 de las 68 pasaron a la primera. La otra, «dos pestañas, cambio de perfil a medias», falla unas veces sí y otras no.
- **El fallo estaba en la prueba, no en los premios.** Exigía que el récord global fuera igual que `bsTetris`. Tetris guarda su récord en la memoria de cada pestaña y se queda el de la última que escribe, así que con dos partidas a la vez `bsTetris` puede quedar por debajo del mejor. Eso ya pasaba en la versión publicada. El récord global sí se queda con el mejor.
- La prueba se ha corregido en la rama de la Fase 3. El código de la Fase 2 no se ha tocado.
- Prueba en iPhone: satisfactoria, hecha por María.
- Aldea, Granjita, Familia y los otros siete juegos: 0 archivos cambiados. De los once juegos, solo Tuberías y Tetris están conectados.

## Decisiones funcionales

1. El récord de Tetris es único para todos los perfiles. Solo se premia superarlo: ni el primero ni los empates.
2. Cobra el perfil activo al terminar la partida.
3. Los niveles de Tuberías son compartidos y cada uno se premia una vez entre todos.
4. Una partida de Tetris con menos de 5 líneas no tiene premio. Si bate el récord, el récord sube.
5. Límite diario por juego y perfil: 5 partidas enteras, 5 a la mitad y después nada.
6. No se premian récords anteriores a los perfiles.

## Decisiones técnicas

1. Los juegos solo avisan de lo ocurrido. El motor decide el premio.
2. Cada perfil es un solo documento, `minijuegos:meta:v1:perfil:<id>`, y el premio entra entero o no entra.
3. Lo común va en `minijuegos:meta:v1:global`. Manda el valor más alto entre esa clave y los perfiles.
4. Las claves de los juegos no se escriben nunca desde `meta/`.
5. Si `meta/` falla o no está, los juegos siguen igual.
