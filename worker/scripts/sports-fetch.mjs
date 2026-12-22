// GitHub Action (sports-data.yml): fetch the day's football fixtures from API-Football and write them, in the
// app's compact shape, to <out>/sports/<date>.json. Today every run (30 min); the next two days when their copy
// is older than 6 hours. A day whose fetch fails keeps its previous copy. No key: does nothing (exit 0).
//   APIFOOTBALL_KEY=… node worker/scripts/sports-fetch.mjs out
import fs from 'node:fs';
import path from 'node:path';
import { apiErrors, compactFixtures } from '../src/sports-shape.js';

const out = path.resolve(process.argv[2] || 'out');
const key = process.env.APIFOOTBALL_KEY;
const PREV = 'https://raw.githubusercontent.com/o7abeeb/sahratv-site/data/sports/';
fs.mkdirSync(path.join(out, 'sports'), { recursive: true });

const day = (n) => new Date(Date.now() + n * 864e5).toISOString().slice(0, 10);
const days = [-1, 0, 1, 2].map(day);

async function previous(d) {
  try { const r = await fetch(PREV + d + '.json', { cache: 'no-store' }); return r.ok ? await r.json() : null; } catch { return null; }
}

let calls = 0;
for (const d of days) {
  const prev = await previous(d);
  const age = prev ? Date.now() - (prev.at || 0) : Infinity;
  const want = key && (d === day(0) ? true : d === day(-1) ? !prev : age > 6 * 3600e3);
  let data = prev;
  if (want) {
    try {
      calls++;
      const r = await fetch(`https://v3.football.api-sports.io/fixtures?date=${d}`, { headers: { 'x-apisports-key': key } });
      const j = await r.json();
      const errs = apiErrors(j);
      if (errs) console.log(d, 'API error', JSON.stringify(errs));
      else data = { fixtures: compactFixtures(j), at: Date.now() };
    } catch (e) {
      console.log(d, 'fetch failed', String(e));
    }
  }
  if (data) fs.writeFileSync(path.join(out, 'sports', d + '.json'), JSON.stringify(data));
  console.log(d, want ? 'fetched' : 'kept', data ? data.fixtures.length + ' fixtures' : 'nothing');
}
if (!key) console.log('APIFOOTBALL_KEY is not set: nothing fetched.');
console.log('API calls:', calls);
