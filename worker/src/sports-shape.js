/**
 * The app's compact shape of one day's football fixtures (from an API-Football /fixtures?date= answer), shared by
 * the worker and the GitHub Action that fetches the data (scripts/sports-fetch.mjs).
 */
// Competitions people look for (always shown, even when no channel is found): world/continental cups, the big
// European leagues and cups, and the top flight of every Arab league (matched by country + name below).
export const SPORTS_TOP = new Set([1, 2, 3, 4, 6, 9, 15, 39, 45, 61, 66, 78, 81, 135, 137, 140, 143, 848, 12, 17, 307, 233, 305, 301, 200, 202, 186]);
export const ARAB = new Set(['Saudi-Arabia', 'Egypt', 'Qatar', 'United-Arab-Emirates', 'Morocco', 'Tunisia', 'Algeria', 'Jordan', 'Iraq', 'Kuwait', 'Bahrain', 'Oman', 'Lebanon', 'Palestine', 'Syria', 'Libya', 'Sudan']);
export const ARAB_TOP = /pro league|premier league|stars league|botola|ligue 1|ligue professionnelle|first division|division 1|super league/i;

export function compactFixtures(j) {
  const fixtures = [];
  for (const x of (j && j.response) || []) {
    const lg = x.league || {};
    const arab = ARAB.has(lg.country);
    if (!SPORTS_TOP.has(lg.id) && !arab) continue;
    fixtures.push({
      id: x.fixture.id, t: x.fixture.timestamp * 1000, st: x.fixture.status.short, el: x.fixture.status.elapsed,
      lg: lg.name, lgl: lg.logo, c: lg.country, top: SPORTS_TOP.has(lg.id) || (arab && ARAB_TOP.test(lg.name)),
      h: x.teams.home.name, hl: x.teams.home.logo, a: x.teams.away.name, al: x.teams.away.logo,
      gh: x.goals.home, ga: x.goals.away,
    });
  }
  return fixtures.sort((a, b) => a.t - b.t);
}

/** API-Football reports problems in `errors` (an array or an object), with HTTP 200. */
export const apiErrors = (j) => (j && j.errors && (Array.isArray(j.errors) ? j.errors.length : Object.keys(j.errors).length) ? j.errors : null);
