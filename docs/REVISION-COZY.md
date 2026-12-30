# Revisión local de Minijuegos

Base 318052b, progreso incorporado de 73b836f. La portada mantiene los once juegos. Tetris conserva un récord compartido y atribuye la partida al perfil activo al terminar. Tuberías comparte niveles. Aldea y Granjita solo adoptan el adaptador de almacenamiento.

## Uso

- Abre un juego y vuelve al menú. Continuar abre el último juego con el guardado que admita ese juego. La estrella lo añade o quita de Favoritos. Estos ajustes son comunes al dispositivo.
- En Copias de seguridad descarga la copia integral y comprueba la descarga. El archivo local contiene los alias y los datos de juego. Guárdalo en privado y utiliza solo archivos propios. Para copias antiguas de perfiles usa Perfil → Copia de seguridad.
- Para restaurar, cierra las demás pestañas, vuelve a cargar la portada y selecciona el archivo antes de abrir un juego. Revisa las claves y confirma. Los valores incluidos sustituyen a los existentes, incluso si son anteriores. Se mantienen los ausentes y los perfiles con otros identificadores, hasta ocho. No se combinan saldos.
- Se comprueban formato, versión, perfil, tipos y estructuras básicas de partida. No se simula cada jugada. Límite de 12 millones de caracteres y hasta 10 000 niveles de estrellas de Colores. El almacenamiento local carece de transacciones. Si falla la escritura se intenta revertir y se avisa si la reversión queda incompleta. Evita editar desde otra pestaña durante la operación.
- Si falla el guardado de un juego, mantenlo abierto y pulsa el aviso tras recuperar espacio o permisos. Las escrituras pendientes viven en memoria y se pierden al cerrar o recargar.

## Mantenimiento y pruebas

La instalación precarga únicamente las rutas enumeradas en sw.js. La versión anterior sigue activa hasta cerrar sus ventanas. Una respuesta HTTP fallida o un recurso con firma distinta impide completar la instalación. Para cada entrega futura, aumenta CACHE y ejecuta `node tools/precarga.cjs` después del último cambio en los recursos. Conserva los bytes originales, incluidos los saltos de línea.

Desde la raíz, con Node 22 o superior y Chromium disponible, ejecuta `node tools/precarga.cjs --comprobar`, `node tests/intactos.cjs` y `node --test tests/*.test.cjs`. La prueba adicional `python tests/movil.py` requiere Playwright y Chromium. Usa un servidor temporal en loopback y un contexto limpio con tamaño de iPhone 13. Registra el worker manualmente porque la portada solo lo registra en HTTPS. Verifica una instalación, una actualización con 503, una actualización válida y apertura sin red. No cubre Safari ni la instalación desde la pantalla de inicio de un iPhone real.

## Piloto local v44

La portada muestra el nivel y las monedas del perfil activo. En Perfil, elige un nombre y un dibujo la primera vez. Con un solo perfil no se muestra una lista. Editar el nombre o elegir otro dibujo gratuito mantiene el identificador y el avance. Si ya usas un dibujo de tienda, puedes cambiar el nombre sin perderlo. Si hay más perfiles, puedes cambiar de perfil debajo del resumen. Se conservan las copias anteriores.

Las postales están en Perfil y pertenecen a la granja compartida del dispositivo. En el Diario de Granjita, termina la historia del primer capítulo en Relajado o en Valle y vuelve al menú. El álbum también reconoce partidas anteriores. Cada modo tiene una única postal. No cambia el saldo, la experiencia ni el estado de la granja. No hay plazos ni rachas.

El lector de meta/postales.js consulta solo granjitaSave y granjitaValle. Comprueba la versión 1, el modo correspondiente, la estructura básica y entre uno y siete capítulos completados (hi.c). Las claves mjPostalRel1 y mjPostalValle1 son identificadores permanentes. Solo admiten el valor 1. No hay eventos de red ni premios acumulables. Una copia integral incluye las postales y las copias anteriores no eliminan los sellos actuales. Las copias de perfiles siguen siendo personales e independientes del álbum.

La prueba móvil necesita el commit 90a935c disponible localmente. Sirve esa versión, crea un perfil de prueba, simula HTTP 503 y después instala v44. Ya sin red, comprueba el mismo perfil, los once juegos y los dos modos de granja. Simula los contadores de cosechas y pan para completar las escenas con el código del juego.
