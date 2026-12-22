import { apiErrors, compactFixtures } from './sports-shape.js';
// sahra-site: Worker in front of the GitHub Pages site on sahratv.app.
//  - Link headers (RFC 8288) on pages, markdown for Accept: text/markdown (serves the prebuilt index.md)
//  - correct types/CORS for the agent-discovery files in /.well-known
//  - read-only product-info REST API (/api/v1/*) and MCP server (/mcp, Streamable HTTP, stateless)
// Everything else passes through to the origin untouched (including ACME challenges for GitHub's certificate).

const VERSION = '1.0.0';
const LINKS = [
  '</.well-known/api-catalog>; rel="api-catalog"',
  '</api/openapi.json>; rel="service-desc"; type="application/openapi+json"',
  '</docs/api/>; rel="service-doc"; type="text/html"',
  '</llms.txt>; rel="describedby"; type="text/markdown"',
  '</.well-known/ai-catalog.json>; rel="ai-catalog"; type="application/json"',
];
const CORS = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET, POST, OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version' };
const DEVICES = ['samsung-tv', 'android-tv', 'fire-tv', 'android-phone', 'ios'];

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const p = url.pathname;
    if (request.method === 'OPTIONS' && (p === '/mcp' || p.startsWith('/api/') || p.startsWith('/.well-known/'))) return new Response(null, { status: 204, headers: CORS });
    if (p.startsWith('/.well-known/acme-challenge/')) return fetch(request);
    if (p.startsWith('/worker/')) return new Response('Not found', { status: 404 });
    if (p === '/mcp') return mcp(request, url);
    if (p.startsWith('/api/link/')) return link(request, p, env);
    if (p.startsWith('/api/remote/')) return remote(request, p, env);
    if (p.startsWith('/api/backup/')) return backup(request, p, env);
    if (p.startsWith('/api/sync/')) return sync(request, p, env);
    if (p === '/api/meta') return meta(request, url, env, ctx);
    if (p === '/api/sports/day') return sportsDay(url, env, ctx);
    if (p.startsWith('/api/v1/')) return api(request, url);

    const res = await fetch(request);
    if (p.startsWith('/.well-known/')) return wellKnown(p, res);

    const type = res.headers.get('content-type') || '';
    if (!type.includes('text/html')) return res;
    if (wantsMarkdown(request) && res.ok) {
      const md = await markdownFor(request, url);
      if (md) return md;
    }
    const out = new Response(res.body, res);
    for (const l of LINKS) out.headers.append('Link', l);
    if (res.ok) out.headers.append('Link', `<${mdPath(p)}>; rel="alternate"; type="text/markdown"`);
    out.headers.append('Vary', 'Accept');
    return out;
  },
};

/* ---------------- pages ---------------- */
function wantsMarkdown(request) {
  const a = (request.headers.get('accept') || '').toLowerCase();
  if (!a.includes('text/markdown')) return false;
  // prefer markdown unless text/html is asked for with a higher q
  const q = (t) => { const m = a.split(',').map((x) => x.trim()).find((x) => x.startsWith(t)); if (!m) return -1; const v = /;\s*q=([\d.]+)/.exec(m); return v ? +v[1] : 1; };
  return q('text/markdown') >= q('text/html');
}
const mdPath = (p) => (p.endsWith('/') ? p + 'index.md' : p.endsWith('.html') ? p.replace(/[^/]+$/, 'index.md') : p + '/index.md');
async function markdownFor(request, url) {
  const r = await fetch(new URL(mdPath(url.pathname), url), { headers: { 'user-agent': request.headers.get('user-agent') || 'sahra-site' } });
  if (!r.ok) return null;
  const body = await r.text();
  return new Response(request.method === 'HEAD' ? null : body, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'x-markdown-tokens': String(Math.ceil(body.length / 4)),
      'Vary': 'Accept',
      'Cache-Control': 'public, max-age=600',
      'Content-Location': mdPath(url.pathname),
      'Link': LINKS.join(', '),
      'Access-Control-Allow-Origin': '*',
    },
  });
}

