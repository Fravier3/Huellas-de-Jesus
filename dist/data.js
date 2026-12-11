const phases = ['Infancia', 'Comienzo del ministerio', 'Ministerio en Galilea y alrededores', 'Camino a Jerusalén', 'Pasión y Resurrección', 'Apariciones y Ascensión'];
const episodeCatalog = [
 [0,'Belén','Nace Jesús',35.205,31.705,'María dio a luz a Jesús en Belén y lo acostó en un pesebre. Unos pastores de la zona recibieron el anuncio del nacimiento y fueron a verlo.',[['Lucas 2,1–20','lucas/2'],['Mateo 1,18–25','mateo/1']]],
 [0,'Templo de Jerusalén','Presentación en el Templo',35.235,31.778,'María y José llevaron a Jesús al Templo. Simeón lo recibió en sus brazos y bendijo a Dios. Ana dio gracias y habló del niño a quienes esperaban la liberación de Jerusalén.',[['Lucas 2,22–38','lucas/2']]],
 [0,'Egipto','Huida a Egipto',33.85,31.07,'Según Mateo, José recibió en un sueño la indicación de partir con María y el niño. La familia se refugió en Egipto para escapar de Herodes.',[['Mateo 2,13–15','mateo/2']],'El relato indica el país. La marca señala una referencia regional en el Sinaí.'],
 [0,'Nazaret','La familia se establece en Nazaret',35.296,32.703,'Tras la muerte de Herodes, la familia regresó y se estableció en Nazaret, en Galilea. Allí creció Jesús.',[['Mateo 2,19–23','mateo/2'],['Lucas 2,39–40','lucas/2']]],
 [0,'Templo de Jerusalén','Jesús entre los maestros',35.235,31.778,'A los doce años, Jesús viajó con su familia a Jerusalén para la Pascua. María y José lo encontraron en el Templo escuchando a los maestros y haciéndoles preguntas. Después regresó con ellos a Nazaret.',[['Lucas 2,41–52','lucas/2']]],
 [1,'Río Jordán','Juan bautiza a Jesús',35.558,31.837,'Jesús fue al Jordán para que Juan lo bautizara. Después del bautismo, el Espíritu descendió como una paloma y una voz del cielo lo llamó su Hijo amado.',[['Mateo 3,13–17','mateo/3'],['Juan 1,28–34','juan/1']],'La marca muestra la zona tradicional de Betania al otro lado del Jordán.'],
 [1,'Desierto de Judea','Cuarenta días en el desierto',35.414,31.868,'Después del bautismo, Jesús pasó cuarenta días en el desierto. Allí rechazó las tentaciones respondiendo con las Escrituras.',[['Mateo 4,1–11','mateo/4'],['Lucas 4,1–13','lucas/4']],'Ubicación regional aproximada.'],
 [1,'Caná','El agua se convierte en vino',35.342,32.747,'María estaba en la boda, y Jesús y los discípulos que ya lo seguían también fueron invitados. Durante la fiesta se acabó el vino. María se lo dijo a Jesús y él pidió a los servidores que llenaran las tinajas de agua. Juan presenta lo que sucedió como el primero de sus signos.',[['Juan 2,1–13','juan/2']],'Juan 1,35–51 narra el encuentro con los primeros discípulos antes de la boda. Juan 2,2 dice que los discípulos fueron invitados, pero no menciona a los Doce como grupo. Caná se marca en Kafr Kanna según una identificación tradicional.'],
 [1,'Pozo de Jacob · Samaria','Jesús y la mujer samaritana',35.2853,32.2095,'Después de la boda de Caná y de su viaje a Jerusalén, Jesús salió de Judea rumbo a Galilea. Al pasar por Samaria, se detuvo en el pozo de Jacob, cerca de Sicar. Sus discípulos fueron al pueblo a comprar comida. Mientras tanto, Jesús conversó con una mujer samaritana sobre el agua viva. Ella contó lo sucedido en su pueblo y muchos fueron a escucharlo.',[['Juan 2,12–13','juan/2'],['Juan 4,1–43','juan/4']],'La marca señala el lugar tradicional del pozo, en Balata, al este de Nablus. Juan distingue el pozo del pueblo cercano de Sicar. Juan 4,8.27 habla de discípulos; no precisa cuántos eran ni sitúa el encuentro respecto de la elección de los Doce.'],
 [2,'Cafarnaúm','Jesús enseña y sana',35.568,32.892,'Jesús enseñó en la sinagoga de Cafarnaúm. Después fue con Santiago y Juan a casa de Simón y Andrés, donde sanó a la suegra de Simón. Al atardecer le llevaron a otros enfermos.',[['Marcos 1,21–34','marcos/1'],['Lucas 4,31–41','lucas/4']],'Para este tramo, el recorrido sigue a Marcos y Lucas. Mateo narra la curación de la suegra de Pedro después del Sermón de la Montaña (Mateo 8,14–17).'],
 [2,'Naín','El hijo de la viuda de Naín',35.350,32.630,'Al encontrarse con un cortejo fúnebre, Jesús se compadeció de una viuda que había perdido a su hijo único. Le devolvió la vida al joven y se lo entregó a su madre.',[['Lucas 7,11–17','lucas/7']]],
 [2,'Colinas de Galilea','El Sermón de la Montaña',35.553,32.902,'En el monte, Jesús proclamó las bienaventuranzas y enseñó a sus discípulos a orar, a perdonar y a amar a sus enemigos.',[['Mateo 5–7','mateo/5'],['Lucas 6,12–23','lucas/6']],'Mateo no indica si el Sermón de la Montaña fue antes o después de la elección. Lucas sitúa enseñanzas parecidas en una llanura después de elegir a los Doce; eso no prueba que Mateo y Lucas describan el mismo momento. La marca señala una zona tradicional.'],
 [2,'Mar de Galilea','Jesús calma la tormenta',35.601,32.805,'Una tormenta sorprendió a los discípulos que iban con Jesús en la barca. Él calmó el viento y el agua, y los discípulos se preguntaron quién era.',[['Marcos 4,35–41','marcos/4'],['Lucas 8,22–25','lucas/8']],'Marcos y Lucas narran la tormenta después de la elección de los Doce. El punto del lago es ilustrativo.'],
 [2,'Cesarea de Filipo','Pedro reconoce a Jesús como el Hijo de Dios',35.694,33.248,'En la región de Cesarea de Filipo, Jesús preguntó a sus discípulos quién decían que era él. Pedro, que ya lo seguía, respondió: «Tú eres el Mesías, el Hijo del Dios vivo». No era la primera vez que veía a Jesús: Juan cuenta que su hermano Andrés ya se lo había presentado.',[['Mateo 16,13–20','mateo/16'],['Juan 1,40–42','juan/1']]],
 [3,'Betania','Jesús llama a Lázaro',35.262,31.771,'Jesús llegó a Betania tras la muerte de Lázaro. Allí se encontró con Marta y María, lloró y llamó a Lázaro para que saliera del sepulcro. Más adelante se retiró con sus discípulos a Efraín.',[['Juan 11,1–44','juan/11'],['Juan 11,45–54','juan/11']]],
 [3,'Jericó','El encuentro con Zaqueo',35.458,31.872,'Zaqueo se subió a un sicómoro para ver a Jesús entre la multitud. Jesús se hospedó en su casa y Zaqueo se comprometió a compartir sus bienes y reparar el daño causado.',[['Lucas 19,1–10','lucas/19']]],
 [3,'Jerusalén','Entrada en Jerusalén',35.225,31.779,'Jesús entró en Jerusalén montado en un burrito. La multitud lo recibió extendiendo mantos y ramas en el camino.',[['Mateo 21,1–11','mateo/21'],['Juan 12,12–19','juan/12']]],
 [4,'Jerusalén · Cenáculo','La Última Cena',35.229,31.772,'Jesús se sentó a la mesa con los Doce para la cena pascual. Les dio el pan y la copa, y el Evangelio de Juan cuenta que les lavó los pies.',[['Mateo 26,17–29','mateo/26'],['Lucas 22,14–20','lucas/22'],['Juan 13,1–17','juan/13']],'La marca corresponde al lugar tradicional del Cenáculo.'],
 [4,'Getsemaní','Oración y arresto',35.240,31.779,'Jesús fue a Getsemaní con sus discípulos y se llevó consigo a Pedro y a los dos hijos de Zebedeo, Santiago y Juan, para orar. Después llegó Judas con quienes iban a arrestarlo.',[['Mateo 26,36–56','mateo/26']]],
 [4,'Jerusalén · Gólgota','Crucifixión y sepultura',35.229,31.778,'Jesús fue crucificado en el Gólgota. Después de su muerte, José de Arimatea puso su cuerpo en un sepulcro cercano.',[['Juan 19,16–42','juan/19'],['Lucas 23,32–43','lucas/23']],'La marca corresponde al lugar tradicional del Santo Sepulcro.'],
 [4,'Jerusalén · Sepulcro','La Resurrección',35.229,31.778,'Al amanecer, María Magdalena fue al sepulcro y encontró la piedra retirada. Más tarde, el relato de Juan cuenta que Jesús resucitado la llamó por su nombre.',[['Juan 20,1–18','juan/20']]],
 [5,'Emaús','Jesús acompaña a dos discípulos',35.162,31.839,'Dos discípulos iban a Emaús cuando Jesús se unió a ellos en el camino. Lo reconocieron al partir el pan. Regresaron a Jerusalén y encontraron reunidos a los Once y a sus compañeros.',[['Lucas 24,13–35','lucas/24']],'Se han propuesto varias ubicaciones para Emaús. Se muestra una de ellas, al noroeste de Jerusalén.'],
 [5,'Mar de Galilea','El encuentro junto al lago',35.551,32.871,'Siete discípulos salieron a pescar. Al amanecer, Jesús resucitado les indicó dónde echar la red. Después compartió con ellos pan y pescado a la orilla del lago y habló con Pedro.',[['Juan 21,1–19','juan/21']],'La marca señala una zona tradicional en la ribera norte.'],
 [5,'Monte de los Olivos','La Ascensión',35.245,31.778,'Jesús bendijo a sus discípulos y fue elevado al cielo. Lucas sitúa la despedida hacia Betania y Hechos menciona que los discípulos regresaron a Jerusalén desde el monte de los Olivos.',[['Lucas 24,50–53','lucas/24'],['Hechos 1,6–12','hechos/1']],'Hechos sitúa la Ascensión después de cuarenta días de apariciones. Seguimos ese marco para incluir las apariciones narradas por Juan. La marca señala el monte de los Olivos, cerca de Betania.']
].map(([phase, place, title, lon, lat, description, links, note], index) => ({phase,place,title,lon,lat,description,links,note,art:index+1}));

