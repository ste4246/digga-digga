// Builds levels.js by playing the game backwards: blocks are fed in through their gates onto an empty
// board and shuffled about, so every level has a solution by construction. A forward solve then
// measures how much shuffling a level really needs, and the most demanding candidates are kept.
// Run: for i in 0 1 2 3 4 5; do ONLY=$i node tools/generate.js; done; node tools/generate.js
const fs = require('fs'), path = require('path');
const Core = require('../core.js');

let seed = 20261209;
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
  [[1, 0], [1, 1], [0, 2], [1, 2]], [[0, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [1, 0], [0, 1], [0, 2]], [[0, 0], [1, 0], [2, 0], [2, 1]],
  [[0, 0], [1, 0], [2, 0], [1, 1]], [[1, 0], [0, 1], [1, 1], [2, 1]], [[0, 0], [0, 1], [1, 1], [0, 2]], [[1, 0], [0, 1], [1, 1], [1, 2]],
  [[0, 0], [1, 0], [1, 1], [2, 1]], [[1, 0], [2, 0], [0, 1], [1, 1]], [[0, 0], [0, 1], [1, 1], [1, 2]], [[1, 0], [0, 1], [1, 1], [0, 2]],
];
const ext = (cells, k) => Math.max(...cells.map(c => c[k])) + 1;
const HORIZ = { L: true, R: true };

// Positions block i can slide to, each with the directions used on the way there.
function reach(level, s, i) {
  const occ = Core.occupancy(level, s), w = level.w, start = s.pos[i];
  const seen = new Map([[start[1] * w + start[0], { p: start, h: false, v: false, d: 0 }]]);
  const queue = [seen.values().next().value], t = Core.cloneState(s);
  for (let q = 0; q < queue.length; q++) {
    const cur = queue[q];
    t.pos[i] = cur.p;
    for (const d of Core.DIR_KEYS) {
      if (Core.attempt(level, t, occ, i, d) !== 'move') continue;
      const np = [cur.p[0] + Core.DIRS[d][0], cur.p[1] + Core.DIRS[d][1]], id = np[1] * w + np[0];
      if (seen.has(id)) continue;
      const n = { p: np, h: cur.h || !!HORIZ[d], v: cur.v || !HORIZ[d], d: cur.d + 1 };
      seen.set(id, n); queue.push(n);
    }
  }
  return queue.slice(1);
}

function build(t) {
  const w = t.w, h = t.h;
  // Gates first: one per colour, no overlaps along an edge.
  const gates = [], used = { L: new Int8Array(h), R: new Int8Array(h), U: new Int8Array(w), D: new Int8Array(w) };
  for (let c = 0; c < t.colors; c++) {
    for (let tries = 0; tries < 40; tries++) {
      const side = pick(['L', 'R', 'U', 'D']), span = HORIZ[side] ? h : w, len = pick(t.gateLens), at = ri(0, span - len);
      let clash = false;
      for (let i = at; i < at + len; i++) if (used[side][i]) clash = true;
      if (clash) continue;
      for (let i = at; i < at + len; i++) used[side][i] = 1;
      gates.push({ side, at, len, color: c });
      break;
    }
  }
  if (gates.length < t.colors) return null;
  const walls = [];
  for (let n = ri(0, t.walls); n > 0; n--) {
    const x = ri(0, w - 1), y = ri(0, h - 1);
    if (!walls.some(q => q[0] === x && q[1] === y)) walls.push([x, y]);
  }
  const level = { w, h, walls, gates, blocks: [] };
  const s = { pos: [], layer: [], out: [], exits: 0 };
  const meta = []; // per block: moved horizontally / vertically, events seen when it last moved
  let events = 0;
  const occAt = () => Core.occupancy(level, s);

  const slide = (i, far) => {
    const opts = reach(level, s, i);
    if (!opts.length) return false;
    let o = pick(opts);
    if (far) for (let k = 0; k < 3; k++) { const o2 = pick(opts); if (o2.d > o.d) o = o2; }
    s.pos[i] = o.p; meta[i].h = meta[i].h || o.h; meta[i].v = meta[i].v || o.v; meta[i].ev = events;
    return true;
  };

  let fails = 0;
  const target = Math.round((w * h - walls.length) * t.fill);
  let covered = 0;
  while (covered < target && fails < 60) {
    // Feed a new block in through its gate (the reverse of leaving).
    const g = pick(gates), horiz = HORIZ[g.side];
    const cells = pick(SHAPES.filter(sh => ext(sh, horiz ? 1 : 0) <= g.len && sh.length >= t.minCells));
    const along = g.at + ri(0, g.len - ext(cells, horiz ? 1 : 0));
    const x = horiz ? (g.side === 'L' ? 0 : w - ext(cells, 0)) : along, y = horiz ? along : (g.side === 'U' ? 0 : h - ext(cells, 1));
    const occ = occAt();
    if (cells.some(([dx, dy]) => occ[(y + dy) * w + x + dx] !== -1)) { fails++; shuffle(); continue; }
    const i = level.blocks.length;
    level.blocks.push({ cells, x, y, colors: [g.color] });
    s.pos.push([x, y]); s.layer.push(0); s.out.push(false);
    if (Core.attempt(level, s, occAt(), i, g.side) !== 'exit') {
      level.blocks.pop(); s.pos.pop(); s.layer.pop(); s.out.pop(); fails++; continue;
    }
    events++;
    meta.push({ h: horiz, v: !horiz, ev: events });
    covered += cells.length;
    slide(i, true);
    shuffle();
  }

  function shuffle() {
    for (let n = ri(1, t.shuffle); n > 0 && level.blocks.length; n--) {
      const i = ri(0, level.blocks.length - 1);
      if (!slide(i, false)) continue;
      // Sometimes wrap the block in a second colour where it sits against another gate.
      const b = level.blocks[i];
      if (b.colors.length === 1 && rnd() < t.layer) {
        for (const g of gates) {
          if (g.color === b.colors[0]) continue;
          b.colors = [g.color, b.colors[0]];
          if (Core.attempt(level, s, occAt(), i, g.side) === 'strip') {
            events++; meta[i].ev = events;
            if (HORIZ[g.side]) meta[i].h = true; else meta[i].v = true;
            break;
          }
          b.colors = [b.colors[1]];
        }
      }
    }
  }

  if (level.blocks.length < t.minBlocks) return null;
  level.blocks.forEach((b, i) => {
    b.x = s.pos[i][0]; b.y = s.pos[i][1];
    if (meta[i].h !== meta[i].v && rnd() < t.axis) b.axis = meta[i].h ? 'h' : 'v';
    const wait = events - meta[i].ev; // gate passes that happen before this block first has to move
    if (wait >= 1 && rnd() < t.ice) b.ice = Math.min(wait, ri(1, 4));
  });
  level.events = events;
  return level;
}

