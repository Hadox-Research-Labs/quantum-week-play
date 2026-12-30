# Turno de noche

**Hadox Games × Neurolitiks Advanced Studies**  
Tecnologías cuánticas aplicadas · Una clase de Edgar Valdés

[Entra al valle de los doce pozos](https://hadox-research-labs.github.io/quantum-week-play/clase.html) y decide dónde llevarías el instrumento. También puedes [ver la clase visual de cinco minutos](https://hadox-research-labs.github.io/quantum-week-play/cine/) y comprobar tu predicción sobre los dos detectores.

En YouTube, la lista [Tecnologías cuánticas aplicadas con Edgar Valdés](https://www.youtube.com/playlist?list=PLMNqS-mVQdIU) empieza con el caso del valle. Sigue los tres pulsos de luz para descubrir cómo se mide la gravedad con átomos fríos.

| Partida | Qué haces | Qué puedes cambiar |
|---|---|---|
| [Fase](https://hadox-research-labs.github.io/quantum-week-play/#fase) | Gira dos veces y alcanza las dos medias. | Los ángulos disponibles en el arreglo bag. |
| [Rastro](https://hadox-research-labs.github.io/quantum-week-play/#rastro) | Compara dos intervenciones independientes. | Las pérdidas de visibilidad de la función fringe. |
| [Relevo](https://hadox-research-labs.github.io/quantum-week-play/#reloj) | Reparte tres lotes entre dos servicios. | El costo en segundos de cada paso en jobs. |

## Haz una versión propia

Descarga el ZIP, descomprímelo y abre `index.html`. También puedes hacer un fork y servir la raíz de la rama principal como sitio estático. Funciona sin instalar dependencias. Las partidas usan datos simulados y la fecha de Ciudad de México. Una marca local recuerda cada reto resuelto en tu navegador. «Otra partida» permite practicar sin cambiar el reto común. Copiar el texto de un reto es opcional. El juego no envía respuestas a un servidor ni incorpora rastreadores de terceros.

Prueba este cambio en `motor.js`. En la primera opción cuántica reemplaza `[6,9,2,5]` por `[6,3,2,5]`. ¿Cuál de los dos servicios gana ahora el primer lote? Ajusta la expectativa de 22 a 16 en `pruebas.cjs` tras comprobar el empate. El objetivo global se recalcula enumerando los ocho repartos. Para probar un año de casos ejecuta `node pruebas.cjs`. Si cambias las reglas, actualiza también las pistas en `turno.js`.

## Para discutir en clase

Antes de mover la primera ficha, anota tu predicción. Al terminar, explica qué dato te llevó a mantenerla o corregirla. En Fase trabajamos con medias de 400 ensayos. En Rastro cada intervención parte de la condición inicial. En Relevo los servicios trabajan en paralelo, con lotes en serie dentro de cada servicio. Las comparaciones de tiempo son ficticias. En la clase del valle la cobertura y el acierto responden preguntas diferentes. El [estudio de Xuejian Wu y colaboradores](https://pubmed.ncbi.nlm.nih.gov/31523711/) muestra un ejemplo real de gravimetría de campo.

El código original y su documentación se distribuyen bajo la [licencia MIT](LICENSE) de Hadox Research Labs. Las marcas, las [obras audiovisuales, portadas y guiones de la clase](https://github.com/Hadox-Research-Labs/quantum-week-play/blob/main/cine/DERECHOS.md), los exámenes y las credenciales quedan fuera de esta licencia. Para modificar solo los juegos basta con los archivos de la raíz. El directorio cine es opcional. Las partidas son de práctica libre y no otorgan acreditaciones.
