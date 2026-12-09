// Curated local areas around the map's biblical places. These areas are for
// browsing the atlas and represent proximity to a place rather than jurisdiction.
const placesByRegion = {
  galilea: [
    ['nazaret','Nazaret',[35.296,32.703],[4]],
    ['cana','Caná',[35.342,32.747],[8]],
    ['capernaum','Cafarnaúm',[35.568,32.892],[10,33,23]],
    ['nain','Naín',[35.350,32.630],[11]],
    ['colinas','Colinas de Galilea',[35.485,32.925],[12,26,27]],
    ['genesaret','Ribera de Genesaret',[35.508,32.824],[13,25,29,32]],
    ['betsaida','Betsaida y su ribera',[35.624,32.913],[28]],
    ['tabor','Monte Tabor',[35.391,32.687],[30]]
  ],
  judea: [
    ['belen','Belén',[35.205,31.705],[1,31]],
    ['jerusalen','Jerusalén',[35.221,31.783],[2,5,17,18,20,21]],
    ['olivos','Monte de los Olivos',[35.246,31.778],[19,24]],
    ['betania','Betania',[35.265,31.762],[15]],
    ['jerico','Jericó',[35.462,31.871],[16,34]],
    ['emaus','Emaús',[35.162,31.839],[22]],
    ['desierto','Desierto de Judea',[35.416,31.808],[7]]
  ],
  samaria: [
    ['sicar','Entorno de Sicar y Siquén',[35.301,32.217],[9],{kind:'zone',short:'Sicar · entorno',label:'Samaría · área de referencia',detail:'Juan ubica Sicar cerca del campo de Jacob y del pozo. Su identificación exacta se discute; este entorno orienta la lectura.',source:['Leer Juan 4','https://www.conferenciaepiscopal.es/biblia/juan/#cap4']}],
    ['entorno-sebaste','Entorno de Sebaste',[35.118,32.335],[],{kind:'zone',short:'Sebaste · entorno',label:'Samaría · área de referencia',detail:'Zona de orientación alrededor de la ciudad antigua de Samaría. Las líneas no representan un límite administrativo histórico.',source:['Ver el sitio en UNESCO','https://whc.unesco.org/en/list/1809/maps/']}],
    ['acrabatene','Acrabatene · referencia meridional',[35.345,32.126],[],{kind:'zone',short:'Acrabatene · aprox.',label:'Entorno de Samaría · referencia aproximada',detail:'Josefo menciona el distrito de Acrabatene al describir el extremo meridional de Samaría. La línea no reproduce un límite exacto.',source:['Leer a Josefo','https://penelope.uchicago.edu/Josephus/war-3.html']}],
    ['pozo-jacob','Pozo de Jacob · sitio tradicional',[35.28527,32.20973],[9],{kind:'site',short:'Pozo de Jacob',label:'Samaría · lugar tradicional',detail:'El pozo asociado tradicionalmente con el encuentro se ubica cerca de Tell Balata. Juan lo distingue del pueblo de Sicar.',source:['Leer Juan 4','https://www.conferenciaepiscopal.es/biblia/juan/#cap4']}],
    ['siquen','Siquén · Tell Balata',[35.281944,32.213611],[],{kind:'site',short:'Siquén',label:'Samaría · yacimiento',detail:'Yacimiento de la antigua Siquén. Aquí se señala el lugar arqueológico, no una identificación definitiva de Sicar.',source:['Ver la ficha de UNESCO','https://whc.unesco.org/en/tentativelists/6949/']}],
    ['gerizim','Monte Garizín',[35.268889,32.212222],[],{kind:'site',short:'Monte Garizín',label:'Samaría · monte y santuario',detail:'El monte es un referente de la tradición samaritana. Juan 4,20 alude al monte en la conversación sobre dónde adorar.',source:['Ver la ficha de UNESCO','https://whc.unesco.org/en/tentativelists/5706/']}],
    ['sebaste','Sebaste · antigua ciudad de Samaría',[35.188875,32.276339],[],{kind:'site',short:'Sebaste',label:'Samaría · ciudad antigua',detail:'La ciudad histórica de Samaría, llamada Sebaste en época romana. No es la misma localidad que Siquén ni implica una visita de Jesús.',source:['Ver la ficha de UNESCO','https://whc.unesco.org/en/list/1809/maps/']}]
  ],
  perea: [['jordania','Betania al otro lado del Jordán',[35.558,31.837],[6,35]]],
  cesarea: [['banias','Cesarea de Filipo',[35.694,33.248],[14]]],
  egipto: [
    ['sinai','Península del Sinaí',[33.62,30.74],[3],{kind:'zone',short:'Sinaí',label:'Egipto · zona geográfica',detail:'La península ayuda a orientar el trayecto ilustrativo. Mateo no identifica el camino de la familia ni una parada exacta aquí.',source:['Leer Mateo 2','https://www.conferenciaepiscopal.es/biblia/nuevo-testamento-mateo/#cap2']}],
    ['delta-occidente','Bajo Egipto · delta occidental',[30.30,31.13],[],{kind:'zone',short:'Delta occidental',label:'Egipto · zona geográfica',detail:'Sector orientativo del delta, hacia Alejandría y el brazo occidental del Nilo. No representa un nomo ni su frontera.',source:['Leer a Estrabón','https://penelope.uchicago.edu/Thayer/e/roman/texts/strabo/17a3%2A.html']}],
    ['delta-oriente','Bajo Egipto · delta oriental',[31.80,30.89],[],{kind:'zone',short:'Delta oriental',label:'Egipto · zona geográfica',detail:'El delta oriental ubica ciudades como Bubastis y Pelusio. Estrabón documenta distritos de Egipto, no estas líneas de orientación.',source:['Leer a Estrabón','https://penelope.uchicago.edu/Thayer/e/roman/texts/strabo/17a3%2A.html']}],
    ['valle-nilo','Valle del Nilo · entorno de Menfis',[31.17,29.64],[],{kind:'zone',short:'Valle del Nilo',label:'Egipto · zona geográfica',detail:'Corredor del río al sur de la cabecera del delta. La línea azul es una referencia actual, no una reconstrucción del cauce antiguo.',source:['Ver Menfis en UNESCO','https://whc.unesco.org/en/list/86/maps/']}],
    ['alejandria','Alejandría',[29.909773,31.201435],[],{kind:'site',short:'Alejandría',label:'Egipto romano · ciudad antigua',detail:'Ciudad portuaria del Mediterráneo. Se muestra como referencia histórica, no como destino de la Sagrada Familia.',source:['Ver la ficha de Pleiades','https://pleiades.stoa.org/places/727070']}],
    ['pelusio','Pelusio',[32.543345,31.040445],[],{kind:'site',short:'Pelusio',label:'Egipto romano · ciudad antigua',detail:'Ciudad del borde oriental del delta. El yacimiento está en el interior de la costa actual; el litoral antiguo cambió.',source:['Ver el yacimiento en 4CARE','https://4care-skos.mf.no/4care-sites/46/']}],
    ['bubastis','Bubastis · nomo Bubastita',[31.512,30.572],[],{kind:'site',short:'Bubastis',label:'Egipto romano · centro de un nomo',detail:'Aquí se ubica Bubastis, centro de un distrito citado por Estrabón. El punto no representa el perímetro antiguo del nomo.',source:['Ver la ficha de ToposText','https://topostext.org/place/306315UBub']}],
    ['heliopolis','Heliópolis · nomo Heliopolita',[31.3075,30.129361],[],{kind:'site',short:'Heliópolis',label:'Egipto romano · centro de un nomo',detail:'Ciudad y capital de un nomo del Bajo Egipto. Se marca el sitio, sin atribuir un límite preciso al distrito.',source:['Ver la investigación de Harvard','https://whitelevy.fas.harvard.edu/heliopolis-excavations-italian-archaeological-mission-1903-1906']}],
    ['menfis','Menfis',[31.261056,29.8555],[],{kind:'site',short:'Menfis',label:'Egipto · antigua ciudad del valle',detail:'Ciudad de larga historia, situada al sur de la cabecera del delta. Mateo no menciona Menfis como parada.',source:['Ver Menfis en UNESCO','https://whc.unesco.org/en/list/86/maps/']}]
  ],
  fenicia: [['tiro','Tiro',[35.201,33.274],[]],['sidon','Sidón',[35.374,33.563],[]]],
  decapolis: [['gadara','Gadara',[35.685,32.655],[]]]
};
function placeDistance([lon,lat],[x,y]){
  return ((lon-x)*.848)**2+(lat-y)**2;
}
function clipNearer(ring,first,second){
  if(!ring.length)return [];
  const margin=point=>placeDistance(point,first)-placeDistance(point,second);
  const clipped=[];
  for(let i=0;i<ring.length;i++){
    const a=ring[(i+ring.length-1)%ring.length],b=ring[i],da=margin(a),db=margin(b);
    if((da<=0)!==(db<=0)){
      const t=da/(da-db);
      clipped.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]);
    }
    if(db<=0)clipped.push(b);
  }
  return clipped;
}
const placeLayers=new Map(regions.map(region=>{
  const catalog=placesByRegion[region.id]||[];
  const anchors=catalog.filter(entry=>entry[4]?.kind!=='site');
  const items=catalog.map(([id,name,coords,arts,metadata])=>{
    if(metadata?.kind==='site')return {id,name,coords,arts,outline:[],...metadata};
    const [x,y]=coords;
    // Limit singleton areas to the surrounding locality.
    const seed=anchors.length>1?region.outline:[
      [x-.12,y-.07],[x-.08,y-.11],[x+.08,y-.11],[x+.13,y-.05],
      [x+.12,y+.06],[x+.06,y+.10],[x-.08,y+.10],[x-.12,y+.05]
    ];
    const outline=anchors.reduce((ring,[otherId,,otherCoords])=>
      id===otherId?ring:clipNearer(ring,coords,otherCoords),seed);
    return {id,name,coords,arts,outline,...metadata};
  });
  return [region.id,items];
}));
