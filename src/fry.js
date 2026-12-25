/** Heat going into a lump of batter in hot oil. Metres, seconds, degrees C. The lump is round, so one slice from the middle outwards is enough, and only its top half. */
export const VOLUME = 30e-6, OIL = 177, ROOM = 28, SET = 80, CELL = 0.75e-3, NR = 44, NZ = 28, STEP = 0.4;
const WET = { k: 0.45, c: 3.4e6 }, DRY = { k: 0.14, c: 1.1e6 }, BOIL = 1.25e9, GRIP = 420; // conductivity, heat to warm a cubic metre by a degree, heat to boil it dry, and how hard the oil pushes heat in
/** The outline: a ring of dough of thickness r whose middle line is R from the centre. R = 0 is a ball. */
export const inside = (x, z, R, r) => Math.hypot(Math.abs(x) - R, z) < r;
function volume(R, r) { let v = 0; const n = 160, d = r / n; for (let i = 0; i < n; i++) { const z = (i + 0.5) * d, w = Math.sqrt(r * r - z * z), a = Math.max(0, R - w), b = R + w; v += Math.PI * (b * b - a * a) * d * 2; } return v; }
/** The same batter with the thumb pushed in by `poke`, from 0 (a ball) to 1 (a wide hole). */
export function shape(poke) { const ratio = poke * 1.95; let lo = 0.003, hi = 0.03; for (let i = 0; i < 50; i++) { const m = (lo + hi) / 2; volume(ratio * m, m) > VOLUME ? (hi = m) : (lo = m); } const r = lo, R = ratio * r; return { R, r, hole: Math.max(0, R - r), poke }; }
/** A lump that has just gone in. */
export function batter(poke, oil = OIL) {
  const s = shape(poke), n = NR * NZ, on = new Uint8Array(n), T = new Float64Array(n).fill(ROOM), water = new Float64Array(n).fill(1), top = new Float64Array(n).fill(ROOM), brown = new Float64Array(n), edge = []; let many = 0;
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NR; i++) if (inside((i + 0.5) * CELL, (j + 0.5) * CELL, s.R, s.r)) { on[j * NR + i] = 1; many++; }
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NR; i++) { const a = j * NR + i; if (on[a] && (!on[a + 1] || i === NR - 1 || !on[a + NR] || (i && !on[a - 1]))) edge.push(a); }
  return { ...s, oil, on, T, water, top, brown, edge, many, time: 0 };
}
/** One step of STEP seconds. */
export function step(b) {
  const { on, T, water, top, brown, oil } = b, dE = step.room ??= new Float64Array(NR * NZ); dE.fill(0);
  const k = (a) => DRY.k + (WET.k - DRY.k) * water[a];
  for (let j = 0; j < NZ; j++) for (let i = 0; i < NR; i++) { const a = j * NR + i; if (!on[a]) continue; const r = i + 0.5; // each wall between two cells once, weighted by how far out it is
    const wall = (c, w, open) => { if (!open) return; if (on[c]) { const q = 2 / (1 / k(a) + 1 / k(c)) * (T[c] - T[a]) / CELL * w; dE[a] += q; dE[c] -= q * (r / ((c % NR) + 0.5)); } };
    wall(a + 1, (i + 1) / r, i < NR - 1); wall(a + NR, 1, j < NZ - 1); const bare = (i === NR - 1 || !on[a + 1] ? (i + 1) / r : 0) + (j === NZ - 1 || !on[a + NR] ? 1 : 0) + (i && !on[a - 1] ? i / r : 0);
    if (bare) { const seen = Math.min(bare, 1.15), u = 1 / (1 / GRIP + CELL / 2 / k(a)), q = u * (oil - T[a]); dE[a] += q * seen; const skin = oil - q / GRIP; brown[a] += STEP * Math.exp((skin - 160) / 11) / 95; } }
  for (let a = 0; a < on.length; a++) if (on[a]) { let e = dE[a] / CELL * STEP; const c = DRY.c + (WET.c - DRY.c) * water[a], room = Math.max(0, 100 - T[a]) * c; if (e > room && water[a] > 0) { T[a] = Math.max(T[a], 100); e -= room; const dry = Math.min(water[a], e / BOIL); water[a] -= dry; e -= dry * BOIL; } T[a] = Math.min(oil, T[a] + e / c); if (T[a] > top[a]) top[a] = T[a]; }
  b.time += STEP; return b;
}
/** How much of the batter has not set yet, from 0 to 1, by volume. */
export function raw(b) { let n = 0, all = 0; for (let a = 0; a < b.on.length; a++) if (b.on[a]) { const w = (a % NR) + 0.5; all += w; if (b.top[a] < SET) n += w; } return n / all; }
/** How brown the outside is: 1 is golden, 2.4 is burnt. */
export function colour(b) { let n = 0, all = 0; for (const a of b.edge) { const w = (a % NR) + 0.5; all += w; n += w * b.brown[a]; } return n / all; }
/** Fry until the middle has set, and say how long it took and how brown it got. */
export function until(poke, oil = OIL, most = 1500) { const b = batter(poke, oil); while (raw(b) > 0 && b.time < most) step(b); return { time: b.time, colour: colour(b), b }; }
