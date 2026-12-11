# Huellas de Jesús

## 9 de diciembre de 2026: revisión bíblica sin dividir el recorrido

- Se conservan las 35 estampas, sus identificadores, las huellas, las regiones y el orden del recorrido de Belén a la Ascensión.
- La estampa 16 identifica la elección formal de los Doce apóstoles (Lucas 6,12–16; Marcos 3,13–19). No se confunde con los primeros discípulos de Juan 1.
- Se aclara que Caná y Samaría cuentan con discípulos, pero Juan no afirma que los Doce ya estuvieran constituidos. No se afirma que Marcos y Lucas dieran dos fechas distintas para el llamado de los pescadores.
- El Sermón del Monte se distingue del sermón paralelo de la llanura: la posición relativa a la elección no se presenta como explícita en Mateo.
- El envío de los Doce, su regreso antes de la multiplicación y la Última Cena quedan después de la elección. Comprobar con `node tests/orden-biblico.cjs`.
- La edición bíblica es la Sagrada Biblia de la Conferencia Episcopal Española. Mantener separadas la evidencia textual y la reconstrucción del trayecto geográfico.

### Ajuste del título

- La estampa 16 ahora se titula «Jesús completa el grupo de los Doce apóstoles». Ya estaba después de la samaritana. No se añadió ninguna estampa ni se cambió el orden, el mapa o la explicación bíblica.

## Cartografía y escenas del mapa · v15

- Egipto y Samaría tienen zonas de orientación y puntos históricos separados. No se afirma que sean límites antiguos exactos ni que Jesús haya visitado todos los sitios. Los cauces del Nilo son referencias modernas.
- «Ver entorno histórico» abre el mapa regional desde las escenas de Egipto y Samaría. Se preservan íntegros los datos, el orden y las 35 estampas.
- La tarjeta flotante en las paradas usa la ilustración original WebP y un movimiento suave de cámara, sin red adicional. La colocación evita huellas, marcadores y controles; la preferencia de reducir movimiento se respeta.
- Se renovó el agua con someros, tonos distintos para lagos y mar y reflejos suaves; se precargan los mismos recursos en el service worker v15.

## Migración a GitHub Pages · 2026-12-09 · Bruno

- Stack: HTML, CSS, JavaScript, Canvas y PWA; contenido y recursos estáticos.
- Preparada una copia de v15 sin archivos de configuración del alojamiento anterior. Se conserva la publicación privada original.
- No cambian las estampas ni el recorrido. Los descubrimientos locales son independientes entre dominios.
- Para probar: ejecuta los dos comandos de README.md. Siguiente paso: verificar el resultado de GitHub Pages y la URL final cuando se active la publicación.
- Diseño de publicación: mapa principal ocupa cerca del 80% de la primera pantalla en dos tamaños de iPhone emulado. Los detalles quedan al bajar, o al tocar «Ver relato». Escritorio conserva panel lateral. CSS propio sin añadir dependencias.
- Nuevo ícono de huellas en 3D cinematográfico y variantes iOS/Android; no se usa pixel art.
- Preparado v16: precaché aislado por subdirectorio, iconos y comprobaciones de PWA. La versión de ChatGPT no se modificó.

## Mini escenas al llegar · v17 · 2026-12-09 · Bruno

- Mini escenas WebP transparentes junto al marcador con un detalle propio para cada episodio. Las 35 estampas grandes y el orden quedan intactos.
- Se conservan las miniaturas de Egipto y La pesca milagrosa aprobadas en el chat. Movimiento por escena: arena, oleaje, barca, respiración sutil, brillo, viento y otras variaciones; se respeta Reducir movimiento.
- Las ilustraciones se vinculan por identificador bíblico estable. Los archivos se guardan con el número de parada aprobado; las pruebas comprueban los 35 mapeos.
- El mapa busca espacio libre para no tapar el marcador, las huellas, las etiquetas ni los controles; la mini escena no capta pulsaciones. Se incluye en el caché sin Internet de la PWA.
- Pruebas: `node tests/orden-biblico.cjs`, `node tests/mapa-contexto.cjs`, `node tests/mini-escenas.cjs`, `node tests/pages-pwa.cjs`. Siguiente paso después de publicar: revisar en iPhone físico para confirmar el rendimiento.

## Movimiento de las mini escenas · v18 · 2026-12-09 · Bruno

- Por petición de Francisco, las mini escenas se animan por defecto aun si el sistema tiene Reducir movimiento activado. Los otros movimientos de la app no cambian.
- «Sobre el mapa → Animar mini escenas» permite apagarlas para ese dispositivo, con preferencia local que persiste al volver a abrir. Se conservan los 35 dibujos, los relatos y el orden.
- La estampa 23 se tituló «Pedro reconoce a Jesús como el Hijo de Dios» y distingue explícitamente Mateo 16,13–20 de la presentación por Andrés en Juan 1,40–42. Solo se cambió el texto de esa estampa, no su posición ni sus ilustraciones.