function wellKnown(p, res) {
  if (!res.ok) return res;
  const out = new Response(res.body, res);
  out.headers.set('Access-Control-Allow-Origin', '*');
  if (p === '/.well-known/api-catalog') out.headers.set('Content-Type', 'application/linkset+json; profile="https://www.rfc-editor.org/info/rfc9727"');
  else if (p.endsWith('.json')) out.headers.set('Content-Type', 'application/json; charset=utf-8');
  else if (p.endsWith('.md')) out.headers.set('Content-Type', 'text/markdown; charset=utf-8');
  return out;
}

/* ---------------- knowledge ---------------- */
let kbCache = null;
async function knowledge(url) {
  if (kbCache && Date.now() - kbCache.at < 10 * 60 * 1000) return kbCache.data;
  const r = await fetch(new URL('/agent/knowledge.json', url), { cf: { cacheTtl: 600, cacheEverything: true } });
  if (!r.ok) throw new Error('knowledge unavailable: ' + r.status);
  kbCache = { at: Date.now(), data: await r.json() };
  return kbCache.data;
}
const L = (v) => (v === 'ar' ? 'ar' : 'en');
const norm = (s) => String(s || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[^\p{L}\p{N}\s]/gu, ' ');

const ops = {
  info(k, a) {
    const l = L(a.lang);
    return { name: k.name, alternateNames: k.alternateNames, summary: k.summary[l], price: k.price, disclaimer: k.contentDisclaimer, platforms: k.platforms, subscriptionTypes: k.subscriptionTypes, features: k.features, privacy: k.privacy, install: k.install, downloadPage: k.downloadPage[l], website: k.website[l], legal: k.legal, contact: k.contact, updated: k.updated };
  },
  setup(k, a) {
    const l = L(a.lang);
    if (a.device && !DEVICES.includes(a.device)) throw new RangeError(`device must be one of: ${DEVICES.join(', ')}`);
    return { device: a.device || null, install: a.device ? k.install[a.device] : k.install, steps: k.setupSteps[l], tips: k.tips[l], guide: k.pages.find((x) => x.lang === l && x.url.includes('/guides/setup/'))?.url };
  },
  faq(k, a) {
    const l = L(a.lang);
    const words = norm(a.query ?? a.q).split(/\s+/).filter((w) => w.length > 1);
    const list = k.faq.filter((f) => f.lang === l);
    if (!words.length) return { results: list };
    const results = list.map((f) => { const hay = norm(`${f.question} ${f.answer}`); return { f, s: words.reduce((n, w) => n + (hay.includes(w) ? 1 : 0), 0) }; })
      .filter((x) => x.s > 0).sort((x, y) => y.s - x.s).slice(0, 5).map((x) => x.f);
    return { results };
  },
  pages(k, a) {
    const l = L(a.lang);
    return { pages: k.pages.filter((x) => x.lang === l), legal: k.legal };
  },
};

/* ---------------- REST ---------------- */
const json = (data, status = 200, extra = {}) => new Response(JSON.stringify(data, null, 2), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'public, max-age=300', ...CORS, ...extra } });

async function api(request, url) {
  if (request.method !== 'GET' && request.method !== 'HEAD') return json({ error: 'method not allowed' }, 405, { Allow: 'GET, HEAD, OPTIONS' });
  const name = url.pathname.slice('/api/v1/'.length).replace(/\/$/, '');
  if (name === 'health') return json({ status: 'ok', version: VERSION, time: new Date().toISOString() }, 200, { 'Cache-Control': 'no-store' });
  const op = { info: 'info', setup: 'setup', faq: 'faq', pages: 'pages' }[name];
  if (!op) return json({ error: 'not found', endpoints: ['/api/v1/info', '/api/v1/setup', '/api/v1/faq', '/api/v1/pages', '/api/v1/health'], docs: '/docs/api/' }, 404);
  const args = Object.fromEntries(url.searchParams);
  try { return json(ops[op](await knowledge(url), args)); }
  catch (e) { return json({ error: e.message }, e instanceof RangeError ? 400 : 502); }
}

