// What a player keeps between flights: best scores, stars, postcards, paint jobs, the daily storm and dares. No server; it all lives in the browser.
const read = (k, d) => { try { return JSON.parse(localStorage.getItem('eots:' + k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem('eots:' + k, JSON.stringify(v)); } catch { /* private browsing or full: play on without saving */ } };
export const STARS = { S: 3, A: 2, B: 1, C: 0, D: 0 };
/** Paint jobs, in the order they unlock. `need` is stars; `secret` ones are found, not earned. */
export const PAINTS = [
  { id: 'research', name: 'Storm research', need: 0 }, { id: 'rescue', name: 'Coast rescue', need: 4 }, { id: 'taxi', name: 'Yellow cab', need: 9 }, { id: 'night', name: 'Night owl', need: 15 },
  { id: 'subway', name: 'Subway', need: 22 }, { id: 'gold', name: 'Solid gold', need: 34 }, { id: 'pigeon', name: 'Pigeon', secret: 'Catch the runaway parade balloon' },
];
export const TWISTS = [
  { id: 'debris', name: 'Twice the debris', line: 'Everything not bolted down is in the air.' }, { id: 'paper', name: 'Paper plane', line: 'You start with half an airframe.' }, { id: 'turbo', name: 'Overcharged', line: 'Boost is stuck on.' },
  { id: 'dark', name: 'Total blackout', line: 'The whole grid is already down.' }, { id: 'zeus', name: 'Wrath', line: 'Four times the lightning.' },
];
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const before = (key) => { const [y, m, d] = key.split('-').map(Number); return dayKey(new Date(y, m - 1, d - 1)); };
/** Same storm, mission and twist for everyone on the same date. */
export function daily(catalog, key = dayKey()) { let h = 2166136261; for (const c of key) h = Math.imul(h ^ c.charCodeAt(0), 16777619); const r = () => { h = Math.imul(h ^ (h >>> 15), 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; }; r(); const [storm, job] = catalog[Math.floor(r() * catalog.length)]; return { key, storm, job, twist: TWISTS[Math.floor(r() * TWISTS.length)] }; }
/** ?dare=storm.mission.score. Anything malformed is ignored, because links arrive from strangers. */
export function parseDare(text, catalog) { const m = /^([a-z]+)\.([a-z]+)\.(\d{1,7})$/.exec(text ?? ''); if (!m || !catalog.some(([s, j]) => s === m[1] && j === m[2])) return null; return { storm: m[1], job: m[2], score: Number(m[3]) }; }

export const progress = {
  best: (s, j) => read(`${s}:${j}`, null),
  /** Files a result. Returns { top, old }. */
  file(s, j, r) { const old = this.best(s, j), top = !old || r.score > (old.score ?? 0); const g = !old || (STARS[r.grade] ?? 0) > (STARS[old.grade] ?? 0) || !old.grade ? r.grade : old.grade; write(`${s}:${j}`, { pts: Math.max(r.pts, old?.pts ?? 0), score: Math.max(r.score, old?.score ?? 0), grade: g }); return { top, old }; },
  stars(catalog) { return catalog.reduce((n, [s, j]) => n + (STARS[this.best(s, j)?.grade] ?? 0), 0) + Math.floor(this.cards().length / 2); },
  cards: () => read('cards', []), hasCard(id) { return this.cards().includes(id); },
  addCard(id, picture) { const c = this.cards(); if (!c.includes(id)) write('cards', [...c, id]); if (picture) write('card:' + id, picture); }, picture: (id) => read('card:' + id, null),
  found: (id) => read('found', []).includes(id), find(id) { const f = read('found', []); if (!f.includes(id)) write('found', [...f, id]); },
  paint: () => read('paint', 'research'), setPaint: (id) => write('paint', id),
  unlocked(p, stars) { return p.secret ? this.found(p.id) : stars >= p.need; },
  day: () => read('daily', { key: '', score: 0, streak: 0 }),
  fileDay(key, score) { const d = this.day(), again = d.key === key; const streak = again ? d.streak : d.key === before(key) ? d.streak + 1 : 1, r = { key, score: Math.max(score, again ? d.score : 0), streak }; write('daily', r); return { ...r, top: !again || score > d.score }; },
  streak(key = dayKey()) { const d = this.day(); return d.key === key || d.key === before(key) ? d.streak : 0; },
};
