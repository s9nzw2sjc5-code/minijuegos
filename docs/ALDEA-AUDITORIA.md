# Aldea · diagnóstico de v44

Base f498aad. Prueba reproducible con Python, Playwright y Chromium desde la raíz mediante `python tests/aldea-auditoria.py`. Perfil temporal de navegador, semilla 413, veinte arranques de tres días simulados con vive en pasos de 0,1 s. Sin construir ni jugar los objetivos. Es una prueba de inactividad y no una estimación de dificultad para una jugadora activa.

## Prioridades para continuar

1. **Final antiguo que se pierde al cargar.** En la isla, guardar un final con índice 6, día 50 y Leyenda y llamar a carga devuelve índice 7, fin 0, capT 50 y plazo 24. entra llama a guarda. En consecuencia, basta abrir la partida para perder el final anterior. Hay 12 capítulos en la isla y 6 en cada otro lugar. La continuación debe respetar incluso esa variante antigua.
2. **Tras el final falta una meta narrativa.** revisa omite los capítulos cuando fin vale 1. ui oculta el indicador y quedan los encargos, el carácter, los dilemas y las expediciones. quedan devuelve null correctamente. No conviene extender los arrays originales porque los índices y plazos pertenecen a esas historias. El Diario es accesible en la barra y pausa el reloj de vive.
3. **Los requisitos de equipo o mercado dejarían fuera partidas válidas.** explorar pide ocho vecinos y tres aptos. sale aparta a tres y descuenta víveres. llegan devuelve la partida de exploradores y entrega tesoros. cambiaM exige mercado atendido y existencias, descuenta al salir y carros entrega a los 0,3 días hasta llenar el almacén. Hay amistad a los tres trueques y hermandad a los siete. La historia opcional necesita alternativas para aldeas pequeñas o sin suelo edificable.

## Ciclo y balance

- **Arranque y ayuda.** En Tranquila, al día 3,12 y sin puestos, activar Todos a ayudar o dejarlo apagado dio el mismo resultado en los cinco mapas. Quedaban 5 habitantes, cero camas y 0, 0, 20, 20 y 15 alimentos en isla, río, archipiélago, sierra y costa. acude elige entre obras, tareas marcadas y puestos existentes. No construye por sí solo. reparteOf cambia la asignación fija y ofrece deshacer. No hay evidencia de que falle el reparto por esta prueba.
- **Comida, producción y ánimo.** Sin construir, en Difícil isla y río quedaron cuatro vecinos, sin comida y con ánimo 5. En Leyenda la isla conservó 21 alimentos y cinco vecinos con ánimo 5 por la reserva inicial mayor. comen da prioridad a salud baja. necesita pondera reservas, materiales, encargos y objetivos pendientes. humores suaviza cambios. casas asigna camas y amanece condiciona llegadas a sitio, víveres, ánimo y decretos. La falta de plazas puede frenar nuevas llegadas incluso con excedentes.
- **Estaciones.** est recorre bloques de siete días. La sierra encadena dos inviernos y la costa no tiene invierno, pero exige riego en verano. amanece consume madera por casas habitadas, comprueba frío y aplica pérdidas de alimentos según dificultad. Los tres días iniciales no permiten inferir el balance de un año.
- **Terreno y móvil.** vale comprueba superficie, acceso y orilla. huecoC busca alternativas y aparta recalcula salidas tras una obra. brocha protege el agua y las zonas ocupadas. El reloj sigue al trazar caminos y se pausa con otras obras. No se ha probado que todas las configuraciones de edificios sean transitables. Evitar exigir nuevas construcciones para leer la continuación.
- **Ritmo y riesgos.** hecha recuerda un objetivo aunque luego se gasten existencias. revisa cambia de capítulo, reinicia plazos y guarda. En Leyenda, plazos añade siete días por fallo y permite rendición a la quinta pérdida solo en la isla. Los otros mapas también tienen plazos. suceso depende de la dificultad, dilema procesa efectos diferidos y el carácter condiciona edificios. El final no elimina frío, hambre, envejecimiento, incendios ni decisiones de la simulación. No cambiar estas reglas al entrar o salir de la historia.