const illustrations = [
 'María y José velan al niño Jesús junto al pesebre iluminado por una lámpara.',
 'Simeón sostiene al niño Jesús ante María y José en el Templo.',
 'José guía el burro que lleva a María y al niño por un camino desértico.',
 'Jesús de niño acompaña a María y José en una casa de Nazaret.',
 'Jesús de doce años conversa con los maestros reunidos en el Templo.',
 'Juan bautiza a Jesús en el Jordán mientras una paloma vuela sobre ellos.',
 'Jesús permanece solo en el paisaje rocoso del desierto de Judea.',
 'Jesús y María observan las tinajas durante la boda de Caná.',
 'Jesús conversa con la mujer samaritana junto a un pozo de piedra.',
 'Jesús enseña a la gente reunida en la sinagoga de Cafarnaúm.',
 'Jesús toma la mano del joven de Naín cerca de su madre.',
 'Jesús habla a una multitud sentada en una ladera de Galilea.',
 'Jesús de pie en una barca mientras las olas la rodean.',
 'Pedro habla con Jesús ante sus compañeros, cerca de Cesarea de Filipo.',
 'Lázaro sale del sepulcro excavado en la roca mientras Jesús lo llama.',
 'Zaqueo mira a Jesús desde las ramas de un árbol.',
 'Jesús entra en Jerusalén en un burro, entre personas con ramas.',
 'Jesús comparte el pan con los discípulos en un salón iluminado por lámparas.',
 'Jesús ora de rodillas bajo los olivos de Getsemaní.',
 'Se ven tres cruces a lo lejos sobre la colina del Gólgota.',
 'María Magdalena se encuentra con Jesús resucitado cerca del sepulcro.',
 'Jesús y dos discípulos recorren un camino rural hacia Emaús.',
 'Jesús comparte la comida con los pescadores alrededor de una fogata junto al lago.',
 'Los discípulos miran a Jesús elevarse en una nube sobre el monte de los Olivos.'
];

