const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname, '../dist/camara.js'), 'utf8'), ctx);
const {camaraEnMarcha, avanceEnMarcha} = ctx;
const start = {x: 85, y: 60, s: 8};
const wide = {x: 50, y: 76, s: 2};
const end = {x: 21, y: 27, s: 18};
const camera = phase => ({...camaraEnMarcha(start, wide, end, phase)});
const near = (a, b, epsilon = 1e-7) => assert.ok(Math.abs(a - b) < epsilon, `${a} != ${b}`);

for (const phase of [-1, 0, NaN]) assert.deepEqual(camera(phase), start);
for (const phase of [1, 2]) assert.deepEqual(camera(phase), end);
for (const phase of [.24, .35, .68]) assert.deepEqual(camera(phase), wide);
near(camera(.12).s, Math.sqrt(start.s * wide.s));
near(camera(.84).s, Math.sqrt(wide.s * end.s));

// The center, zoom, and their approximate slopes join each leg without a snap.
for (const join of [0, .24, .68, 1]) {
  const d = 1e-5;
  const left = camera(join - d), right = camera(join + d);
  for (const axis of ['x', 'y', 's']) {
    near(left[axis], right[axis]);
    near((right[axis] - left[axis]) / (2 * d), 0, 1e-4);
  }
}

assert.equal(avanceEnMarcha(-5), 0);
assert.equal(avanceEnMarcha(5), 1);
near(avanceEnMarcha(.5), .5);
let previous = 0;
for (let i = 1; i <= 1000; i++) {
  const t = i / 1000;
  const current = avanceEnMarcha(t);
  assert.ok(current > previous && current <= 1);
  // The footprints continue during pullback, wide view, and turn-in.
  const point = camera(t);
  assert.ok(Number.isFinite(point.x) && Number.isFinite(point.y) && Number.isFinite(point.s));
  assert.ok(point.s >= wide.s - 1e-7);
  previous = current;
}

console.log('Cámara de ruta: apertura, plano amplio, llegada y avance continuo comprobados.');