// Size and feature mix per band of levels. Later bands are bigger, fuller and use more mechanics.
const TIERS = [
  { n: 8, w: 6, h: 7, colors: 4, fill: 0.62, walls: 1, gateLens: [2, 2, 3], minCells: 2, shuffle: 2, layer: 0, axis: 0, ice: 0, minBlocks: 6 },
  { n: 16, w: 7, h: 8, colors: 5, fill: 0.68, walls: 2, gateLens: [1, 2, 2, 3], minCells: 2, shuffle: 3, layer: 0, axis: 0.3, ice: 0, minBlocks: 9 },
  { n: 24, w: 7, h: 9, colors: 6, fill: 0.72, walls: 3, gateLens: [1, 2, 2, 3], minCells: 2, shuffle: 3, layer: 0.06, axis: 0.3, ice: 0, minBlocks: 11 },
  { n: 30, w: 8, h: 9, colors: 6, fill: 0.74, walls: 3, gateLens: [1, 2, 2, 3], minCells: 2, shuffle: 4, layer: 0.06, axis: 0.3, ice: 0.12, minBlocks: 13 },
  { n: 36, w: 8, h: 10, colors: 7, fill: 0.76, walls: 4, gateLens: [1, 2, 2, 3], minCells: 2, shuffle: 4, layer: 0.07, axis: 0.3, ice: 0.14, minBlocks: 15 },
  { n: 36, w: 9, h: 11, colors: 8, fill: 0.76, walls: 5, gateLens: [1, 2, 2, 3], minCells: 2, shuffle: 4, layer: 0.07, axis: 0.3, ice: 0.14, minBlocks: 18 },
];

// Two fixed openers that teach the rules.
const levels = [
  { w: 5, h: 5, walls: [], gates: [{ side: 'R', at: 1, len: 2, color: 0 }], blocks: [{ cells: [[0, 0], [1, 0], [0, 1], [1, 1]], x: 0, y: 1, colors: [0] }] },
  { w: 5, h: 5, walls: [[2, 2]], gates: [{ side: 'R', at: 3, len: 1, color: 0 }, { side: 'U', at: 0, len: 2, color: 1 }],
    blocks: [{ cells: [[0, 0], [1, 0]], x: 0, y: 3, colors: [0] }, { cells: [[0, 0], [1, 0]], x: 3, y: 3, colors: [1] }] },
];
for (const lv of levels) lv.par = Core.solve(lv, Core.initState(lv)).length;