## Escenas del camino con movimiento interno · v19 · 2026-12-09 · Bruno

- Cada escena tiene efectos localizados: en Caná cae el vino, en los Reyes ondea la ropa y en Zaqueo se mueven las ramas. Se conserva asimismo el oleaje de la pesca y la arena de Egipto. Las WebP y las estampas originales no se volvieron a generar.
- Cafarnaúm (#13) y el llamado a Mateo (#15) usan anclajes ilustrativos en tierra cerca de la costa. No se movieron las cinco paradas dibujadas sobre el lago con episodios relacionados con el agua. No cambió el orden.
- Ajuste propio «Sobre el mapa → Animar escenas del camino», activado incluso con Reducir movimiento en el sistema, y pausa cuando el mapa no está a la vista. Los efectos también están disponibles sin conexión.
- Verificar con `node tests/movimientos-y-orilla.cjs` y las pruebas anteriores. Siguiente paso: comprobar la animación en un iPhone físico.


## Foco y ritmo de las primeras escenas · v20 · 2026-12-09 · Bruno

- La app empieza enfocada en Belén y muestra su escena animada sin esperar a que se pulse Reproducir. En la reproducción, Belén y la Presentación se ven más tiempo y las dos primeras transiciones de cámara se suavizan.
- Belén: movimiento más visible en el manto de María y la manga de José. Presentación: brazo y tela de Simeón y manto de María. No se cambia ninguna estampa.
- Solo se atenúan las etiquetas blancas de paradas que no están activas cuando la vista enfoca una parada. La etiqueta activa, los puntos, el texto geográfico y las huellas no se atenúan. El mapa completo y Explorar regiones mantienen su tratamiento anterior.
- Pruebas automáticas: `node tests/movimientos-y-orilla.cjs`, junto con las pruebas de orden y PWA. Siguiente paso: revisión visual en un iPhone físico.


## Movimiento visible en Belén y el Templo · v21 · 2026-12-09 · Bruno

- En las dos primeras Escenas del camino el borde del manto es una capa separada. La parte que se mueve conserva el manto base debajo como fondo de tela; se reforzó el movimiento de las mangas. La ilustración inferior y los archivos originales no se modificaron.
- Se amplió un poco la miniatura de ambas paradas en móvil y se acortó Belén a 2.85 segundos a velocidad normal. Se mantiene la duración de las demás y el ritmo suave de la cámara.
- La rotación interna usa animación nativa SVG con pausa fuera de vista y cuando se desactiva el ajuste «Animar escenas del camino».
- Próximo paso: revisar en el iPhone físico si se desea confirmar la diferencia en la pantalla donde se observó el problema.


## Pliegues sin manos duplicadas · v22 · 2026-12-09 · Bruno

- Se eliminó el recorte superpuesto que dejaba dos manos visibles en el Nacimiento. Ahora se deforma suavemente el color y la textura de los pliegues azules dentro de una sola imagen en Belén y en la Presentación. Los rostros, las manos y el contorno original quedan fijos.
- Sigue funcionando sin internet y se pausa con el ajuste propio o cuando la escena no está a la vista. Belén conserva la pausa de 2.85 s a 1×; no se cambió el ritmo ni la ilustración original.


## Pliegues de José en Belén · v23 · 2026-12-09 · Bruno

- Por petición de Francisco, en Belén también se mueven los pliegues ocres del hombro y la manga de José. El recorte lógico está limitado a la tela: las manos, la cara y la silueta conservan los píxeles originales y no se superponen imágenes.
- Se mantuvo el movimiento azul de María y su reproducción sin conexión. No se modificaron las otras estampas, el mapa ni la pausa de Belén.


## Recorrido continuo y huellas agrupadas · v24 · 2026-12-09 · Bruno

- Los marcadores agrupados ya no muestran números: usan huellas como los demás. Al tocarlos conservan el menú con todas sus paradas. Los números siguen en el progreso general y en la lista.
- Reproducción: una cámara continua se aleja para mostrar cada tramo, mantiene el mapa abierto mientras aparecen las huellas y se acerca progresivamente a la parada. Al llegar no se dispara un segundo zoom brusco. Se conservan la duración de las paradas, las 35 estampas, las ubicaciones y sus mini escenas.
- El control manual de cámara detiene la reproducción; pausa y reanudación del botón conservan el punto del tramo. Las transiciones automáticas usan un zoom más moderado en tramos cortos cuando el dispositivo pide Reducir movimiento.

## Enfoque visual de la parada · v25 · 2026-12-09 · Bruno

- Al enfocar una parada, tanto los círculos verdes con huellas como las etiquetas blancas de las demás paradas quedan al 24 %. El marcador activo, las huellas del trayecto y el texto geográfico conservan su contraste. Los marcadores siguen siendo operables y recuperan contraste con ratón o foco de teclado.
- El título del episodio activo es más grande y se centra sobre el mapa con un fondo crema translúcido. Busca un espacio libre sin tapar el marcador activo ni los controles. El mapa completo, Explorar regiones, las estampas, el recorrido y su cámara no cambian.
- Probadas las 35 paradas en tamaño de iPhone, móvil compacto, paisaje y escritorio en Chromium, además de la reproducción y recarga offline. Siguiente paso: revisión visual en iPhone físico.

## Movimiento del agua en ambos mapas · v26 · 2026-12-09 · Bruno

- Confirmado en emulación móvil: «Reducir movimiento» congelaba los reflejos del agua. Ahora el Mediterráneo y los lagos tienen reflejos más visibles y suaves tanto en Trayectoria como en Explorar regiones, incluso con esa preferencia activada. En tal caso avanzan más despacio.
- «Sobre el mapa → Animar el agua del mapa» puede apagar el movimiento solo del agua, independientemente de las Escenas del camino. Ambos controles guardan sus preferencias en el dispositivo.
- Las olas se recortan a las costas y lagos y se dejan de renderizar cuando el mapa sale de pantalla o la pestaña no está visible. También funcionan sin conexión y cuando el recorrido está en pausa.
- Comprobados los cambios de píxeles en Galilea y el Mediterráneo, el recorte a la superficie del lago, el interruptor y su persistencia en Chromium móvil emulado. Siguiente paso: comprobar la percepción del movimiento en iPhone físico.

## Mapa despejado · v27 · 2026-12-09 · Bruno

- Se quitó del mapa el bloque superior de leyenda y acciones. «Ver relato» queda al lado del título, fuera del mapa, y lleva el foco al relato de la parada activa. «Enfocar parada» sigue disponible desde ese relato y vuelve a centrar el mapa.
- La leyenda de la ruta ilustrativa y los límites aproximados se consulta en «Sobre el mapa». El mapa conserva el título de la parada activa, mini escenas, animación del agua, pasos y controles de recorrido.
- Probados Nazaret, el salto al relato y la vuelta a la parada en cuatro tamaños de pantalla con Chromium y sin conexión en móvil emulado. Siguiente paso: confirmar el espacio ganado en el iPhone físico.

## Relieve, caminata y lectura · v28 · 2026-12-10

- El relieve incorpora un grano mineral anclado a las coordenadas que gana detalle al acercar la cámara. Las escenas aprovechan más espacio, la tela se anima a mayor resolución y las barcas suben, giran y bajan en fases distintas.
- El trayecto en reproducción alterna huellas de sandalia en posiciones fijas por tramo y suaviza los cambios de dirección. El itinerario destaca la parada seleccionada y usa dos columnas en pantallas de ancho intermedio.
- Pasaron las seis pruebas del repositorio y la prueba de reproducción, llegada y apertura del relato en Chromium a 390 × 844, 844 × 390 y 1024 × 768. Pendiente la comprobación en Safari físico.

## Entrada en Jerusalén y capas del mapa · v29
- Jesús lleva las riendas y dos personas lo reciben con palmas. La animación sigue la palma a la izquierda.
- Las escenas se dibujan encima de los marcadores y debajo de los controles.

## Narración del recorrido · v30
Las 35 descripciones tienen audio local de Leonardo. Reproducir espera al final del relato y Escuchar relato permite oír la parada por separado. Los MP3 se incluyen en el caché offline con soporte de peticiones por rango.

## Seis milagros y testigos · v31
El recorrido tiene 41 paradas. Marcos 4–5 guía la secuencia de la tormenta, Gerasa, la mujer que toca el manto y la hija de Jairo. Marcos 7–8 guía la secuencia de Decápolis, los siete panes y Betsaida antes de la confesión de Pedro. Lucas 8,51 identifica a Pedro, Santiago y Juan en casa de Jairo. Los marcadores aproximados y las notas de compañía indican el alcance de cada relato. El audio se vincula al identificador de cada estampa para conservar la narración al insertar paradas.

## Mini escenas animadas de los seis milagros · v32
Seis dioramas transparentes propios para el mapa. Los mantos y la manta usan deformación localizada y los juncos, el olivo, el paño y el agua tienen efectos continuos. Las nuevas miniaturas se cargan con los mismos controles y capas del mapa que las estampas anteriores.
