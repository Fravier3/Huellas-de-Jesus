const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const crypto=require('node:crypto');
const ctx=vm.createContext({});
for(const name of ['data','mini-escenas'])
  vm.runInContext(fs.readFileSync('dist/'+name+'.js','utf8'),ctx);
const {events,miniScenes,narrationNumber}=vm.runInContext('({events,miniScenes,narrationNumber})',ctx);
assert.equal(events.length,41);
assert.equal(miniScenes.size,41);
assert.equal(new Set(Array.from(miniScenes.values(),m=>m.src)).size,41);
assert.equal(fs.readdirSync('dist/mini-escenas').length,41);
const digests=new Set(), examples=new Map([[4,'sand'],[14,'fishing'],[16,'company'],[30,'prayer'],[31,'crosses']]);
for(const [i,event] of events.entries()){
  const n=narrationNumber.get(event.art), scene=miniScenes.get(event.art), p=String(n).padStart(2,'0');
  assert.equal(scene?.src,'./mini-escenas/'+p+'.webp',event.title);
  if(examples.has(n)) assert.equal(scene.motion,examples.get(n));
  const art=fs.readFileSync('dist/'+scene.src);
  assert.equal(art.toString('ascii',8,12),'WEBP',event.title);
  const alpha=art.toString('ascii',12,16)==='VP8X'&&Boolean(art[20]&0x10);
  assert.ok(alpha,event.title+' debe tener alfa');
  assert.ok(art.length<85_000,event.title+' debe mantenerse liviana');
  digests.add(crypto.createHash('sha256').update(art).digest('hex'));
}
assert.equal(digests.size,41);
const html=fs.readFileSync('dist/index.html','utf8');
assert.ok(html.includes('id="model-panel" aria-hidden="true"'));
assert.ok(html.includes('id="scene-image"'));
assert.ok(!html.includes('map-scene-photo'));
assert.ok(html.includes('id="mini-motion" type="checkbox" checked'));
const css=fs.readFileSync('dist/style.css','utf8');
assert.ok(css.includes('.map.mini-motion-off .map-diorama'));
assert.ok(!css.includes('prefers-reduced-motion:reduce'));

console.log('41 mini escenas distintas, transparentes, livianas y vinculadas a su estampa.');
