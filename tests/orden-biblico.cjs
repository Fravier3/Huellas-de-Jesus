const assert=require('node:assert/strict');
const fs=require('node:fs');const vm=require('node:vm');
const sandbox=vm.createContext({});
vm.runInContext(fs.readFileSync('dist/data.js','utf8')+"\nglobalThis.check={events,episodeCompany};",sandbox);
const {events,episodeCompany}=sandbox.check;
const index=id=>events.findIndex(e=>e.art===id);
assert.equal(events.length,41);
assert.equal(new Set(events.map(e=>e.art)).size,41);
assert.equal(events[0].art,1,'Belén');
assert.equal(events.at(-1).art,24,'Ascensión');
assert.equal(index(26),15,'Elección de los Doce: estampa 16');
assert.ok(index(9)<index(26),'Samaría precede a la escena de los Doce en el recorrido');
assert.equal(events[index(26)].title,'Jesús completa el grupo de los Doce apóstoles');
for(const [a,b] of [
 [35,8],[8,9],               // Juan 1,35–51 → 2,1–11 → 4,1–43
 [25,10],                    // Marcos 1,16–34
 [10,32],[32,33],[33,26],     // Lucas 4,31–41 → 5,1–32 → 6,12–16
 [26,13],[13,36],[36,37],[37,38],[38,27],[27,28],[29,39],[39,40],[40,41],[41,14],     // Marcos 3,13–19 → 4,35–41 → 6,7–44
 [28,29],[14,30],            // Mateo 14,13–33; Mateo 16,13–17,9
 [26,18],[18,19],[19,20],     // Doce en la Cena; el arresto y la cruz siguen
 [15,17],[16,17],[20,21],[21,22],[21,23] // Cruces verificables, sin ordenar Lázaro frente a Zaqueo
])assert.ok(index(a)<index(b),a+' debe estar antes que '+b);
assert.match(episodeCompany[12],/No identifica/);
assert.equal(events[index(14)].art,14);
assert.equal(events[index(14)].title,'Pedro reconoce a Jesús como el Hijo de Dios');
assert.match(events[index(14)].description,/que ya lo seguía.*el Hijo del Dios vivo.*Andrés/);
assert.deepEqual(Array.from(events[index(14)].links,link=>link[0]),['Mateo 16,13–20','Juan 1,40–42']);
console.log('41 estampas sin duplicados; elección de los Doce y orden de los milagros comprobados.');
