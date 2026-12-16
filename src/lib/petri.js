// Petri net semantics for the token-firing simulator: enabling, firing, reachability graph
// and the properties from L06/L07 (k-bounded, safe, deadlock-free, live, WF-net, sound).
// A net: { places: { p: { x, y, label? } }, transitions: { t: { x, y, label?, in: [p…], out: [p…] } }, initial: { p: n } }

export const mkey = (m) => Object.entries(m).filter(([, n]) => n > 0).sort(([a], [b]) => a.localeCompare(b)).map(([p, n]) => (n > 1 ? `${p}${toSup(n)}` : p)).join(", ");
const toSup = (n) => String(n).split("").map((d) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[d]).join("");

const count = (arr) => arr.reduce((acc, p) => ((acc[p] = (acc[p] ?? 0) + 1), acc), {});

export const isEnabled = (net, m, t) => Object.entries(count(net.transitions[t].in)).every(([p, n]) => (m[p] ?? 0) >= n);
export const enabledList = (net, m) => Object.keys(net.transitions).filter((t) => isEnabled(net, m, t));

export function fire(net, m, t) {
  const next = { ...m };
  for (const p of net.transitions[t].in) next[p] -= 1;
  for (const p of net.transitions[t].out) next[p] = (next[p] ?? 0) + 1;
  for (const p of Object.keys(next)) if (!next[p]) delete next[p];
  return next;
}

/** Breadth-first reachability graph (capped, so unbounded nets are reported instead of hanging). */
export function reachability(net, limit = 2000) {
  const start = { ...net.initial };
  const seen = new Map([[mkey(start), start]]);
  const edges = new Map();
  const queue = [start];
  let bounded = true;
  while (queue.length) {
    const m = queue.shift();
    const k = mkey(m);
    edges.set(k, []);
    for (const t of enabledList(net, m)) {
      const m2 = fire(net, m, t);
      const k2 = mkey(m2);
      edges.get(k).push([t, k2]);
      if (!seen.has(k2)) {
        if (seen.size >= limit) { bounded = false; continue; }
        seen.set(k2, m2);
        queue.push(m2);
      }
    }
  }
  return { seen, edges, bounded };
}

function canReach(edges, from, pred) {
  const seen = new Set([from]);
  const q = [from];
  while (q.length) {
    const k = q.shift();
    if (pred(k)) return true;
    for (const [, k2] of edges.get(k) ?? []) if (!seen.has(k2)) { seen.add(k2); q.push(k2); }
  }
  return false;
}

export function properties(net) {
  const { seen, edges, bounded } = reachability(net);
  const places = Object.keys(net.places);
  const k = bounded ? Math.max(0, ...[...seen.values()].flatMap((m) => Object.values(m))) : Infinity;
  const deadlockFree = [...edges.values()].every((e) => e.length > 0);
  const live = bounded && Object.keys(net.transitions).every((t) => [...seen.keys()].every((key) => canReach(edges, key, (k2) => (edges.get(k2) ?? []).some(([tt]) => tt === t))));
  const sources = places.filter((p) => !Object.values(net.transitions).some((t) => t.out.includes(p)));
  const sinks = places.filter((p) => !Object.values(net.transitions).some((t) => t.in.includes(p)));
  const wf = sources.length === 1 && sinks.length === 1 && mkey(net.initial) === sources[0];
  let sound = false;
  if (wf && bounded) {
    const o = sinks[0];
    const proper = [...seen.entries()].every(([key, m]) => !(m[o] > 0) || key === o);
    const option = [...seen.keys()].every((key) => canReach(edges, key, (k2) => k2 === o));
    const noDead = Object.keys(net.transitions).every((t) => [...edges.values()].some((e) => e.some(([tt]) => tt === t)));
    sound = k <= 1 && proper && option && noDead;
  }
  const dead = [...edges.entries()].filter(([, e]) => !e.length).map(([key]) => key);
  return { states: seen.size, bounded, k, safe: k <= 1, deadlockFree, live, wf, sound, dead };
}

// ------------------------------------------------------------------ example nets from L06/L07
export const NETS = {
  traffic: {
    title: "Twee verkeerslichten met mutex (L06)",
    note: "Place x is de 'praatstok': maar één licht tegelijk mag op groen of oranje.",
    places: {
      red1: { x: 70, y: 60, label: "rood₁" }, green1: { x: 230, y: 60, label: "groen₁" }, orange1: { x: 150, y: 170, label: "oranje₁" },
      x: { x: 330, y: 170, label: "x (mutex)" },
      red2: { x: 590, y: 60, label: "rood₂" }, green2: { x: 430, y: 60, label: "groen₂" }, orange2: { x: 510, y: 170, label: "oranje₂" },
    },
    transitions: {
      rg1: { x: 150, y: 60, label: "r→g", in: ["red1", "x"], out: ["green1"] },
      go1: { x: 230, y: 150, label: "g→o", in: ["green1"], out: ["orange1"] },
      or1: { x: 70, y: 150, label: "o→r", in: ["orange1"], out: ["red1", "x"] },
      rg2: { x: 510, y: 60, label: "r→g", in: ["red2", "x"], out: ["green2"] },
      go2: { x: 430, y: 150, label: "g→o", in: ["green2"], out: ["orange2"] },
      or2: { x: 590, y: 150, label: "o→r", in: ["orange2"], out: ["red2", "x"] },
    },
    initial: { red1: 1, red2: 1, x: 1 },
    size: [660, 240],
  },
  helpdesk: {
    title: "Helpdesk compensatieproces (L07, model N₁)",
    note: "a register · b examine thoroughly · c examine casually · d check ticket · e decide · f reinitiate · g pay · h reject",
    places: {
      start: { x: 40, y: 130, label: "start" }, c1: { x: 190, y: 60 }, c2: { x: 190, y: 200 }, c3: { x: 370, y: 60 }, c4: { x: 370, y: 200 },
      c5: { x: 530, y: 130 }, end: { x: 720, y: 130, label: "end" },
    },
    transitions: {
      a: { x: 110, y: 130, in: ["start"], out: ["c1", "c2"] },
      b: { x: 280, y: 25, in: ["c1"], out: ["c3"] },
      c: { x: 280, y: 95, in: ["c1"], out: ["c3"] },
      d: { x: 280, y: 200, in: ["c2"], out: ["c4"] },
      e: { x: 450, y: 130, in: ["c3", "c4"], out: ["c5"] },
      f: { x: 450, y: 255, in: ["c5"], out: ["c1", "c2"] },
      g: { x: 625, y: 80, in: ["c5"], out: ["end"] },
      h: { x: 625, y: 180, in: ["c5"], out: ["end"] },
    },
    initial: { start: 1 },
    size: [770, 290],
  },
  cycle: {
    title: "Cyclus met 2 tokens (niet safe)",
    note: "Twee tokens in een kring: 2-bounded, deadlock-free en live, maar niet safe en geen WF-net.",
    places: { p1: { x: 70, y: 70 }, p2: { x: 330, y: 70 }, p3: { x: 200, y: 210 } },
    transitions: {
      t1: { x: 200, y: 70, in: ["p1"], out: ["p2"] }, t2: { x: 280, y: 150, in: ["p2"], out: ["p3"] }, t3: { x: 120, y: 150, in: ["p3"], out: ["p1"] },
    },
    initial: { p1: 2 },
    size: [400, 260],
  },
};
