/* Identificador estable de la estampa → archivo de la mini escena y ambiente. */
const miniSceneEntries=[
  [1, 'glow'],      // 01 Belén
  [2, 'glow'],      // 02 Presentación
  [31,'glow'],      // 03 Reyes Magos
  [3, 'sand'],      // 04 Egipto
  [4, 'breeze'],    // 05 Nazaret
  [5, 'company'],   // 06 Maestros
  [6, 'water'],     // 07 Bautismo
  [7, 'sand'],      // 08 Desierto
  [35,'company'],   // 09 Primeros discípulos
  [8, 'glow'],      // 10 Caná
  [9, 'company'],   // 11 Samaritana
  [25,'water'],     // 12 Llamado de los pescadores
  [10,'company'],   // 13 Enseña y sana
  [32,'fishing'],   // 14 Pesca milagrosa
  [33,'company'],   // 15 Mateo
  [26,'company'],   // 16 Los Doce
  [12,'company'],   // 17 Sermón
  [11,'company'],   // 18 Naín
  [13,'storm'],     // 19 Tormenta
  [27,'breeze'],    // 20 Envío
  [28,'glow'],      // 21 Panes y peces
  [29,'water'],     // 22 Camina sobre el agua
  [14,'company'],   // 23 Confesión de Pedro
  [30,'radiance'],  // 24 Transfiguración
  [15,'company'],   // 25 Lázaro
  [34,'company'],   // 26 Bartimeo
  [16,'breeze'],    // 27 Zaqueo
  [17,'breeze'],    // 28 Entrada a Jerusalén
  [18,'glow'],      // 29 Última Cena
  [19,'prayer'],    // 30 Getsemaní
  [20,'crosses'],   // 31 Crucifixión
  [21,'radiance'],  // 32 Resurrección
  [22,'breeze'],    // 33 Emaús
  [23,'embers'],    // 34 Encuentro junto al lago
  [24,'ascend'],    // 35 Ascensión
  [36,'illustration'], [37,'illustration'], [38,'illustration'],
  [39,'illustration'], [40,'illustration'], [41,'illustration'],
];
const miniScenes=new Map(miniSceneEntries.map(([art,motion],index)=>[art,{
  src:'./mini-escenas/'+String(index+1).padStart(2,'0')+'.webp',motion
}]));
