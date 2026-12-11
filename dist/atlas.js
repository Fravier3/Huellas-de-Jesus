const jordan = [[35.64,33.30],[35.633,33.235],[35.627,33.16],[35.604,33.094],[35.63,33.051],[35.613,32.996],[35.607,32.941],[35.60,32.895]];
const jordanSouth = [[35.599,32.714],[35.566,32.672],[35.563,32.621],[35.567,32.56],[35.555,32.48],[35.57,32.418],[35.554,32.337],[35.575,32.254],[35.557,32.18],[35.564,32.108],[35.548,32.04],[35.551,31.97],[35.543,31.89],[35.558,31.837],[35.54,31.805],[35.534,31.765]];
const atlasLabels = [
 ['Mar Mediterráneo',34.26,32.44,'water',-0.28],['Mar de Galilea',35.73,32.78,'water',0],['Mar Muerto',35.55,31.45,'water',-0.47],['Río Jordán',35.64,32.20,'small',-1.32],
 ['GALILEA',35.11,33.03,'region',0],['SAMARIA',35.06,32.40,'region',0],['JUDEA',34.97,31.54,'region',0],['EGIPTO',33.92,30.91,'region',0],['DECÁPOLIS',35.98,32.55,'region',0],['PEREA',35.83,31.97,'region',0],['FENICIA',35.27,33.37,'region',0],
 ['Gaza',34.445,31.51,'city',0],['Jope',34.75,32.05,'city',0],['Cesarea',34.89,32.50,'city',0],['Hebrón',35.10,31.535,'city',0],['Tiro',35.20,33.27,'city',0],
 ['Monte Hermón',35.85,33.50,'mountain',0],['Montes de Judea',34.89,31.83,'mountain',0],
 ['Desierto de Judea',35.29,31.56,'desert',0],['Néguev',34.68,30.85,'desert',0],['Sinaí',33.67,30.49,'desert',0]
];
// Longer legs use illustrative waypoints tied to both stops. This keeps the
// recorded intermediate places when artwork IDs and stop numbers differ.
const westHillRoute = [[35.23,31.91],[35.21,32.06],[35.26,32.29],[35.24,32.53]];
const judeanHillRoute = [[35.568,32.892],[35.49,32.875],[35.40,32.65],...westHillRoute.slice().reverse()];
const via = {
  '31:3': [[35.03,31.69],[34.8,31.54],[34.51,31.48],[34.29,31.32],[34.05,31.19]],
  '3:4': [[34.05,31.2],[34.29,31.35],[34.53,31.55],[34.65,31.72],[34.72,31.98],[34.87,32.27],[35.06,32.51]],
  '4:5': westHillRoute.slice().reverse(),
  '5:6': [...westHillRoute,[35.296,32.703],[35.43,32.59],[35.50,32.45],[35.52,32.2],[35.50,32.03]],
  '35:8': [[35.465,32.01],[35.48,32.29],[35.43,32.55]],
  // Juan 2,12–13 and 4,1–6: Cafarnaúm, Jerusalén, then north through Samaria.
  '8:9': [...judeanHillRoute,[35.235,31.778],...westHillRoute.slice(0,2)],
  '9:25': [[35.31,32.37],[35.38,32.60],[35.50,32.77]],
  '40:41': [[35.678,32.885]],
  '41:14': [[35.64,32.88],[35.64,33.02],[35.65,33.16]],
  '14:30': [[35.62,33.13],[35.57,32.97],[35.50,32.82]],
  '30:15': [[35.32,32.51],[35.29,32.30],[35.25,32.05],[35.23,31.91]],
  '16:17': [[35.37,31.82],[35.29,31.795],[35.254,31.773]],
  // Lucas 24,33: the disciples return to Jerusalem from Emmaus.
  '22:23': [[35.230,31.778],...westHillRoute,[35.43,32.72]],
  '23:24': [[35.43,32.72],...westHillRoute.slice().reverse()]
};
const legs = events.slice(1).map((item,index)=>{
  const previous=events[index];
  const waypoints=via[previous.art+':'+item.art]||[];
  return [[previous.lon,previous.lat],...waypoints,[item.lon,item.lat]];
});
const aspect = .848;
