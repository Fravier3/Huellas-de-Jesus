const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const base='https://example.invalid/Huellas-de-Jesus/';
const html=fs.readFileSync('dist/index.html','utf8');
const app=fs.readFileSync('dist/app.js','utf8');
const worker=fs.readFileSync('dist/sw.js','utf8');
const manifest=JSON.parse(fs.readFileSync('dist/manifest.webmanifest','utf8'));
const sandbox=vm.createContext({URL,self:{registration:{scope:base},addEventListener(){}}});
vm.runInContext(worker+"\nglobalThis.resources=assets; globalThis.cacheId=version;",sandbox);
assert.equal(sandbox.resources.filter(x=>x.startsWith('./estampas/')).length,41);
assert.equal(sandbox.resources.filter(x=>x.startsWith('./mini-escenas/')).length,41);
assert.equal(sandbox.resources.filter(x=>x.startsWith('./narracion/')).length,41);
for(const f of ['mini-escenas','actores','movimientos','tela','camara']) assert.ok(sandbox.resources.some(x=>x.startsWith('./'+f+'.js?v=')));
const version=sandbox.cacheId.match(/v(\d+)$/)[1];
assert.equal(manifest.start_url,'./');
assert.equal(manifest.scope,'./');
assert.equal(manifest.display,'standalone');
assert.match(html,/rel="apple-touch-icon" sizes="180x180" href="apple-touch-icon.png"/);
assert.match(html,/href="#route-panel"/);
assert.match(html,/id="view-head"[\s\S]+?id="read-stop"[\s\S]+?id="map" data-mode/);
assert.doesNotMatch(html,/id="(?:map-key|scene-controls)"/);
assert.match(html,/id="about-dialog"[\s\S]+?aria-label="Leyenda del mapa"/);
for(const url of [...Array.from(html.matchAll(/(?:src|href)="([^"]+)"/g),match=>match[1]),...sandbox.resources, ...manifest.icons.map(icon=>icon.src)]){
  if(url.startsWith('https:')||url.startsWith('#')) continue;
  const resolved=new URL(url,base);
  assert.ok(resolved.href.startsWith(base),url+' sale del subdirectorio');
  const relative=resolved.pathname.slice(new URL(base).pathname.length)||'index.html';
  assert.ok(fs.existsSync('dist/'+relative),url+' no existe');
  if(resolved.searchParams.has('v')) assert.equal(resolved.searchParams.get('v'),version,url+' no coincide con versión del caché');
}
assert.ok(app.includes('relieve.webp?v='+version));
const assets=new Set(Array.from(sandbox.resources,url=>new URL(url,base).href));
for(const icon of [...manifest.icons,{src:'apple-touch-icon.png',sizes:'180x180'}]){
  const dims=icon.sizes.split('x').map(Number);
  const bytes=fs.readFileSync('dist/'+icon.src);
  assert.deepEqual([bytes.readUInt32BE(16),bytes.readUInt32BE(20)],dims,icon.src);
  assert.ok(assets.has(new URL(icon.src,base).href),icon.src+' no está en caché');
}
console.log('GitHub Pages: rutas relativas, 41 artes, alcance, versiones y cuatro iconos verificados.');
