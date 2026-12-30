# Propuesta pendiente · Granjita

El modo relajado avanza con el reloj. El valle tiene días y energía. Los dos guardan en claves independientes y pueden reabrirse en distintas pestañas. El nivel visible de portada se vuelve a escribir al guardar cualquier modo. Tomarlo como historial de premios permitiría repetir un premio al cambiar de modo o restaurar una partida.

## Primer cambio propuesto

Un marco de girasoles en Perfil al alcanzar por primera vez el nivel 3 en cualquiera de los dos modos. Sin monedas, XP, plazos, tareas, rachas ni beneficios en la granja. Mostrar el desbloqueo solo al volver al menú. El jugador decide si equipa el marco.

Antes de programarlo hay que decidir si una granja compartida desbloquea el marco para todos o para el perfil activo en el momento del logro, y qué hacer con quienes ya habían llegado al nivel 3. Propongo concederlo a todos los perfiles locales al detectar cualquier partida válida de nivel 3 o superior, también a los anteriores. La granja seguiría funcionando sin perfiles.

## Verificación antes de integrar

- Leer en la portada las dos partidas guardadas. No modificar la simulación, los temporizadores ni las claves de la granja.
- Hacer la concesión idempotente por perfil en el motor, con la misma exclusión mutua que las compras. No conceder nada con datos inválidos.
- Probar dos pestañas, un cambio de perfil, cambio de modo, reloj adelantado, partidas antiguas, cuota agotada, recuperación de copia y uso sin conexión. Comparar ambos guardados byte a byte antes y después de abrir Perfil.
- Comprobar que el marco viaja en las copias y que se puede retirar. Mantener Aldea fuera de la progresión.
