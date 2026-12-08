// Gate Shuffle rules and solver. Shared by the page and the level generator.
// Level: {w,h,walls:[[x,y]],gates:[{side,at,len,color}],blocks:[{cells:[[dx,dy]],x,y,colors:[c],axis,ice}],par}
(function (root) {
  const DIRS = { L: [-1, 0], R: [1, 0], U: [0, -1], D: [0, 1] };
  const DIR_KEYS = ['L', 'R', 'U', 'D'];

  function initState(level) {
    return {
      pos: level.blocks.map(b => [b.x, b.y]),
      layer: level.blocks.map(() => 0),
      out: level.blocks.map(() => false),
      exits: 0,
    };
  }
  function cloneState(s) {
    return { pos: s.pos.map(p => [p[0], p[1]]), layer: s.layer.slice(), out: s.out.slice(), exits: s.exits };
  }
  function occupancy(level, s) {
    const occ = new Int16Array(level.w * level.h).fill(-1);
    for (const [x, y] of level.walls) occ[y * level.w + x] = -2;
    level.blocks.forEach((b, i) => {
      if (s.out[i]) return;
      for (const [dx, dy] of b.cells) occ[(s.pos[i][1] + dy) * level.w + s.pos[i][0] + dx] = i;
    });
    return occ;
  }
  function frozen(level, s, i) {
    const b = level.blocks[i];
    return !!b.ice && s.exits < b.ice;
  }
  function color(level, s, i) { return level.blocks[i].colors[s.layer[i]]; }
  function solved(s) { return s.out.every(Boolean); }

  // What happens if block i is pushed one cell in dir: 'none' | 'move' | 'exit' | 'strip'
  function attempt(level, s, occ, i, dir) {
    const b = level.blocks[i];
    if (s.out[i] || frozen(level, s, i)) return 'none';
    if (b.axis === 'h' && (dir === 'U' || dir === 'D')) return 'none';
    if (b.axis === 'v' && (dir === 'L' || dir === 'R')) return 'none';
    const [vx, vy] = DIRS[dir], [px, py] = s.pos[i], w = level.w, h = level.h;
    let leaving = false;
    for (const [dx, dy] of b.cells) {
      const x = px + dx + vx, y = py + dy + vy;
      if (x < 0 || y < 0 || x >= w || y >= h) { leaving = true; continue; }
      const o = occ[y * w + x];
      if (o !== -1 && o !== i) return 'none';
    }
    if (!leaving) return 'move';
    // The block touches the edge: it may leave through a gate of its colour that it fits.
    const horiz = dir === 'L' || dir === 'R';
    let lo = Infinity, hi = -Infinity;
    for (const [dx, dy] of b.cells) {
      const v = horiz ? py + dy : px + dx;
      if (v < lo) lo = v; if (v > hi) hi = v;
    }
    const c = b.colors[s.layer[i]];
    if (!level.gates.some(g => g.side === dir && g.color === c && lo >= g.at && hi < g.at + g.len)) return 'none';
    for (const [dx, dy] of b.cells) {
      let x = px + dx + vx, y = py + dy + vy;
      while (x >= 0 && y >= 0 && x < w && y < h) {
        const o = occ[y * w + x];
        if (o !== -1 && o !== i) return 'none';
        x += vx; y += vy;
      }
    }
    return s.layer[i] < b.colors.length - 1 ? 'strip' : 'exit';
  }

  // Apply a result from attempt() to s (mutates). Returns the result type.
  function apply(level, s, i, dir, type) {
    if (type === 'move') { s.pos[i][0] += DIRS[dir][0]; s.pos[i][1] += DIRS[dir][1]; }
    else if (type === 'exit') { s.out[i] = true; s.exits++; }
    else if (type === 'strip') { s.layer[i]++; s.exits++; }
    return type;
  }

  function key(level, s) {
    let k = '';
    for (let i = 0; i < s.pos.length; i++) {
      k += s.out[i] ? '~' : String.fromCharCode(200 + s.pos[i][1] * level.w + s.pos[i][0], 48 + s.layer[i]);
    }
    return k;
  }

  // Every state one drag away: block i slides anywhere it can reach, optionally ending in a gate.
  function successors(level, s) {
    const res = [], occ = occupancy(level, s), w = level.w;
    for (let i = 0; i < level.blocks.length; i++) {
      if (s.out[i] || frozen(level, s, i)) continue;
      const start = s.pos[i], seen = new Set([start[1] * w + start[0]]);
      const queue = [{ p: start, path: [] }];
      const t = cloneState(s);
      for (let q = 0; q < queue.length; q++) {
        const { p, path } = queue[q];
        t.pos[i] = [p[0], p[1]];
        for (const d of DIR_KEYS) {
          const r = attempt(level, t, occ, i, d);
          if (r === 'move') {
            const np = [p[0] + DIRS[d][0], p[1] + DIRS[d][1]], id = np[1] * w + np[0];
            if (seen.has(id)) continue;
            seen.add(id);
            const npath = path.concat(d);
            queue.push({ p: np, path: npath });
            const ns = cloneState(s); ns.pos[i] = np;
            res.push({ state: ns, move: { block: i, path: npath, to: np, end: 'move' } });
          } else if (r === 'exit' || r === 'strip') {
            const ns = cloneState(s); ns.pos[i] = [p[0], p[1]];
            apply(level, ns, i, d, r);
            res.push({ state: ns, move: { block: i, path: path.concat(d), to: [p[0], p[1]], end: r, dir: d } });
          }
        }
      }
    }
    return res;
  }

  // Searches for a short list of drags that clears the board from state s. Returns the moves, or null
  // (unsolvable, or more than cap states visited). weight 1 gives the fewest drags; higher values
  // search much faster and return a solution that may be a little longer.
  function solve(level, s, cap, weight) {
    cap = cap || 100000; weight = weight || 1;
    if (solved(s)) return [];
    const left = st => { let n = 0; for (let i = 0; i < st.out.length; i++) if (!st.out[i]) n += level.blocks[i].colors.length - st.layer[i]; return n; };
    const best = new Map([[key(level, s), { g: 0, from: null, move: null }]]);
    const buckets = [];
    const push = (st, g) => { const f = g + weight * left(st); (buckets[f] = buckets[f] || []).push({ st, g }); };
    push(s, 0);
    for (let f = 0; f < buckets.length; f++) {
      const bucket = buckets[f];
      while (bucket && bucket.length) {
        const { st: cur, g } = bucket.pop();
        let low = f;
        const ck = key(level, cur);
        if (best.get(ck).g < g) continue;
        if (solved(cur)) {
          const moves = [];
          for (let e = best.get(ck); e.move; e = best.get(e.from)) moves.unshift(e.move);
          return moves;
        }
        // Leaving through a gate never hurts, so when a block can leave, that is the only move worth trying.
        let succ = successors(level, cur);
        const leave = succ.find(x => x.move.end === 'exit');
        if (leave) succ = [leave];
        for (const { state, move } of succ) {
          const k = key(level, state), old = best.get(k);
          if (old && old.g <= g + 1) continue;
          best.set(k, { g: g + 1, from: ck, move });
          if (best.size > cap) return null;
          const nf = g + 1 + weight * left(state);
          (buckets[nf] = buckets[nf] || []).push({ st: state, g: g + 1 });
          if (nf < low) low = nf;
        }
        if (low < f) { f = low - 1; break; } // a weighted search can step back to a more promising bucket
      }
    }
    return null;
  }

  const api = { DIRS, DIR_KEYS, initState, cloneState, occupancy, frozen, color, solved, attempt, apply, successors, solve, key };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.GateCore = api;
})(typeof self !== 'undefined' ? self : this);