// How many drags beyond one per gate pass the solver needs: the rearranging a level demands.
function score(lv) {
  const sol = Core.solve(lv, Core.initState(lv), 30000, 2);
  if (!sol) return -1;
  return sol.length - lv.blocks.reduce((n, b) => n + b.colors.length, 0);
}
const fits = (b, g) => ext(b.cells, HORIZ[g.side] ? 1 : 0) <= g.len;
const setColor = (lv, b, c) => {
  b.colors = [c];
  if (b.axis) b.axis = HORIZ[lv.gates.find(g => g.color === c).side] ? 'h' : 'v';
};

// One random change that tends to tangle the board: swap or change block colours, or move a gate.
function mutate(src) {
  const lv = JSON.parse(JSON.stringify(src)), plain = lv.blocks.filter(b => b.colors.length === 1), r = rnd();
  const gateOf = c => lv.gates.find(g => g.color === c);
  if (r < 0.55) {
    const a = pick(plain), b = pick(plain);
    if (a.colors[0] === b.colors[0] || !fits(a, gateOf(b.colors[0])) || !fits(b, gateOf(a.colors[0]))) return null;
    const ca = a.colors[0];
    setColor(lv, a, b.colors[0]); setColor(lv, b, ca);
  } else if (r < 0.8) {
    const a = pick(plain), g = pick(lv.gates);
    if (g.color === a.colors[0] || !fits(a, g)) return null;
    if (plain.filter(b => b.colors[0] === a.colors[0]).length < 2) return null; // keep every gate in use
    setColor(lv, a, g.color);
  } else {
    const g = pick(lv.gates), side = pick(['L', 'R', 'U', 'D']), span = HORIZ[side] ? lv.h : lv.w;
    const mine = lv.blocks.filter(b => b.colors.includes(g.color));
    const len = Math.max(...mine.map(b => ext(b.cells, HORIZ[side] ? 1 : 0)));
    if (len > 3 || len > span) return null;
    const at = ri(0, span - len);
    if (lv.gates.some(o => o !== g && o.side === side && o.at < at + len && at < o.at + o.len)) return null;
    Object.assign(g, { side, at, len });
    mine.forEach(b => { if (b.axis) b.axis = HORIZ[side] ? 'h' : 'v'; });
  }
  return lv;
}

function climb(lv, ms) {
  let cur = lv, best = score(lv);
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    const m = mutate(cur);
    if (!m) continue;
    const sc = score(m);
    if (sc >= best) { cur = m; best = sc; }
  }
  return cur;
}

const SEC = +process.env.SEC || 10; // seconds spent toughening each level
const partFile = i => path.join(__dirname, 'parts', `tier${i}.json`);

if (process.env.ONLY !== undefined) {
  // Worker: build one tier and save it.
  const idx = +process.env.ONLY, t = TIERS[idx], pool = [];
  seed += idx * 7919;
  while (pool.length < t.n * 3) {
    const lv = build(t);
    if (!lv) continue;
    delete lv.events;
    lv.s = score(lv);
    if (lv.s >= 0) pool.push(lv);
  }
  pool.sort((a, b) => b.s - a.s);
  const chosen = pool.slice(0, t.n).map(lv => {
    delete lv.s;
    lv = climb(lv, SEC * 1000 * t.w * t.h / 80);
    const quick = Core.solve(lv, Core.initState(lv), 30000, 2), exact = Core.solve(lv, Core.initState(lv), 60000, 1);
    lv.par = exact ? exact.length : quick.length;
    lv.extra = lv.par - lv.blocks.reduce((n, b) => n + b.colors.length, 0);
    return lv;
  }).sort((a, b) => a.extra - b.extra);
  console.log(`${t.w}x${t.h}: blocks ${chosen.map(c => c.blocks.length).join(',')}; rearranging drags ${chosen.map(c => c.extra).join(',')}`);
  chosen.forEach(c => delete c.extra);
  fs.mkdirSync(path.dirname(partFile(idx)), { recursive: true });
  fs.writeFileSync(partFile(idx), JSON.stringify(chosen));
} else {
  // Merge the tiers (run each first with ONLY=<index>).
  TIERS.forEach((_, i) => levels.push(...JSON.parse(fs.readFileSync(partFile(i)))));
  // Drop gates no block uses (a colour the builder never got to place).
  for (const lv of levels) lv.gates = lv.gates.filter(g => g.len > 0 && lv.blocks.some(b => b.colors.includes(g.color)));
  const out = `// Generated by tools/generate.js. Every level is solver-checked; par is the solver's best number of drags.\n(function(r){var L=${JSON.stringify(levels)};if(typeof module!=='undefined'&&module.exports)module.exports=L;else r.GateLevels=L;})(typeof self!=='undefined'?self:this);\n`;
  fs.writeFileSync(process.argv[2] || path.join(__dirname, '..', 'levels.js'), out);
  console.log(`${levels.length} levels written`);
}