episodeCatalog.push(
 {art:25, phase:2, place:'Orilla del mar de Galilea', title:'Jesús llama a los pescadores de Galilea',
  lon:35.548,lat:32.855,description:'A orillas del lago, Jesús llamó a Simón Pedro y Andrés mientras pescaban. Más adelante llamó a Santiago y Juan, que estaban en la barca con su padre. Los cuatro dejaron sus redes para seguirlo.',
  links:[['Mateo 4,18–22'],['Marcos 1,16–20']], note:'Mateo y Marcos narran el llamado junto al lago. Juan presenta el encuentro con Andrés y Simón antes de Caná. Lucas cuenta el llamado en el contexto de la pesca milagrosa. Los pasajes ofrecen distintos relatos del comienzo del seguimiento.'},
 {art:26, phase:2, place:'Colinas de Galilea',title:'Jesús completa el grupo de los Doce apóstoles',
  lon:35.491,lat:32.896,description:'Jesús pasó la noche en oración. Al amanecer, de entre los discípulos que ya lo seguían escogió a doce y les dio el nombre de apóstoles. Entre ellos estaban Simón Pedro, Andrés y Felipe, que aparecen al comienzo del ministerio.',
  links:[['Lucas 6,12–16'],['Marcos 3,13–19']], note:'Esta es la elección formal de los Doce, no el primer encuentro con los discípulos. Lucas 6,13 dice que Jesús los escogió de entre quienes ya lo seguían. El texto no identifica el monte; la marca señala la región de Galilea.'},
 {art:27, phase:2, place:'Aldeas de Galilea',title:'Los envía de dos en dos',
  lon:35.420,lat:32.813,description:'Jesús envió a los Doce de dos en dos. Ya los había escogido. Recorrieron las aldeas anunciando la conversión y atendiendo a los enfermos.',
  links:[['Marcos 6,6–13'],['Lucas 9,1–6']],note:'La marca representa la región que recorrieron.'},
 {art:28, phase:2, place:'Ribera del mar de Galilea',title:'La multiplicación de los panes y los peces',
  lon:35.653,lat:32.897,description:'Tras regresar de su misión, los Doce acompañaron a Jesús hacia Betsaida. Cuando la multitud necesitó alimento, Andrés señaló a un muchacho con cinco panes y dos peces. Jesús dio gracias y compartió la comida. Los discípulos recogieron lo que sobró.',
  links:[['Lucas 9,10–17'],['Juan 6,1–14'],['Marcos 6,30–44']],note:'Lucas 9,10–17 dice que los apóstoles ya habían regresado de la misión. Sitúa el episodio cerca de Betsaida; la marca es orientativa.'},
 {art:29, phase:2, place:'Mar de Galilea',title:'Jesús camina sobre el agua',
  lon:35.591,lat:32.795,description:'Después de despedir a la multitud, Jesús se acercó a la barca caminando sobre el agua. Mateo cuenta que Pedro salió a su encuentro y que Jesús lo sostuvo cuando empezó a hundirse.',
  links:[['Mateo 14,22–33'],['Juan 6,16–21']],note:'La posición sobre el lago es simbólica.'},
 {art:30, phase:2, place:'Monte Tabor · sitio tradicional',title:'La Transfiguración',
  lon:35.391,lat:32.687,description:'Jesús subió a un monte con Pedro, Santiago y Juan. Allí se transfiguró ante ellos y aparecieron Moisés y Elías. Una voz desde la nube les pidió que lo escucharan.',
  links:[['Mateo 17,1–9']],note:'Mateo no identifica el monte. La marca usa la ubicación tradicional en el monte Tabor. Mateo sitúa la Transfiguración seis días después de lo narrado en el tramo anterior.'}
);
illustrations.push(
 'Jesús llama a los pescadores junto a las barcas y las redes.',
 'Jesús reúne a los Doce en una colina de Galilea al amanecer.',
 'Los discípulos parten por un camino bordeado de olivos.',
 'Jesús y sus discípulos reparten panes y peces en una ladera.',
 'Jesús camina sobre el lago y se acerca a Pedro y a los discípulos de la barca.',
 'Jesús aparece luminoso entre Moisés y Elías mientras tres discípulos observan.'
);

