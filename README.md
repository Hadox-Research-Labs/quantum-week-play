# Curso de Tecnologías cuánticas aplicadas

**Edgar Valdés · Neurolitiks Advanced Studies**

[Empieza aquí. Bienvenida y mapa de ocho módulos](https://hadox-research-labs.github.io/quantum-week-play/)

El primer módulo está abierto, sin registro ni horario fijo. Dedica 20 minutos a la bienvenida y a la [clase 1 sobre gravimetría](https://hadox-research-labs.github.io/quantum-week-play/cine/), 25 a la [práctica de los doce pozos](https://hadox-research-labs.github.io/quantum-week-play/clase.html) y 15 a la [prueba de salida](https://hadox-research-labs.github.io/quantum-week-play/clase.html#prueba). Los módulos 2 a 8 están en producción.

En la [agenda personal](https://hadox-research-labs.github.io/quantum-week-play/#semana) puedes elegir una fecha de inicio y marcar tus tres pasos. El navegador conserva la agenda en este dispositivo. En la [libreta de la práctica](https://hadox-research-labs.github.io/quantum-week-play/clase.html#dictamen) puedes descargar tu dictamen para compararlo con la decisión del último módulo. El texto no se envía al servidor.

## Laboratorio opcional · Turno de noche de Hadox Games

| Partida | Qué haces | Qué puedes cambiar |
|---|---|---|
| [Fase](https://hadox-research-labs.github.io/quantum-week-play/lab.html#fase) | Gira dos veces y alcanza las dos medias. | Los ángulos disponibles en el arreglo bag. |
| [Rastro](https://hadox-research-labs.github.io/quantum-week-play/lab.html#rastro) | Compara dos intervenciones independientes. | Las pérdidas de visibilidad de la función fringe. |
| [Relevo](https://hadox-research-labs.github.io/quantum-week-play/lab.html#reloj) | Reparte tres lotes entre dos servicios. | El costo en segundos de cada paso en jobs. |

## Haz una versión propia

Descarga el ZIP, descomprímelo y abre `lab.html`. También puedes hacer un fork y servir la raíz de la rama principal como sitio estático. Funciona sin instalar dependencias. Las partidas usan datos simulados y la fecha de Ciudad de México. Una marca local recuerda cada reto resuelto en tu navegador. «Otra partida» permite practicar sin cambiar el reto común. Copiar el texto de un reto es opcional. El juego no envía respuestas a un servidor ni incorpora rastreadores de terceros.

Prueba este cambio en `motor.js`. En la primera opción cuántica reemplaza `[6,9,2,5]` por `[6,3,2,5]`. ¿Cuál de los dos servicios gana ahora el primer lote? Ajusta la expectativa de 22 a 16 en `pruebas.cjs` tras comprobar el empate. El objetivo global se recalcula enumerando los ocho repartos. Para probar un año de casos ejecuta `node pruebas.cjs`. Si cambias las reglas, actualiza también las pistas en `turno.js`.

## Para discutir en clase

Antes de mover la primera ficha, anota tu predicción. Al terminar, explica qué dato te llevó a mantenerla o corregirla. En Fase trabajamos con medias de 400 ensayos. En Rastro cada intervención parte de la condición inicial. En Relevo los servicios trabajan en paralelo, con lotes en serie dentro de cada servicio. Las comparaciones de tiempo son ficticias. En la clase del valle la cobertura y el acierto responden preguntas diferentes. El [estudio de campo del USGS](https://pubs.usgs.gov/publication/sir20235115/full) muestra un ejemplo real de gravimetría de campo.

El código original de los juegos y su documentación se distribuyen bajo la [licencia MIT](LICENSE) de Hadox Research Labs. Las marcas, las [obras audiovisuales, portadas y guiones de la clase](https://github.com/Hadox-Research-Labs/quantum-week-play/blob/main/cine/DERECHOS.md), los textos didácticos, los exámenes y las credenciales quedan fuera de esta licencia. Para modificar solo los juegos basta con los archivos de la raíz. El directorio cine es opcional. Las partidas son de práctica libre y no otorgan acreditaciones.
