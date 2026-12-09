const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const s=vm.createContext({});
for(const n of ['data','geography','atlas','movimientos'])
  vm.runInContext(fs.readFileSync('dist/'+n+'.js','utf8'),s);
const {events,physicalLakes,sceneMotion,judeanHillRoute}=vm.runInContext('({events,physicalLakes,sceneMotion,judeanHillRoute})',s);
assert.equal(Object.keys(sceneMotion).length,events.length);
const types=new Set(['patch','stream','ripple','drift','glint']);
for(let i=1;i<=events.length;i++){
  const scene=sceneMotion[i];
  assert.ok(scene&&scene.label.length>4&&scene.effects.length&&scene.effects.length<=3,'Faltan efectos en '+i);
  for(const fx of scene.effects){
    assert.ok(types.has(fx.kind)&&fx.seconds>=.5&&fx.seconds<10,'Efecto inválido '+i);
    if(fx.kind==='patch'||fx.kind==='stream')assert.match(fx.d,/^M[\d\s]/i);
    if(fx.kind==='patch')assert.ok(Math.abs(fx.dx??0)+Math.abs(fx.dy??0)+Math.abs(fx.angle??0)>0);
    else assert.match(fx.color,/^#[0-9a-f]{3,8}$/i);
  }
}
for(const n of [1,2]){
  const gesture=sceneMotion[n].effects.filter(fx=>fx.kind==='patch');
  assert.ok(gesture.length>=2);
  assert.ok(gesture.some(fx=>fx.cutout&&Math.hypot(fx.dx,fx.dy)>5&&fx.angle>=9),'tela visiblemente separada #'+n);
  assert.ok(gesture.every(fx=>fx.seconds>=2.6&&fx.seconds<=3.7&&fx.delay<0),'movimiento perceptible al llegar #'+n);
}
const css=fs.readFileSync('dist/style.css','utf8');
assert.match(css,/\.map\[data-mode="route"\]\.at-stop \.marker:not\(\.active\) \.marker-name\s*\{\s*opacity:\.24/);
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
assert.deepEqual(Array.from(events.entries()).filter(([,e])=>inWater([e.lon,e.lat])).map(([i])=>i+1),lakeStops.map(([i])=>i));
for(const [i,lon,lat] of lakeStops) assert.deepEqual([events[i-1].lon,events[i-1].lat],[lon,lat]);
for(const i of [13,15])assert.equal(inWater([events[i-1].lon,events[i-1].lat]),false);
for(let i=1;i<=2;i++){
  const [a,b]=[judeanHillRoute[i-1],judeanHillRoute[i]];
  for(let p=0;p<=1;p+=.01)assert.equal(inWater([a[0]+(b[0]-a[0])*p,a[1]+(b[1]-a[1])*p]),false);
}
console.log('35 movimientos internos; Cafarnaúm y Mateo en tierra; cinco paradas vinculadas al lago intactas.');