episodeCatalog.push(
 {art:31, phase:0, place:'Belén', title:'La visita de los Tres Reyes Magos',
  lon:35.205,lat:31.705,description:'Unos magos de Oriente siguieron la estrella hasta encontrar al niño Jesús con María. Se postraron y le ofrecieron oro, incienso y mirra.',
  links:[['Mateo 2,1–12']],note:'Mateo menciona tres regalos. La tradición representa a tres Reyes Magos. La visita se sitúa aquí después de la Presentación al combinar el relato de Mateo con el de Lucas.'},
 {art:32, phase:2, place:'Lago de Genesaret', title:'La pesca milagrosa',
  lon:35.558,lat:32.840,description:'Después de enseñar desde la barca de Simón, Jesús le pidió que echara las redes de nuevo. La pesca fue tan abundante que llamaron a la otra barca para que los ayudara. Simón, Santiago y Juan dejaron todo y lo siguieron.',
  links:[['Lucas 5,1–11']],note:'Lucas sitúa el llamado de los pescadores en esta pesca, después de la actividad en Cafarnaúm. Marcos narra el llamado antes de Cafarnaúm. Esta estampa y la del llamado a la orilla muestran dos relatos del comienzo del seguimiento; no sabemos si fueron dos llamadas separadas. Juan 21 cuenta otra pesca después de la Resurrección.'},
 {art:33, phase:2, place:'Cafarnaúm y alrededores', title:'Jesús llama a Mateo',
  lon:35.565,lat:32.895,description:'Jesús vio a Mateo sentado en el puesto de impuestos y le pidió que lo siguiera. Mateo se levantó y fue con él. Después, Jesús compartió la mesa con publicanos y otras personas.',
  links:[['Mateo 9,9–13'],['Marcos 2,13–17'],['Lucas 5,27–32']],note:'La marca indica el entorno de Cafarnaúm. Marcos y Lucas llaman Leví al recaudador. Lucas menciona a Mateo en la lista de los Doce (Lucas 6,15).'},
 {art:34, phase:3, place:'Jericó', title:'Jesús sana a Bartimeo',
  lon:35.468,lat:31.861,description:'En el camino de Jericó, Bartimeo pidió a gritos que Jesús se compadeciera de él. Jesús se detuvo y lo llamó. Bartimeo recobró la vista y lo siguió por el camino.',
  links:[['Lucas 18,35–43'],['Marcos 10,46–52']],note:'Seguimos la secuencia de Lucas, que narra la curación al acercarse a Jericó, antes de Zaqueo. Marcos llama Bartimeo al hombre y sitúa el encuentro al salir de la ciudad. El punto del mapa es aproximado.'}
);
illustrations.push(
 'Tres magos presentan sus regalos al niño Jesús y a María en Belén.',
 'Pescadores recogen una red llena de peces entre dos barcas del lago.',
 'Jesús se acerca al puesto de impuestos de Mateo.',
 'Jesús se detiene junto a Bartimeo en el camino de Jericó.'
);