/* ---------------- MCP (Streamable HTTP, stateless JSON responses) ---------------- */
const PROTOCOLS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const langSchema = { type: 'string', enum: ['en', 'ar'], description: 'Answer language, default en' };
const TOOLS = [
  { name: 'get_app_info', title: 'Sahra app facts', description: 'Facts about the Sahra IPTV player: platforms, supported subscription types, features, price, privacy and install status.', inputSchema: { type: 'object', properties: { lang: langSchema } }, run: 'info' },
  { name: 'get_setup_steps', title: 'Setup steps', description: 'Step-by-step instructions to add an Xtream Codes or M3U subscription in Sahra on a given device, with that device\'s install status, in Arabic or English.', inputSchema: { type: 'object', properties: { device: { type: 'string', enum: DEVICES }, lang: langSchema } }, run: 'setup' },
  { name: 'search_faq', title: 'Search the FAQ', description: 'Search Sahra\'s frequently asked questions (Arabic and English) and return the best matching answers.', inputSchema: { type: 'object', properties: { query: { type: 'string', description: 'Question or keywords' }, lang: langSchema }, required: ['query'] }, run: 'faq' },
  { name: 'list_pages', title: 'Site pages', description: 'List the pages of sahratv.app with their URLs and descriptions, to cite or link.', inputSchema: { type: 'object', properties: { lang: langSchema } }, run: 'pages' },
];
const RESOURCES = [
  { uri: 'https://sahratv.app/agent/knowledge.json', name: 'knowledge', title: 'Sahra knowledge file', mimeType: 'application/json', description: 'All facts, install status, setup steps and FAQ in one JSON file.' },
  { uri: 'https://sahratv.app/llms.txt', name: 'llms-txt', title: 'llms.txt', mimeType: 'text/markdown', description: 'Short summary of Sahra and its pages for language models.' },
];

async function mcp(request, url) {
  if (request.method === 'GET' || request.method === 'DELETE') return new Response('This MCP server is stateless: send JSON-RPC with POST.', { status: 405, headers: { Allow: 'POST, OPTIONS', ...CORS } });
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST, OPTIONS', ...CORS } });
  let body;
  try { body = await request.json(); } catch { return json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, 400, { 'Cache-Control': 'no-store' }); }
  const batch = Array.isArray(body);
  const replies = (await Promise.all((batch ? body : [body]).map((m) => rpc(m, url)))).filter(Boolean);
  if (!replies.length) return new Response(null, { status: 202, headers: CORS });
  return json(batch ? replies : replies[0], 200, { 'Cache-Control': 'no-store' });
}

