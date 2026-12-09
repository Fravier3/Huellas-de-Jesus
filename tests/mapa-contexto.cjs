const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const s=vm.createContext({});
for(const f of ['geography','regions','places'])
 vm.runInContext(fs.readFileSync('dist/'+f+'.js','utf8'),s);
vm.runInContext('this.check={placeLayers,regionAt,egyptNileLines}',s);
const {placeLayers,regionAt,egyptNileLines}=s.check;
const active=[['egipto',['alejandria','pelusio','menfis','heliopolis','bubastis']],['samaria',['sebaste','siquen','gerizim','pozo-jacob']]];
for(const [region,ids] of active){
 const cat=placeLayers.get(region);
 assert.ok(cat.filter(x=>x.kind==='zone').every(x=>x.outline.length>3&&x.detail&&x.source));
 for(const id of ids){
  const site=cat.find(x=>x.id===id);
  assert.equal(site.kind,'site');
  assert.equal(regionAt(...site.coords)?.id,region);
  assert.equal(site.outline.length,0);
  assert.ok(/^https:\/\//.test(site.source[1]));
 }
}
assert.ok(egyptNileLines.every(line=>line.length>10));
const html=fs.readFileSync('dist/index.html','utf8'),app=fs.readFileSync('dist/app.js','utf8'),css=fs.readFileSync('dist/style.css','utf8');
for(const id of ['open-historical-context','map-scene-image','region-precision'])
 assert.ok(html.includes('id="'+id+'"')&&app.includes("$('"+id+"')"));
assert.ok(css.includes('prefers-reduced-motion:no-preference'));
assert.ok(app.includes("matchMedia('(prefers-reduced-motion: reduce)')"));
assert.ok(app.includes('drawWaterMotion'));
assert.match(html,/id="water-motion" type="checkbox" checked/);
assert.ok(!html.includes('rotate-model'));
console.log('Sitios históricos, zonas de referencia, Nilo, escenas y reducción de movimiento verificados.');