episodeCatalog.push({
  art:35, phase:1, place:'Betania al otro lado del Jordán', title:'Los primeros discípulos siguen a Jesús',
  lon:35.558,lat:31.837,
  description:'Dos discípulos de Juan el Bautista oyeron su testimonio y siguieron a Jesús. Uno era Andrés, que llevó a su hermano Simón ante Jesús. Después, cuando Jesús se disponía a ir a Galilea, llamó a Felipe. Felipe le habló de Jesús a Natanael y lo invitó a conocerlo.',
  links:[['Juan 1,28–42'],['Juan 1,43–51']],
  note:'La marca señala la zona tradicional donde Juan bautizaba, como referencia para el encuentro con Andrés y Simón. El relato continúa con Felipe y Natanael rumbo a Galilea.'
});
illustrations.push('Andrés lleva a su hermano Simón a conocer a Jesús cerca del Jordán.');

episodeCatalog.push(
{"art": 36, "phase": 2, "place": "Orilla oriental del mar de Galilea", "title": "Jesús libera al hombre de Gerasa", "lon": 35.674, "lat": 32.816, "description": "Después de calmar la tormenta, Jesús llegó a la otra orilla del lago. Allí liberó a un hombre atormentado por espíritus que se llamaban Legión. El hombre contó por la Decápolis lo que Jesús había hecho por él.", "links": [["Marcos 5,1–20"]], "note": "Marcos sitúa el encuentro al desembarcar. El punto indica una zona aproximada de la orilla oriental, no la ciudad de Gerasa."},
{"art": 37, "phase": 2, "place": "Orilla occidental del mar de Galilea", "title": "La mujer que toca el manto de Jesús", "lon": 35.529, "lat": 32.876, "description": "De regreso al otro lado del lago, Jesús iba a casa de Jairo. Una mujer que llevaba doce años enferma tocó su manto entre la multitud y quedó curada. Jesús la despidió en paz.", "links": [["Lucas 8,40–48"]], "note": "Marcos y Lucas sitúan la curación en el camino hacia la casa de Jairo. El lugar es aproximado."},
{"art": 38, "phase": 2, "place": "Orilla occidental del mar de Galilea", "title": "Jesús devuelve la vida a la hija de Jairo", "lon": 35.529, "lat": 32.876, "description": "En casa de Jairo, Jesús tomó a la niña de la mano y le dijo que se levantara. Ella se levantó y Jesús pidió que le dieran de comer. Sus padres quedaron asombrados.", "links": [["Lucas 8,49–56"]], "note": "La escena sigue a la curación de la mujer. Lucas narra después el envío de los Doce. El punto señala un entorno aproximado."},
{"art": 39, "phase": 2, "place": "Decápolis", "title": "Jesús devuelve el oído a un hombre", "lon": 35.735, "lat": 32.802, "description": "Al atravesar la Decápolis, le llevaron a Jesús a un hombre sordo que apenas podía hablar. Jesús lo apartó de la gente y dijo: «Effetá», que significa «ábrete». El hombre pudo oír y hablar con claridad.", "links": [["Marcos 7,31–37"]], "note": "Marcos sitúa el episodio en el viaje de vuelta hacia el lago, después de Tiro y Sidón. La ubicación del mapa es regional."},
{"art": 40, "phase": 2, "place": "Entorno de la Decápolis", "title": "Jesús reparte siete panes entre cuatro mil", "lon": 35.761, "lat": 32.758, "description": "Jesús vio que la multitud llevaba tres días con él y tenía hambre. Dio gracias por siete panes y los entregó a sus discípulos para repartirlos. También repartieron unos peces. Comieron unas cuatro mil personas y sobraron siete canastas.", "links": [["Marcos 8,1–10"]], "note": "Marcos lo narra después de la curación en la Decápolis. Su cercanía en el relato orienta esta ubicación aproximada."},
{"art": 41, "phase": 2, "place": "Betsaida y alrededores", "title": "Jesús devuelve la vista a un ciego en Betsaida", "lon": 35.621, "lat": 32.911, "description": "En Betsaida, Jesús llevó de la mano a un ciego fuera de la aldea. Tras el primer gesto, el hombre veía figuras borrosas. Jesús volvió a ponerle las manos sobre los ojos y el hombre recuperó la vista.", "links": [["Marcos 8,22–26"]], "note": "Marcos lo sitúa después de los siete panes y antes de la confesión de Pedro. El marcador señala el entorno de Betsaida."}
);
illustrations.push("Jesús libera al hombre de Gerasa", "La mujer que toca el manto de Jesús", "Jesús devuelve la vida a la hija de Jairo", "Jesús devuelve el oído a un hombre", "Jesús reparte siete panes entre cuatro mil", "Jesús devuelve la vista a un ciego en Betsaida");