async function rpc(msg, url) {
  if (!msg || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') return msg && 'id' in msg ? err(msg.id ?? null, -32600, 'Invalid Request') : null;
  const isNote = !('id' in msg);
  const ok = (result) => (isNote ? null : { jsonrpc: '2.0', id: msg.id, result });
  const a = msg.params || {};
  try {
    switch (msg.method) {
      case 'initialize':
        return ok({
          protocolVersion: PROTOCOLS.includes(a.protocolVersion) ? a.protocolVersion : PROTOCOLS[1],
          capabilities: { tools: { listChanged: false }, resources: { listChanged: false, subscribe: false } },
          serverInfo: { name: 'sahra-info', title: 'Sahra IPTV Player — product info', version: VERSION, websiteUrl: 'https://sahratv.app/en/' },
          instructions: 'Read-only facts about the Sahra IPTV player app (sahratv.app). Sahra is a player only: it provides no channels or streams. Use get_setup_steps for install status before telling someone where to download.',
        });
      case 'ping': return ok({});
      case 'tools/list': return ok({ tools: TOOLS.map(({ run, ...t }) => ({ ...t, annotations: { readOnlyHint: true, openWorldHint: false } })) });
      case 'tools/call': {
        const t = TOOLS.find((x) => x.name === a.name);
        if (!t) return err(msg.id, -32602, `Unknown tool: ${a.name}`);
        try {
          const data = ops[t.run](await knowledge(url), a.arguments || {});
          return ok({ content: [{ type: 'text', text: JSON.stringify(data, null, 2) }], structuredContent: data, isError: false });
        } catch (e) {
          return ok({ content: [{ type: 'text', text: e.message }], isError: true });
        }
      }
      case 'resources/list': return ok({ resources: RESOURCES });
      case 'resources/templates/list': return ok({ resourceTemplates: [] });
      case 'resources/read': {
        const r = RESOURCES.find((x) => x.uri === a.uri);
        if (!r) return err(msg.id, -32002, 'Resource not found');
        const res = await fetch(r.uri);
        return ok({ contents: [{ uri: r.uri, mimeType: r.mimeType, text: await res.text() }] });
      }
      case 'prompts/list': return ok({ prompts: [] });
      default:
        if (msg.method.startsWith('notifications/')) return null;
        return err(msg.id, -32601, `Method not found: ${msg.method}`);
    }
  } catch (e) {
    return isNote ? null : err(msg.id, -32603, e.message);
  }
}
const err = (id, code, message) => ({ jsonrpc: '2.0', id, error: { code, message } });

/* ---------------- QR sign-in relay ----------------
 * The TV makes a random id and an ECDH key pair and shows sahratv.app/link/#i=<id>&k=<public key> as a QR code.
 * The phone encrypts the sign-in details to that key and POSTs {epk, iv, ct} here; the TV polls GET and decrypts.
 * The worker only ever sees ciphertext. One blob per id, read once, gone after 10 minutes. */
async function link(request, p, env) {
  const id = p.slice('/api/link/'.length);
  const h = { ...CORS, 'Cache-Control': 'no-store' };
  if (!/^[A-Za-z0-9_-]{22}$/.test(id) || !env.LINK) return new Response('bad id', { status: 400, headers: h });
  const key = 'l:' + id;
  if (request.method === 'GET') {
    const v = await env.LINK.get(key);
    if (!v) return new Response(null, { status: 204, headers: h });
    await env.LINK.delete(key);
    return new Response(v, { headers: { ...h, 'Content-Type': 'application/json' } });
  }
  if (request.method === 'POST') {
    const body = await request.text();
    if (body.length > 4096) return new Response('too large', { status: 413, headers: h });
    let j;
    try { j = JSON.parse(body); } catch { j = null; }
    const b64 = (x) => typeof x === 'string' && /^[A-Za-z0-9_-]{1,3000}$/.test(x);
    if (!j || !b64(j.epk) || !b64(j.iv) || !b64(j.ct)) return new Response('bad body', { status: 400, headers: h });
    if (await env.LINK.get(key)) return new Response('used', { status: 409, headers: h });
    await env.LINK.put(key, JSON.stringify({ epk: j.epk, iv: j.iv, ct: j.ct }), { expirationTtl: 600 });
    return new Response(null, { status: 204, headers: h });
  }
  return new Response('method', { status: 405, headers: h });
}

/* ---------------- sports: the day's football fixtures for the app's sports hub ----------------
 * Source: API-Football (free plan: 100 calls a day), through RapidAPI (secret RAPIDAPI_KEY) or directly (APIFOOTBALL_KEY);
 * without it the endpoint answers {fixtures: [], off: true} and the app relies on its provider's TV guide alone.
 * One upstream call returns every match of a UTC day; the compact result is kept in KV (shared by every data centre):
 * the current day for 30 minutes, other days for 3 hours, and never more than DAILY_CAP upstream calls a day. */
const SPORTS_DAILY_CAP = 90;
const sportsInflight = new Map();

async function sportsDay(url, env, ctx) {
  const h = { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=300' };
  const d = url.searchParams.get('d') || '';
  const today = new Date().toISOString().slice(0, 10);
  const diff = (Date.parse(d) - Date.parse(today)) / 864e5;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d) || !(diff >= -1 && diff <= 2)) return new Response('{"error":"bad date"}', { status: 400, headers: h });
  // First choice: the copy a GitHub Action fetches every 30 minutes (API-Football blocks Cloudflare's shared
  // addresses, not GitHub's), published on the repository's 'data' branch.
  const file = await fetch(`https://raw.githubusercontent.com/o7abeeb/sahratv-site/data/sports/${d}.json`, { cf: { cacheTtl: 120, cacheEverything: true } })
    .then((r) => (r.ok ? r.json() : null), () => null);
  if (file && Array.isArray(file.fixtures) && Date.now() - (file.at || 0) < (d === today ? 3 : 12) * 3600e3) return new Response(JSON.stringify(file), { headers: h });
  if (!(env.RAPIDAPI_KEY || env.APIFOOTBALL_KEY) || !env.LINK) return new Response(JSON.stringify(file || { fixtures: [], off: true }), { headers: h });
  const key = 'sports:' + d;
  const ttl = d === today ? 30 * 60e3 : 3 * 3600e3;
  const stored = await env.LINK.get(key, 'json');
  if (stored && (Date.now() - stored.at < ttl || Date.now() - (stored.errAt || 0) < 2 * 60e3)) return new Response(JSON.stringify(stored), { headers: h });
  let job = sportsInflight.get(d);
  if (!job) {
    job = sportsFetch(d, env, stored).finally(() => sportsInflight.delete(d));
    sportsInflight.set(d, job);
  }
  const fresh = await job;
  return new Response(JSON.stringify(fresh || stored || { fixtures: [], at: 0 }), { headers: h });
}

