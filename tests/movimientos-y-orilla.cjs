const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const s=vm.createContext({});
for(const n of ['data','geography','atlas','movimientos'])
  vm.runInContext(fs.readFileSync('dist/'+n+'.js','utf8'),s);
const {events,physicalLakes,sceneMotion,judeanHillRoute}=vm.runInContext('({events,physicalLakes,sceneMotion,judeanHillRoute})',s);
assert.equal(Object.keys(sceneMotion).length,events.length);
const types=new Set(['patch','stream','ripple','drift','glint']);
for(let i=1;i<=Object.keys(sceneMotion).length;i++){
  const scene=sceneMotion[i];
  assert.ok(scene&&scene.label.length>4&&(scene.effects.length||scene.fabric)&&scene.effects.length<=3,'Faltan efectos en '+i);
  for(const fx of scene.effects){
    assert.ok(types.has(fx.kind)&&fx.seconds>=.5&&fx.seconds<10,'Efecto inválido '+i);
    if(fx.kind==='patch'||fx.kind==='stream')assert.match(fx.d,/^M[\d\s]/i);
    if(fx.kind==='patch')assert.ok(Math.abs(fx.dx??0)+Math.abs(fx.dy??0)+Math.abs(fx.angle??0)>0);
    else assert.match(fx.color,/^#[0-9a-f]{3,8}$/i);
  }
}
for(const n of [1,2]){
  const regions=[sceneMotion[n].fabric].flat();
  assert.ok(regions.every(x=>x.light>.2));
  if(n===1)assert.deepEqual(regions.map(x=>x.palette||'blue'),['blue','ochre']);
  assert.equal(sceneMotion[n].effects.length,0,'sin piezas de ropa/manos superpuestas #'+n);
}
const fold=vm.runInNewContext(fs.readFileSync('dist/tela.js','utf8')+'\nfabricPixels');
const pixels=new Uint8ClampedArray(20*20*4);
for(let i=0;i<pixels.length;i+=4)pixels.set((i%80)<40?[45,68,105,255]:[178,110,62,255],i);
const output=pixels.slice();
fold(pixels,20,20,{x:25,y:50,rx:40,ry:45,dx:7,dy:4,light:.3})(output,1.35);
assert.notDeepEqual(pixels,output);
for(let i=0;i<pixels.length;i+=4)if(pixels[i]===178)assert.deepEqual(output.slice(i,i+4),pixels.slice(i,i+4),'no mueve píxeles de piel ni ropa cálida');
const css=fs.readFileSync('dist/style.css','utf8');
assert.match(css,/\.map\[data-mode="route"\]\.at-stop \.marker:not\(\.active\)\s*\{\s*opacity:\.24/);
assert.ok(sceneMotion[3].effects.some(fx=>fx.kind==='patch'),'ropa de los Reyes Magos');
assert.ok(sceneMotion[10].effects.some(fx=>fx.kind==='stream'),'vino en Caná');
assert.ok(sceneMotion[27].effects.filter(fx=>fx.kind==='patch').length>=2,'ramas de Zaqueo');
function inRing([x,y],ring){
  let inPoly=false;
  for(let i=0,j=ring.length-1;i<ring.length;j=i++){
    const [ax,ay]=ring[i],[bx,by]=ring[j];
    if((ay>y)!==(by>y)&&x<(bx-ax)*(y-ay)/(by-ay)+ax)inPoly=!inPoly;
  }
  return inPoly;
}
function inWater(pt){
  return physicalLakes.some(poly=>poly.reduce((inside,ring)=>inside!==inRing(pt,ring),false));
}
const lakeStops=[[12,35.548,32.855],[14,35.558,32.84],[19,35.601,32.805],[22,35.591,32.795],[34,35.551,32.871]];
assert.deepEqual(Array.from(events.filter(e=>inWater([e.lon,e.lat])).map(e=>e.art)),[25,32,13,29,23]);
for(const [i,lon,lat] of lakeStops){
  const event=events.find(e=>e.lon===lon&&e.lat===lat);
  assert.ok(event, "Parada del lago "+i);
}
for(const event of events.filter(e=>[10,33].includes(e.art)))assert.equal(inWater([event.lon,event.lat]),false);
for(let i=1;i<=2;i++){
  const [a,b]=[judeanHillRoute[i-1],judeanHillRoute[i]];
  for(let p=0;p<=1;p+=.01)assert.equal(inWater([a[0]+(b[0]-a[0])*p,a[1]+(b[1]-a[1])*p]),false);
}
const jose=pixels.slice();
fold(pixels,20,20,{x:74,y:47,rx:25,ry:32,clip:[[55,24],[95,24],[95,66],[55,66]],palette:'ochre',dx:7,dy:4,light:.3})(jose,1.35);
assert.notDeepEqual(pixels,jose);
for(let i=0;i<pixels.length;i+=4){
  const x=((i/4)%20)*5,y=Math.floor(i/4/20)*5;
  if(x<55||x>95||y<24||y>=66)assert.deepEqual(jose.slice(i,i+4),pixels.slice(i,i+4),'no afecta cuerpo fuera del manto');
}
console.log('41 movimientos internos; Cafarnaúm y Mateo en tierra; cinco paradas vinculadas al lago intactas.');
