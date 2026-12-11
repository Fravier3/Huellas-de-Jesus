// Schematic first-century regional extents for exploration. Cities east of
// the Jordan are grouped as regions on this map, including the Decapolis.
const regions=[
 {id:'galilea', name:'Galilea', color:'#709344', label:[35.17,32.88], outline:[[34.88,32.56],[35.18,32.59],[35.56,32.49],[35.56,32.71],[35.66,32.89],[35.59,33.10],[35.49,33.19],[35.30,33.11],[35.08,33.12],[34.94,32.94]],
  summary:'En Galilea creció Jesús y transcurrió buena parte de su ministerio. Aquí están Nazaret, Caná, Cafarnaúm y el lago de Genesaret.', arts:[4,8,10,11,12,13,23,25,26,27,28,29,30,32,33,37,38,41]},
 {id:'samaria', name:'Samaria', color:'#8875a1', label:[35.11,32.31], outline:[[34.88,32.56],[35.18,32.59],[35.56,32.49],[35.57,32.34],[35.54,32.15],[35.55,32.05],[35.21,32.07],[34.95,32.03],[34.75,32.14]],
  summary:'Entre Galilea y Judea. Acércate a Sebaste, Siquén y el monte Garizín para ubicar el entorno del pozo de Jacob.',
  precision:'Los puntos indican sitios conocidos o tradicionales. Las áreas de entorno son orientativas; no son límites de pueblos del siglo I.',
  source:['Leer la descripción de Samaría en Josefo','https://penelope.uchicago.edu/Josephus/war-3.html'], arts:[9]},
 {id:'judea', name:'Judea', color:'#b88847', label:[34.96,31.59], outline:[[34.75,32.14],[34.95,32.03],[35.21,32.07],[35.55,32.05],[35.55,31.84],[35.50,31.72],[35.38,31.36],[35.21,31.34],[34.94,31.28],[34.58,31.29],[34.35,31.52],[34.54,31.8]],
  summary:'Belén, Jericó y Jerusalén reúnen episodios del nacimiento, los últimos días de Jesús y la Resurrección.', arts:[1,2,5,7,15,16,17,18,19,20,21,22,24,31,34]},
 {id:'perea', name:'Perea', color:'#479182', label:[35.77,31.95], outline:[[35.55,32.05],[35.54,32.15],[35.57,32.34],[35.78,32.25],[36.09,32.21],[36.07,31.85],[35.96,31.46],[35.60,31.36],[35.50,31.72],[35.55,31.84]],
  summary:'Al este del Jordán. El recorrido señala la zona tradicional del bautismo de Jesús junto al río y los primeros encuentros con sus discípulos.',arts:[6,35]},
 {id:'decapolis', name:'Decápolis', color:'#657fa5', label:[36.01,32.59], outline:[[35.57,32.34],[35.56,32.49],[35.56,32.71],[35.66,32.89],[35.94,32.98],[36.32,32.96],[36.66,32.72],[36.57,32.42],[36.09,32.21],[35.78,32.25]],
  summary:'Conjunto de ciudades helenísticas, la mayoría al este del Jordán. Marcos menciona la curación de un hombre sordo y el testimonio del hombre liberado al otro lado del lago. Después narra el reparto de los siete panes.', arts:[36,39,40], reference:['Marcos 7,31–37','Marcos 7:31-37']},
 {id:'fenicia', name:'Fenicia', color:'#ab6871', label:[35.33,33.30], outline:[[34.94,32.94],[35.08,33.12],[35.30,33.11],[35.49,33.19],[35.60,33.33],[35.55,33.64],[35.69,34.05],[35.39,34.17],[35.10,33.7]],
  summary:'En la costa al norte de Galilea, Jesús se encontró con una mujer que pidió ayuda para su hija en la región de Tiro y Sidón.', arts:[],reference:['Mateo 15,21–28','Mateo 15:21-28']},
 {id:'cesarea', name:'Cesarea de Filipo', color:'#899252', label:[35.85,33.24], outline:[[35.49,33.19],[35.59,33.10],[35.66,32.89],[35.94,32.98],[36.32,32.96],[36.27,33.46],[36.00,33.60],[35.60,33.33]],
  summary:'Al pie del Hermón. Aquí Pedro reconoció a Jesús como el Mesías.', arts:[14]},
 {id:'egipto', name:'Egipto y Sinaí', color:'#be8855', label:[33.97,30.95], outline:[[28.85,31.59],[32.2,31.68],[34.35,31.52],[34.58,31.29],[34.76,30.17],[33.98,29.20],[28.85,29.20]],
  summary:'Explora el Bajo Egipto: el delta, el valle del Nilo, las ciudades y la península del Sinaí. Mateo narra el refugio de la familia en Egipto sin indicar en qué localidad se quedó.',
  precision:'Las zonas muestran referencias geográficas, no fronteras exactas. Algunos nomos (distritos egipcios) se conocen por su nombre y su capital. Los cauces azules son referencias actuales.',
  source:['Leer la descripción de Egipto en Estrabón','https://penelope.uchicago.edu/Thayer/e/roman/texts/strabo/17a3%2A.html'], arts:[3]}
];
function ringContains(lon,lat,outline){
  let inside=false;
  for(let i=0,j=outline.length-1;i<outline.length;j=i++){
    const [a,b]=outline[i],[c,d]=outline[j];
    if((b>lat)!==(d>lat)&&lon<(c-a)*(lat-b)/(d-b)+a)inside=!inside;
  }
  return inside;
}
function regionAt(lon,lat){
  const onLand=physicalLand.some(([outer,...holes])=>
    ringContains(lon,lat,outer)&&!holes.some(hole=>ringContains(lon,lat,hole))
  );
  if(!onLand||physicalLakes.some(([outer])=>ringContains(lon,lat,outer)))return;
  return regions.find(({outline})=>ringContains(lon,lat,outline));
}