async function sportsFetch(d, env, stored) {
  const today = new Date().toISOString().slice(0, 10);
  const nKey = 'sports:n:' + today;
  const n = Number(await env.LINK.get(nKey)) || 0;
  if (n >= SPORTS_DAILY_CAP) return null;
  await env.LINK.put(nKey, String(n + 1), { expirationTtl: 2 * 86400 });
  let j;
  try {
    // Through RapidAPI when its key is set (its gateway is not caught by API-Football's shared-IP limit,
    // which blocks Cloudflare's addresses), else API-Football directly.
    const r = env.RAPIDAPI_KEY
      ? await fetch(`https://api-football-v1.p.rapidapi.com/v3/fixtures?date=${d}`, { headers: { 'x-rapidapi-key': env.RAPIDAPI_KEY, 'x-rapidapi-host': 'api-football-v1.p.rapidapi.com' } })
      : await fetch(`https://v3.football.api-sports.io/fixtures?date=${d}`, { headers: { 'x-apisports-key': env.APIFOOTBALL_KEY } });
    j = await r.json();
  } catch {
    return null;
  }
  const errs = apiErrors(j);
  if (errs) {
    // Keep serving the last good copy (its own age, so it is refreshed as usual); try again in 2 minutes.
    // The error stays visible at /api/sports/day.
    const out = { ...(stored || { fixtures: [], at: 0 }), errAt: Date.now(), error: errs };
    await env.LINK.put('sports:' + d, JSON.stringify(out), { expirationTtl: 3 * 86400 });
    return out;
  }
  const fixtures = compactFixtures(j);
  const out = { fixtures, at: Date.now() }; // no error fields: a good answer clears them
  await env.LINK.put('sports:' + d, JSON.stringify(out), { expirationTtl: 3 * 86400 });
  return out;
}


/* ---------------- phone as a remote for the TV ----------------
 * Pairing: the TV makes a random room id and AES key, and parks them for 10 minutes under an 8-digit code it shows
 * (POST /api/remote/code/<code>); the phone types the code and takes them (GET, read once). After that the TV keeps
 * a WebSocket open to its room (a Durable Object, hibernating while idle) and the phone POSTs commands to the room,
 * encrypted with the shared key (AES-GCM): the worker only forwards ciphertext. The TV also sends what it is playing
 * (encrypted too) over the socket; the room keeps the latest for the phone (GET /api/remote/now/<room>). */
