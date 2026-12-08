// Builds levels.js: random boards, kept only if the solver clears them, hardest candidate per slot wins.
// Run: node tools/generate.js
const fs = require('fs'), path = require('path');
const Core = require('../core.js');

let seed = 20261208;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = a => a[Math.floor(rnd() * a.length)];

const SHAPES = [
  [[0, 0]],
  [[0, 0], [1, 0]], [[0, 0], [0, 1]],
  [[0, 0], [1, 0], [2, 0]], [[0, 0], [0, 1], [0, 2]],
  [[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [1, 1]], [[0, 0], [0, 1], [1, 1]], [[1, 0], [0, 1], [1, 1]],
  [[0, 0], [1, 0], [0, 1], [1, 1]],
  [[0, 0], [0, 1], [0, 2], [1, 2]], [[0, 0], [1, 0], [2, 0], [0, 1]], [[0, 0], [1, 0], [1, 1], [1, 2]], [[2, 0], [0, 1], [1, 1], [2, 1]],
  [[0, 0], [1, 0], [2, 0], [1, 1]], [[1, 0], [0, 1], [1, 1], [2, 1]],
];
const ext = (cells, k) => Math.max(...cells.map(c => c[k])) + 1;

function candidate(t) {
  const w = t.w, h = t.h, grid = new Int8Array(w * h);
  const walls = [];
  for (let n = ri(0, t.walls); n > 0; n--) {
    const x = ri(0, w - 1), y = ri(0, h - 1);
    if (!grid[y * w + x]) { grid[y * w + x] = 1; walls.push([x, y]); }
  }
  const blocks = [], target = Math.round(w * h * t.fill);
  let covered = 0;
  for (let tries = 0; tries < 200 && covered < target; tries++) {
    const cells = pick(SHAPES), x = ri(0, w - ext(cells, 0)), y = ri(0, h - ext(cells, 1));
    if (cells.some(([dx, dy]) => grid[(y + dy) * w + x + dx])) continue;
    cells.forEach(([dx, dy]) => (grid[(y + dy) * w + x + dx] = 1));
    blocks.push({ cells, x, y, colors: [ri(0, t.colors - 1)] });
    covered += cells.length;
  }
  if (blocks.length < t.colors) return null;
  for (let c = 0; c < t.colors; c++) blocks[c].colors = [c]; // every colour appears
  for (const b of blocks) {
    if (rnd() < t.layer) { const c2 = ri(0, t.colors - 1); if (c2 !== b.colors[0]) b.colors.push(c2); }
  }
  // One gate per colour, long enough for every block (and layer) of that colour.
  const gates = [], used = { L: new Int8Array(h), R: new Int8Array(h), U: new Int8Array(w), D: new Int8Array(w) };
  for (let c = 0; c < t.colors; c++) {
    const mine = blocks.filter(b => b.colors.includes(c));
    let placed = false;
    for (let tries = 0; tries < 30 && !placed; tries++) {
      const side = pick(['L', 'R', 'U', 'D']), horiz = side === 'L' || side === 'R';
      const span = horiz ? h : w, len = Math.max(...mine.map(b => ext(b.cells, horiz ? 1 : 0)));
      if (len > span) continue;
      const at = ri(0, span - len);
      let clash = false;
      for (let i = at; i < at + len; i++) if (used[side][i]) clash = true;
      if (clash) continue;
      for (let i = at; i < at + len; i++) used[side][i] = 1;
      gates.push({ side, at, len, color: c });
      placed = true;
    }
    if (!placed) return null;
  }
  for (const b of blocks) {
    if (b.colors.length === 1 && rnd() < t.axis) {
      const g = gates.find(g => g.color === b.colors[0]);
      b.axis = g.side === 'L' || g.side === 'R' ? 'h' : 'v';
    }
  }
  if (t.ice && blocks.length > 3) {
    for (let n = ri(1, t.ice); n > 0; n--) pick(blocks).ice = ri(1, 2);
  }
  return { w, h, walls, gates, blocks };
}

const TIERS = [
  { n: 4, w: 5, h: 5, colors: 3, fill: 0.4, walls: 0, axis: 0, layer: 0, ice: 0, min: 4 },
  { n: 6, w: 5, h: 6, colors: 4, fill: 0.5, walls: 2, axis: 0, layer: 0, ice: 0, min: 6 },
  { n: 6, w: 6, h: 6, colors: 4, fill: 0.55, walls: 2, axis: 0.35, layer: 0, ice: 0, min: 8 },
  { n: 8, w: 6, h: 7, colors: 5, fill: 0.55, walls: 3, axis: 0.25, layer: 0.25, ice: 0, min: 9 },
  { n: 8, w: 6, h: 7, colors: 5, fill: 0.6, walls: 3, axis: 0.25, layer: 0.2, ice: 2, min: 9 },
];

// Two fixed openers that teach the rules.
const levels = [
  { w: 5, h: 5, walls: [], gates: [{ side: 'R', at: 1, len: 2, color: 0 }], blocks: [{ cells: [[0, 0], [1, 0], [0, 1], [1, 1]], x: 0, y: 1, colors: [0] }] },
  { w: 5, h: 5, walls: [[2, 2]], gates: [{ side: 'R', at: 3, len: 1, color: 0 }, { side: 'U', at: 0, len: 2, color: 1 }],
    blocks: [{ cells: [[0, 0], [1, 0]], x: 0, y: 3, colors: [0] }, { cells: [[0, 0], [1, 0]], x: 3, y: 3, colors: [1] }] },
];
for (const lv of levels) lv.par = Core.solve(lv, Core.initState(lv)).length;

for (const t of TIERS) {
  const found = [];
  const t0 = Date.now();
  for (let tries = 0; tries < 4000 && found.length < 5 * t.n && Date.now() - t0 < 100000; tries++) {
    const lv = candidate(t);
    if (!lv) continue;
    const sol = Core.solve(lv, Core.initState(lv), 8000);
    if (!sol || sol.length < t.min) continue;
    lv.par = sol.length;
    found.push(lv);
  }
  found.sort((a, b) => a.par - b.par);
  // Spread picks across the range found so difficulty climbs inside the tier.
  const chosen = [];
  const n = Math.min(t.n, found.length);
  for (let i = 0; i < n; i++) chosen.push(found[Math.floor((i + 0.5) * found.length / n)]);
  console.log(`${t.w}x${t.h}: ${found.length} candidates, par ${chosen.map(c => c.par).join(',')}`);
  levels.push(...chosen);
}

const out = `// Generated by tools/generate.js. Every level is solver-checked; par is the fewest drags.\n(function(r){var L=${JSON.stringify(levels)};if(typeof module!=='undefined'&&module.exports)module.exports=L;else r.GateLevels=L;})(typeof self!=='undefined'?self:this);\n`;
fs.writeFileSync(process.argv[2] || path.join(__dirname, '..', 'levels.js'), out);
console.log(`${levels.length} levels written`);