// One explicit narrative sequence. IDs stay tied to artwork, scenes, and region links.
const originalItinerary = [
  1, 2, 31, 3, 4, 5,                     // Infancia
  6, 7, 35, 8, 9,                            // Bautismo y comienzo del ministerio
  25, 10, 32, 33, 26, 12, 11, 13, 27, 28, 29, 14, 30, // Galilea y alrededores
  15, 34, 16, 17,                         // Camino a Jerusalén
  18, 19, 20, 21,                         // Pasión y Resurrección
  22, 23, 24                             // Apariciones y Ascensión
];
const episodesByArt = new Map(episodeCatalog.map(episode=>[episode.art,episode]));
const additionsAfter = new Map([[13,[36,37,38]],[29,[39,40,41]]]);
const itinerary = originalItinerary.flatMap(art=>[art,...(additionsAfter.get(art)||[])]);
const narrationNumber = new Map([...originalItinerary,36,37,38,39,40,41].map((art,index)=>[art,index+1]));
const events = itinerary.map(art=>episodesByArt.get(art));


const episodeCompany = {
  6:'El relato del bautismo menciona a Juan el Bautista. La elección de los Doce ocurre más adelante.',
  7:'Los relatos del desierto se centran en Jesús. La elección de los Doce ocurre más adelante.',
  33:'Mateo es llamado en este episodio, antes de la elección de los Doce. El relato menciona también a otros discípulos en la comida, sin enumerarlos.',
  16:'Lucas menciona a Zaqueo y a la gente que murmuraba. No identifica discípulos presentes.',
  17:'Jesús envía a dos discípulos por el animal, según Mateo. El relato no da sus nombres.',
  20:'Juan menciona al discípulo amado junto a la cruz sin dar su nombre. Los relatos de la sepultura identifican a José de Arimatea y Juan menciona también a Nicodemo.',
  21:'Los relatos del sepulcro nombran a mujeres, entre ellas María Magdalena. Juan narra después la llegada de Pedro y el discípulo amado.',
  24:'Hechos presenta a los apóstoles con Jesús y enumera a los Once al volver a Jerusalén. Matías se incorpora después.',

  36:"Los discípulos acompañaban a Jesús en la travesía anterior. Marcos no indica quiénes desembarcaron ni si estaban los Doce completos.",
  37:"Lucas nombra a Pedro en la conversación sobre quién tocó a Jesús. No enumera a los demás.",
  38:"Pedro, Santiago y Juan entran con Jesús, junto con el padre y la madre de la niña.",
  39:"Jesús aparta al hombre de la multitud para sanarlo a solas. Marcos no nombra discípulos en esta escena.",
  40:"Marcos menciona a discípulos que reparten el alimento. No da nombres ni confirma que estuvieran los Doce.",
  41:"Marcos menciona a los discípulos en la travesía anterior, pero no dice quién acompañó a Jesús fuera de la aldea.",
  11:'Lucas menciona a los discípulos y a una multitud en el camino a Naín. No enumera a los discípulos.',
  14:'Mateo menciona a los discípulos y nombra a Simón Pedro, que responde. No enumera a todos los presentes.',
  15:'Juan menciona a los discípulos. Tomás es el único a quien nombra en la conversación previa al viaje.',
  29:'Mateo nombra a Pedro y menciona a quienes estaban en la barca. No enumera a todo el grupo.',
  34:'Marcos menciona a los discípulos junto a Jesús y a una multitud. No da sus nombres.',

  35:'Andrés y otro discípulo de Juan. El relato continúa con Simón, Felipe y Natanael.',
  8:'Juan menciona a los discípulos invitados a la boda sin enumerarlos.',
  9:'Juan menciona a los discípulos que fueron al pueblo a comprar comida.',
  25:'Simón Pedro, Andrés, Santiago y Juan, según Mateo y Marcos.',
  10:'Simón, Andrés, Santiago y Juan aparecen en el relato de Marcos.',
  32:'Lucas nombra a Simón, Santiago y Juan.',
  26:'Jesús elige al grupo de los Doce de entre sus discípulos.',
  12:'Mateo menciona discípulos y una multitud. No identifica aquí a los discípulos como el grupo de los Doce.',
  13:'Marcos menciona a los discípulos en la barca, sin precisar cuántos.',
  27:'Jesús envía a los Doce.',
  28:'Lucas menciona a los Doce después de su regreso. Juan nombra a Felipe y a Andrés.',
  30:'Pedro, Santiago y Juan.',
  18:'Mateo dice que Jesús se sentó a la mesa con los Doce.',
  19:'Pedro, Santiago y Juan acompañan a Jesús más adentro del huerto. Judas llega después.',
  22:'Dos discípulos caminan a Emaús. Al volver a Jerusalén se reúnen con los Once y sus compañeros.',
  23:'Simón Pedro, Tomás, Natanael, los dos hijos de Zebedeo y otros dos discípulos.'
};