async function remote(request, p, env) {
  const h = { ...CORS, 'Cache-Control': 'no-store' };
  const m = /^\/api\/remote\/(code|ws|msg|now)\/([A-Za-z0-9_-]+)$/.exec(p);
  if (!m || !env.LINK || !env.REMOTE) return new Response('not found', { status: 404, headers: h });
  const [, what, id] = m;
  if (what === 'code') {
    if (!/^\d{8}$/.test(id)) return new Response('bad code', { status: 400, headers: h });
    const key = 'rc:' + id;
    if (request.method === 'GET') {
      const v = await env.LINK.get(key);
      if (!v) return new Response('unknown', { status: 404, headers: h });
      await env.LINK.delete(key);
      return new Response(v, { headers: { ...h, 'Content-Type': 'application/json' } });
    }
    if (request.method === 'POST') {
      let j;
      try { j = JSON.parse(await request.text()); } catch { j = null; }
      if (!j || !/^[A-Za-z0-9_-]{22}$/.test(j.id || '') || !/^[A-Za-z0-9_-]{43}$/.test(j.k || '')) return new Response('bad body', { status: 400, headers: h });
      if (await env.LINK.get(key)) return new Response('used', { status: 409, headers: h });
      await env.LINK.put(key, JSON.stringify({ id: j.id, k: j.k, n: String(j.n || '').slice(0, 40) }), { expirationTtl: 600 });
      return new Response(null, { status: 204, headers: h });
    }
    return new Response('method', { status: 405, headers: h });
  }
  if (!/^[A-Za-z0-9_-]{22}$/.test(id)) return new Response('bad id', { status: 400, headers: h });
  const room = env.REMOTE.get(env.REMOTE.idFromName(id));
  if (what === 'ws') {
    if (request.headers.get('Upgrade') !== 'websocket') return new Response('websocket only', { status: 426, headers: h });
    return room.fetch('https://room/ws', { headers: request.headers });
  }
  if (what === 'now') {
    // What the TV reported playing (encrypted by the TV; the phone decrypts it).
    const r = await room.fetch('https://room/now');
    return new Response(r.status === 200 ? await r.text() : 'none', { status: r.status, headers: { ...h, 'Content-Type': 'application/json' } });
  }
  if (request.method !== 'POST') return new Response('method', { status: 405, headers: h });
  const body = await request.text();
  if (body.length > 4096) return new Response('too large', { status: 413, headers: h });
  const r = await room.fetch('https://room/msg', { method: 'POST', body });
  return new Response(await r.text(), { headers: { ...h, 'Content-Type': 'application/json' } });
}

export class RemoteRoom {
  constructor(state) {
    this.state = state;
    // Keep-alive pings are answered without waking the object.
    try { state.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong')); } catch { /* older runtime */ }
  }
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === '/ws') {
      // One TV per room: a reconnecting TV replaces its old socket.
      for (const old of this.state.getWebSockets()) { try { old.close(4000, 'replaced'); } catch { /* gone */ } }
      const pair = new WebSocketPair();
      this.state.acceptWebSocket(pair[1]);
      return new Response(null, { status: 101, webSocket: pair[0] });
    }
    if (url.pathname === '/now') {
      const v = await this.state.storage.get('now');
      return v ? new Response(v) : new Response('none', { status: 404 });
    }
    const body = await request.text();
    let sent = 0;
    for (const ws of this.state.getWebSockets()) { try { ws.send(body); sent++; } catch { /* closing */ } }
    return new Response(JSON.stringify({ tv: sent }));
  }
  // The TV says what it plays now ({ now: 1, iv, ct }, encrypted): kept for the phone's remote screen.
  async webSocketMessage(ws, msg) {
    if (typeof msg !== 'string' || msg.length > 4096 || !msg.startsWith('{"now":1')) return;
    await this.state.storage.put('now', msg);
  }
  webSocketClose(ws, code) { try { ws.close(code, 'bye'); } catch { /* already closed */ } }
}

/* ---------------- backup / transfer to another device ----------------
 * The app encrypts its lists (accounts, favourites, progress, profiles…) with a key made from a 16-digit code
 * (PBKDF2 + AES-GCM) and stores the ciphertext here under a hash of that code, for 30 days. Another device types
 * the code, fetches by the same hash and decrypts. The worker never sees the code or the data. */
async function backup(request, p, env) {
  const h = { ...CORS, 'Cache-Control': 'no-store' };
  const id = p.slice('/api/backup/'.length);
  if (!/^[A-Za-z0-9_-]{43}$/.test(id) || !env.LINK) return new Response('bad id', { status: 400, headers: h });
  const key = 'bk:' + id;
  if (request.method === 'GET') {
    const v = await env.LINK.get(key);
    if (!v) return new Response('unknown', { status: 404, headers: h });
    return new Response(v, { headers: { ...h, 'Content-Type': 'application/json' } });
  }
  if (request.method === 'POST') {
    const body = await request.text();
    if (body.length > 2_000_000) return new Response('too large', { status: 413, headers: h });
    let j;
    try { j = JSON.parse(body); } catch { j = null; }
    const b64 = (x, n) => typeof x === 'string' && x.length <= n && /^[A-Za-z0-9_-]+$/.test(x);
    if (!j || !b64(j.iv, 32) || !b64(j.salt, 64) || !b64(j.ct, 2_000_000)) return new Response('bad body', { status: 400, headers: h });
    if (await env.LINK.get(key)) return new Response('used', { status: 409, headers: h });
    await env.LINK.put(key, JSON.stringify({ v: 1, iv: j.iv, salt: j.salt, ct: j.ct }), { expirationTtl: 30 * 86400 });
    return new Response(null, { status: 204, headers: h });
  }
  return new Response('method', { status: 405, headers: h });
}