## Propuestas aparte, sin aplicar

Estudiar una pista contextual cuando la ayuda no tiene puestos y una previsión de camas, raciones y leña antes del invierno. Medir años completos con estrategias de construcción comparables antes de cambiar consumos, ánimo, muertes, distancias, prioridad de oficios o plazos. Más producción automática también acortaría los capítulos iniciales. Alterar la permanencia del carácter modificaría las cadenas de edificios ya elegidas.

## Segunda parte en la rama local

Abre una historia terminada y toca **Diario → Continuar historia**. Descarga la copia, comprueba el archivo y confirma. Se puede salir por la cruz y volver desde el Diario. Para recuperar el punto anterior, usa la portada recién abierta, sin otros juegos ni pestañas activos, y previsualiza el archivo en Copias de seguridad. La copia se limita a esta aldea en Historia, las copias estacionales y anterior si existen, y la selección del lugar y el modo. No incluye otros juegos ni sustituye una copia integral de todo el dispositivo.

| Lugar | Excursión | Intercambio | Celebración |
| --- | --- | --- | --- |
| Isla | La miga del mapa | El correo de los hornos | Una mesa para Remedios |
| Río | Huellas en el barro | La escuela de la corriente | El día de las dos orillas |
| Archipiélago | La octava luz | Señales en la niebla | La noche de los faroles |
| Sierra | El eco que falta | El paso del burro | La verbena de las cumbres |
| Costa | El mapa inventado | La tinta de la abuela | El atlas de los sueños |

La excursión es un mapa narrativo con dos rutas y una pista. La brújula y el mapa de estrellas pueden ayudar. El segundo capítulo cruza los pueblos y productos del mercado con la amistad existente. La jugadora elige un socio y reconoce su sello. No se usa el inventario ni se gana amistad económica. La elección de fiesta cambia el final y deja faroles o banderines en el centro. La posición de la bandera recuerda la ruta y el color del adorno recuerda la alianza. Las decisiones pueden revisarse una a una al terminar.

El único estado nuevo es el campo opcional `segunda` dentro del guardado habitual, con versión 1, lugar y hasta tres índices binarios en `pasos`. Se guarda cada capítulo resuelto. Las pistas a medio resolver no se guardan. No se toca fin, cap, capT o tar para el viaje. Un final antiguo del nivel 7 de la isla conserva su estado y solo retoma los niveles clásicos 8 a 12 si se solicita expresamente después de descargar copia. Esa ruta clásica sí recupera las reglas originales de dificultad. Los archivos de historia, lugares, trueques, expediciones y sucesos son los de v44.

## Comprobaciones

- `python tests/aldea-auditoria.py` reproduce las veinte aperturas. En la rama nueva el final antiguo devuelve índice 6, fin 1, capT 2 y plazo nulo. El escenario adicional confirma la construcción por ayuda, dos inviernos de sierra con y sin leña y la rendición por plazos de la isla. Para cada lugar comprueba calendario, prórroga, tormenta, camas, llegada, conservación y recuperación de oficios, entrega de un carro y subida de amistad, salida y vuelta de tres vecinos con tesoro, y cierre del último capítulo. Se preparan edificios, ofertas, botín y objetivos sintéticos para aislar las transiciones.
- `python tests/aldea-viajes.py` sirve archivos originales de f498aad y luego los de la rama. Instala el nuevo worker, desconecta la red y abre desde la portada. Prueba las dos alternativas en cada lugar, actualizaciones de guardado, archivo de respaldo, falta de espacio y cambio de decisión. Se usa Chromium con dimensiones de iPhone 13.
- `python tests/movil.py` comprueba también el salto desde v43 y los once accesos. `node tests/intactos.cjs` limita el diff frente a f498aad. `node tools/precarga.cjs --comprobar` verifica las firmas.
- No se han recorrido las cinco campañas de principio a fin ni probado todas las combinaciones de decisiones o distribuciones de terreno. Falta comprobar la descarga y recuperación en Safari y en un iPhone físico. El navegador no puede certificar que la jugadora haya conservado el archivo. La confirmación es manual.