/* ---------------- sync between the user's devices ----------------
 * Devices that share a sync group keep their favourites and watch progress in step. A group is a random id and an
 * AES key, made on one device and handed to another under an 8-digit code for 10 minutes (POST/GET once
 * /api/sync/code/<code>, like the remote). The group's data is one encrypted blob in a Durable Object (SyncBox):
 * GET /api/sync/box/<id> → { r, iv, ct }; POST { base, iv, ct } stores it only if r is still `base` (else 409 with
 * the current one), so two devices never overwrite each other blindly. The worker never sees the key or the data.
 * A group nobody touches for 180 days is deleted. */
async function sync(request, p, env) {
  const h = { ...CORS, 'Cache-Control': 'no-store' };
  const m = /^\/api\/sync\/(code|box)\/([A-Za-z0-9_-]+)$/.exec(p);
  if (!m || !env.LINK || !env.SYNC) return new Response('not found', { status: 404, headers: h });
  const [, what, id] = m;
  if (what === 'code') {
    if (!/^\d{8}$/.test(id)) return new Response('bad code', { status: 400, headers: h });
    const key = 'sc:' + id;
    if (request.method === 'GET') {
      const v = await env.LINK.get(key);
      if (!v) return new Response('unknown', { status: 404, headers: h });
      await env.LINK.delete(key);
      return new Response(v, { headers: { ...h, 'Content-Type': 'application/json' } });
    }
    if (request.method === 'POST') {
      let j;
      try { j = JSON.parse(await request.text()); } catch { j = null; }
      if (!j || !/^[A-Za-z0-9_-]{22}$/.test(j.id || '') || !/^[A-Za-z0-9_-]{43}$/.test(j.k || '')) return new Response('bad body', { status: 400, headers: h });
      if (await env.LINK.get(key)) return new Response('used', { status: 409, headers: h });
      await env.LINK.put(key, JSON.stringify({ id: j.id, k: j.k }), { expirationTtl: 600 });
      return new Response(null, { status: 204, headers: h });
    }
    return new Response('method', { status: 405, headers: h });
  }
  if (!/^[A-Za-z0-9_-]{22}$/.test(id)) return new Response('bad id', { status: 400, headers: h });
  const box = env.SYNC.get(env.SYNC.idFromName(id));
  if (request.method === 'GET') return withHeaders(await box.fetch('https://box/get'), h);
  if (request.method !== 'POST') return new Response('method', { status: 405, headers: h });
  const body = await request.text();
  if (body.length > 1_500_000) return new Response('too large', { status: 413, headers: h });
  let j;
  try { j = JSON.parse(body); } catch { j = null; }
  const b64 = (x, n) => typeof x === 'string' && x.length <= n && /^[A-Za-z0-9_-]+$/.test(x);
  if (!j || !Number.isInteger(j.base) || j.base < 0 || !b64(j.iv, 32) || !b64(j.ct, 1_500_000)) return new Response('bad body', { status: 400, headers: h });
  return withHeaders(await box.fetch('https://box/put', { method: 'POST', body: JSON.stringify({ base: j.base, iv: j.iv, ct: j.ct }) }), h);
}
function withHeaders(res, h) {
  return new Response(res.body, { status: res.status, headers: { ...h, 'Content-Type': 'application/json' } });
}

export class SyncBox {
  constructor(state) { this.state = state; }
  async fetch(request) {
    const st = this.state.storage;
    const cur = (await st.get('blob')) || null;
    if (new URL(request.url).pathname === '/get') {
      if (!cur) return new Response('{"r":0}', { status: 404 });
      return new Response(JSON.stringify(cur));
    }
    const j = await request.json();
    const r = cur ? cur.r : 0;
    if (j.base !== r) return new Response(JSON.stringify(cur || { r: 0 }), { status: 409 });
    const next = { r: r + 1, iv: j.iv, ct: j.ct };
    await st.put('blob', next);
    await st.setAlarm(Date.now() + 180 * 86400000);
    return new Response(JSON.stringify({ r: next.r }));
  }
  async alarm() { await this.state.storage.deleteAll(); }
}

/* ---------------- titles: details from TMDB for what the provider leaves out ----------------
 * GET /api/meta?k=movie|tv&q=<title>&y=<year>&l=ar|en → { id, title, overview, rating, year, poster, backdrop, trailer,
 * cast, genres } or { none: true }. Off ({ off: true }) until the TMDB_KEY secret is set (a v3 API key or a v4 read
 * token). Answers are kept in the edge cache for a week, so a title costs TMDB one call per data centre. */
async function meta(request, url, env, ctx) {
  const h = { ...CORS, 'Content-Type': 'application/json' };
  const k = url.searchParams.get('k') === 'tv' ? 'tv' : 'movie';
  const q = (url.searchParams.get('q') || '').trim().slice(0, 120);
  const y = (url.searchParams.get('y') || '').replace(/\D/g, '').slice(0, 4);
  const l = url.searchParams.get('l') === 'en' ? 'en' : 'ar';
  if (!env.TMDB_KEY) return new Response(JSON.stringify({ off: true }), { headers: { ...h, 'Cache-Control': 'max-age=600' } });
  if (q.length < 2) return new Response(JSON.stringify({ none: true }), { headers: h });
  const cacheKey = new Request(`https://sahratv.app/api/meta?k=${k}&q=${encodeURIComponent(q.toLowerCase())}&y=${y}&l=${l}`);
  const cache = caches.default;
  const hit = await cache.match(cacheKey);
  if (hit) return hit;
  const key = env.TMDB_KEY;
  const bearer = key.length > 40;
  const tm = async (path, params) => {
    const u = new URL('https://api.themoviedb.org/3' + path);
    for (const [a, b] of Object.entries(params)) if (b) u.searchParams.set(a, b);
    if (!bearer) u.searchParams.set('api_key', key);
    const r = await fetch(u, { headers: bearer ? { Authorization: 'Bearer ' + key, Accept: 'application/json' } : { Accept: 'application/json' } });
    if (!r.ok) throw new Error('tmdb ' + r.status);
    return r.json();
  };
  let out;
  try {
    const lang = l === 'ar' ? 'ar-SA' : 'en-US';
    let s = await tm('/search/' + k, { query: q, [k === 'tv' ? 'first_air_date_year' : 'year']: y, language: lang, include_adult: 'false' });
    if (!s.results?.length && y) s = await tm('/search/' + k, { query: q, language: lang, include_adult: 'false' });
    const first = s.results?.[0];
    if (!first) out = { none: true };
    else {
      const d = await tm(`/${k}/${first.id}`, { language: lang, append_to_response: 'videos,credits', include_video_language: `${l},en,null` });
      let overview = d.overview || '';
      if (!overview && l === 'ar') { try { overview = (await tm(`/${k}/${first.id}`, { language: 'en-US' })).overview || ''; } catch { /* keep empty */ } }
      const vids = (d.videos?.results || []).filter((v) => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser'));
      const img = (p, size) => (p ? `https://image.tmdb.org/t/p/${size}${p}` : '');
      out = {
        id: d.id, title: d.title || d.name || '', overview,
        rating: d.vote_count > 20 ? Math.round(d.vote_average * 10) / 10 : 0,
        year: String(d.release_date || d.first_air_date || '').slice(0, 4),
        poster: img(d.poster_path, 'w500'), backdrop: img(d.backdrop_path, 'w1280'),
        trailer: (vids.find((v) => v.type === 'Trailer') || vids[0] || {}).key || '',
        cast: (d.credits?.cast || []).slice(0, 8).map((c) => c.name),
        genres: (d.genres || []).map((g) => g.name),
      };
    }
  } catch {
    return new Response(JSON.stringify({ err: true }), { status: 502, headers: { ...h, 'Cache-Control': 'no-store' } });
  }
  const res = new Response(JSON.stringify(out), { headers: { ...h, 'Cache-Control': 'public, max-age=604800' } });
  ctx.waitUntil(cache.put(cacheKey, res.clone()));
  return res;
}
