// Agent-readiness files, generated from the same content as the pages (called at the end of build.mjs):
//   index.md next to every index.html (served for Accept: text/markdown by the worker in /worker)
//   agent/knowledge.json   facts, install status, setup steps and FAQ, read by the MCP server, REST API and WebMCP tools
//   .well-known/           api-catalog, mcp/server-card.json, ai-catalog.json, agent-skills (index + SKILL.md)
//   api/openapi.json, docs/api/ (written by build.mjs with the site layout), robots.txt
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export const AGENT_VERSION = '1.0.0';
export const TOOLS = [
  ['get_app_info', 'Facts about the Sahra IPTV player: platforms, supported subscription types, features, price, privacy and install status.'],
  ['get_setup_steps', 'Step-by-step instructions to add an Xtream Codes or M3U subscription in Sahra on a given device, in Arabic or English.'],
  ['search_faq', 'Search Sahra\'s frequently asked questions (Arabic and English) and return the best matching answers.'],
  ['list_pages', 'List the pages of sahratv.app with their URLs and descriptions, to cite or link.'],
];


const ENT = { amp: '&', quot: '"', lt: '<', gt: '>', '#39': "'", nbsp: ' ', apos: "'" };
const decode = (s) => s.replace(/&(amp|quot|lt|gt|#39|nbsp|apos);/g, (_, k) => ENT[k]).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n));
const text = (s) => decode(s.replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

// Remove every element marked aria-hidden="true" together with its nested content (tag-depth aware).
function dropHidden(h) {
  for (;;) {
    const m = /<(\w+)\b[^>]*aria-hidden="true"[^>]*>/.exec(h);
    if (!m) return h;
    const re = new RegExp(`<(/?)${m[1]}\\b[^>]*>`, 'g');
    re.lastIndex = m.index + m[0].length;
    let depth = 1, end = h.length, t;
    while (depth && (t = re.exec(h))) { depth += t[1] ? -1 : 1; if (!depth) end = t.index + t[0].length; }
    h = h.slice(0, m.index) + h.slice(end);
  }
}

// Page HTML → readable markdown: the <main> content only, decorations (svg, aria-hidden, scripts) dropped.
export function htmlToMd(html, pageUrl, SITE) {
  const title = text((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  const lang = (html.match(/<html lang="(\w+)"/) || [])[1] || 'en';
  let m = (html.match(/<main[^>]*>([\s\S]*?)<\/main>/) || [])[1] || '';
  m = m.replace(/<(script|style|svg|noscript|button)\b[\s\S]*?<\/\1>/g, '');
  m = dropHidden(m);
  m = m.replace(/<\/span>\s*<span\b/g, '</span> · <span');
  m = m.replace(/<img\b[^>]*>/g, '');
  m = m.replace(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/g, (_, n, t) => `\n\n${'#'.repeat(+n)} ${text(t)}\n\n`);
  m = m.replace(/<summary\b[^>]*>([\s\S]*?)<\/summary>/g, (_, t) => `\n\n**${text(t)}**\n\n`);
  m = m.replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g, (_, h, t) => {
    const label = text(t.replace(/<\/(b|small|span|strong)>(?=\s*<)/g, ' · ')).replace(/( · )+$/, '').replace(/^( · )+/, '');
    if (!label) return '';
    const abs = h.startsWith('#') ? pageUrl + h : h.startsWith('/') ? SITE + h : h;
    return `[${label}](${abs})`;
  });
  m = m.replace(/<(b|strong)\b[^>]*>([\s\S]*?)<\/\1>/g, (_, __, t) => `**${text(t)}** `);
  m = m.replace(/<li\b[^>]*>/g, '\n- ').replace(/<\/li>/g, '');
  m = m.replace(/<(p|div|section|details|ul|ol|nav|br)\b[^>]*>/g, '\n\n').replace(/<\/(p|div|section|details|ul|ol|nav)>/g, '\n\n');
  m = decode(m.replace(/<[^>]+>/g, ''));
  const body = m.split('\n').map((l) => l.replace(/[ \t]+/g, ' ').trim())
    .reduce((acc, l) => { if (l || acc[acc.length - 1] !== '') acc.push(l); return acc; }, [])
    .join('\n').replace(/\*\*\s*\*\*/g, '').replace(/^-\s*\n+(#+ )/gm, '$1').replace(/\)\[/g, ') · [').trim();
  return `---\ntitle: ${JSON.stringify(title)}\ndescription: ${JSON.stringify(desc)}\nurl: ${pageUrl}\nlang: ${lang}\n---\n\n${body}\n`;
}

const sha256 = (buf) => crypto.createHash('sha256').update(buf).digest('hex');

export function buildAgents({ root, SITE, url, strip, pages, home, UPDATED, write, written }) {
  // 1) markdown twin of every generated page
  for (const rel of written.filter((r) => r.endsWith('index.html'))) {
    const html = fs.readFileSync(path.join(root, rel), 'utf8');
    const slug = rel.replace(/index\.html$/, '');
    write(rel.replace(/index\.html$/, 'index.md'), htmlToMd(html, `${SITE}/${slug}`, SITE));
  }

  // 2) knowledge base
  const setup = pages.find((p) => p.slug === 'guides/setup');
  const faq = [];
  const seen = new Set();
  const addFaq = (list, lang, pageUrl) => (list || []).forEach(([q, a]) => {
    const k = lang + strip(q);
    if (seen.has(k)) return;
    seen.add(k);
    faq.push({ lang, question: strip(q), answer: strip(a), source: pageUrl });
  });
  for (const lang of ['ar', 'en']) {
    addFaq(home[lang].faq, lang, url(lang));
    for (const p of pages) addFaq(p[lang].faq, lang, url(lang, p.slug));
  }
  const knowledge = {
    name: 'Sahra',
    alternateNames: ['سهرة', 'Sahra TV', 'Sahra IPTV'],
    updated: UPDATED,
    website: { ar: url('ar'), en: url('en') },
    summary: {
      en: 'Sahra is a free, ad-free IPTV player app for Samsung Smart TVs (Tizen), Android TV, Google TV, Fire TV and Android phones and tablets. It plays the user\'s own IPTV subscription (Xtream Codes or M3U/M3U8 playlist). It is a player only and provides no channels or content. Full Arabic and English interface.',
      ar: 'سهرة مشغّل IPTV مجاني وبدون إعلانات لشاشات سامسونج الذكية وأندرويد تي في وجوجل تي في وفاير تي في والجوالات والأجهزة اللوحية بنظام أندرويد. يشغّل اشتراك IPTV الخاص بالمستخدم (Xtream Codes أو قائمة M3U/M3U8). هو مشغّل فقط ولا يقدّم أي قنوات أو محتوى. واجهة عربية وإنجليزية كاملة.',
    },
    price: 'Free, no ads, no account required. Optional Sahra Premium on Android through Google Play: USD 7.99 per year after a 7-day free trial, or USD 19.99 once (lifetime); local prices apply. On Samsung TVs every feature is free for now.',
    premiumFeatures: ['Today\'s football matches linked to the user\'s channels', 'Multi-view (up to 4 channels)', 'Phone as a TV remote', 'Family profiles', 'Offline downloads and recording from the channel archive', 'Pause and rewind live TV (timeshift)', 'Automatic stream fallback', 'Subtitle styling', 'App colours, category order and encrypted backup'],
    contentDisclaimer: 'Sahra provides no channels, streams or subscriptions. Users bring their own IPTV subscription from a provider of their choice.',
    platforms: ['Samsung Tizen TV (2017 and newer)', 'Android TV / Google TV', 'Amazon Fire TV', 'Android phones and tablets (Android 7+)', 'iOS (planned)'],
    subscriptionTypes: ['Xtream Codes API (server URL, username, password)', 'M3U / M3U8 playlist link'],
    features: ['Live TV with native player', 'Fast zapping: number entry and previous channel', 'Movies and series (VOD)', 'EPG TV guide with catch-up', 'Programme and match reminders (Android notifications)', 'QR code sign-in on TV', 'Multi-view: up to 4 streams at once', 'Continue watching, next episode and recommendations', 'Instant search and voice search', 'Movie and series details and trailers from TMDB', 'Audio and subtitle tracks', 'Kids mode with PIN and parental controls', 'Chromecast (Android)', 'Picture-in-picture (Android)', 'Arabic and English interface'],
    privacy: 'Subscription credentials and watch history stay on the device. The app connects directly to the user\'s provider. Backups, QR sign-in and the phone remote are end-to-end encrypted on the device before they pass through sahratv.app. Anonymous usage statistics (Firebase) can be turned off in Settings.',
    install: {
      'samsung-tv': { store: 'Samsung TV Apps store', status: 'coming-soon', note: 'Submitted to the Samsung TV store and in review. Search for "Sahra" in Apps once it is live.' },
      'android-tv': { store: 'Google Play', status: 'available', url: 'https://play.google.com/store/apps/details?id=app.sahratv.player', note: 'Install from Google Play on the TV: search for "Sahra".' },
      'fire-tv': { store: 'Amazon Appstore', status: 'coming-soon', note: 'Not in the Amazon Appstore yet. Google Play is not available on Fire TV.' },
      'android-phone': { store: 'Google Play', status: 'available', url: 'https://play.google.com/store/apps/details?id=app.sahratv.player', note: 'Install from Google Play: search for "Sahra" or open the link.' },
      ios: { store: 'App Store', status: 'planned', note: 'iPhone and iPad versions are planned.' },
    },
    downloadPage: { ar: `${url('ar')}#download`, en: `${url('en')}#download` },
    setupSteps: {
      ar: setup.ar.steps.map(([title, detail]) => ({ title, detail: strip(detail) })),
      en: setup.en.steps.map(([title, detail]) => ({ title, detail: strip(detail) })),
    },
    tips: { ar: setup.ar.sections[0][2], en: setup.en.sections[0][2] },
    faq,
    pages: ['ar', 'en'].flatMap((lang) => [
      { lang, title: strip(home[lang].h1), url: url(lang), description: home[lang].description },
      ...pages.map((p) => ({ lang, title: strip(p[lang].h1), url: url(lang, p.slug), description: p[lang].description })),
    ]),
    legal: { privacy: url('en', 'privacy'), terms: url('en', 'terms'), deleteData: url('en', 'delete-data') },
    contact: 'support@sahratv.app',
  };
  write('agent/knowledge.json', JSON.stringify(knowledge, null, 2) + '\n');

  // 3) MCP server card (SEP-1649 draft), API catalog (RFC 9727), OpenAPI
  const card = {
    serverInfo: { name: 'sahra-info', title: 'Sahra IPTV Player — product info', version: AGENT_VERSION },
    description: 'Read-only MCP server answering questions about the Sahra IPTV player app: devices, setup, features, FAQ and links. No authentication, no user data.',
    protocolVersion: '2025-06-18',
    transport: { type: 'streamable-http', endpoint: `${SITE}/mcp` },
    endpoint: `${SITE}/mcp`,
    capabilities: { tools: { listChanged: false }, resources: { listChanged: false, subscribe: false } },
    tools: TOOLS.map(([name, description]) => ({ name, description })),
    authentication: { required: false },
    documentationUrl: `${SITE}/docs/api/`,
    iconUrl: `${SITE}/assets/icon-512.png`,
    websiteUrl: `${SITE}/en/`,
    contact: 'support@sahratv.app',
  };
  write('.well-known/mcp/server-card.json', JSON.stringify(card, null, 2) + '\n');

  const apiCatalog = {
    linkset: [
      {
        anchor: `${SITE}/api/v1/`,
        'service-desc': [{ href: `${SITE}/api/openapi.json`, type: 'application/openapi+json' }],
        'service-doc': [{ href: `${SITE}/docs/api/`, type: 'text/html' }],
        status: [{ href: `${SITE}/api/v1/health`, type: 'application/json' }],
      },
      {
        anchor: `${SITE}/mcp`,
        'service-desc': [{ href: `${SITE}/.well-known/mcp/server-card.json`, type: 'application/json' }],
        'service-doc': [{ href: `${SITE}/docs/api/#mcp`, type: 'text/html' }],
        status: [{ href: `${SITE}/api/v1/health`, type: 'application/json' }],
      },
    ],
  };
  write('.well-known/api-catalog', JSON.stringify(apiCatalog, null, 2) + '\n');

  const lang = { name: 'lang', in: 'query', required: false, schema: { type: 'string', enum: ['en', 'ar'], default: 'en' }, description: 'Answer language' };
  const json = (schema) => ({ 'application/json': { schema } });
  const openapi = {
    openapi: '3.1.0',
    info: { title: 'Sahra product info API', version: AGENT_VERSION, description: 'Public, read-only API with facts about the Sahra IPTV player app. No authentication. Sahra provides no channels or streams.', contact: { email: 'support@sahratv.app', url: `${SITE}/docs/api/` } },
    servers: [{ url: `${SITE}/api/v1` }],
    paths: {
      '/info': { get: { operationId: 'getAppInfo', summary: 'App facts', parameters: [lang], responses: { 200: { description: 'App facts', content: json({ type: 'object' }) } } } },
      '/setup': { get: { operationId: 'getSetupSteps', summary: 'Setup steps for a device', parameters: [{ name: 'device', in: 'query', required: false, schema: { type: 'string', enum: Object.keys(knowledge.install) } }, lang], responses: { 200: { description: 'Install status and setup steps', content: json({ type: 'object' }) } } } },
      '/faq': { get: { operationId: 'searchFaq', summary: 'Search the FAQ', parameters: [{ name: 'q', in: 'query', required: false, schema: { type: 'string' }, description: 'Question or keywords; empty returns all' }, lang], responses: { 200: { description: 'Matching questions and answers', content: json({ type: 'object' }) } } } },
      '/pages': { get: { operationId: 'listPages', summary: 'Site pages', parameters: [lang], responses: { 200: { description: 'Pages with URLs', content: json({ type: 'object' }) } } } },
      '/health': { get: { operationId: 'health', summary: 'Health check', responses: { 200: { description: 'OK', content: json({ type: 'object', properties: { status: { type: 'string' } } }) } } } },
    },
  };
  write('api/openapi.json', JSON.stringify(openapi, null, 2) + '\n');

  // 4) agent skill + discovery index (Agent Skills Discovery RFC v0.2.0)
  const skill = `---
name: sahra-iptv-setup
description: Help someone watch their own IPTV subscription (Xtream Codes or M3U) with the Sahra player app on Samsung TV, Android TV, Fire TV or an Android phone, in Arabic or English.
---

# Sahra IPTV setup

Use this skill when a person asks how to watch an IPTV subscription on a Samsung Smart TV, Android TV, Google TV, Fire TV or Android phone, or asks about the Sahra (سهرة) app.

## Facts to rely on
- Sahra is a free, ad-free IPTV **player**. It provides no channels or content; the person needs their own subscription from a provider.
- Supported logins: Xtream Codes (server URL with port, username, password) or an M3U / M3U8 playlist link.
- Platforms: Samsung Tizen TV (2017+), Android TV / Google TV, Fire TV, Android 7+ phones and tablets. iOS is planned.
- Store availability changes: check \`${SITE}/api/v1/setup?device=<device>\` or the \`get_setup_steps\` MCP tool before saying where to download.
- Interface in Arabic and English. Reply in the person's language.

## Steps
1. Install Sahra from the TV or phone app store (search "Sahra" or "سهرة").
2. On first launch choose Xtream Codes or M3U.
3. Enter the server URL with its port (for example http://example.com:8080), username and password, or paste the full M3U link.
4. Sahra loads live channels, movies, series and the TV guide. Pick something and press play.

## Troubleshooting
- No channels after login: the subscription may be expired or the server URL wrong. Check with the provider, then reload lists in Settings.
- Buffering: prefer Ethernet or 5 GHz Wi-Fi; in Settings try the other stream format.
- Children use the device: turn on kids mode with a PIN in Settings.

## Machine-readable sources
- MCP server (Streamable HTTP, no auth): ${SITE}/mcp (tools: ${TOOLS.map(([n]) => n).join(', ')})
- REST API: ${SITE}/api/v1/ (OpenAPI: ${SITE}/api/openapi.json)
- Knowledge file: ${SITE}/agent/knowledge.json
- Summary for LLMs: ${SITE}/llms.txt
- Support: support@sahratv.app
`;
  write('.well-known/agent-skills/sahra-iptv-setup/SKILL.md', skill);
  const skillsIndex = {
    $schema: 'https://schemas.agentskills.io/discovery/0.2.0/schema.json',
    skills: [{
      name: 'sahra-iptv-setup',
      type: 'skill-md',
      description: 'Help someone watch their own IPTV subscription (Xtream Codes or M3U) with the Sahra player on Samsung TV, Android TV, Fire TV or Android phones.',
      url: '/.well-known/agent-skills/sahra-iptv-setup/SKILL.md',
      digest: `sha256:${sha256(Buffer.from(skill, 'utf8'))}`,
    }],
  };
  write('.well-known/agent-skills/index.json', JSON.stringify(skillsIndex, null, 2) + '\n');

  // 5) ARD manifest
  const host = 'sahratv.app';
  const aiCatalog = {
    specVersion: '1.0',
    host: { displayName: 'Sahra', identifier: `did:web:${host}`, url: `${SITE}/` },
    entries: [
      { identifier: `urn:air:${host}:server:sahra-info`, displayName: 'Sahra product info MCP server', type: 'application/mcp-server-card+json', url: `${SITE}/.well-known/mcp/server-card.json`,
        representativeQueries: ['How do I watch IPTV on a Samsung Smart TV?', 'Which IPTV player supports Xtream Codes and M3U with an Arabic interface?', 'Is the Sahra IPTV app free?', 'How do I add an M3U playlist on Android TV?'] },
      { identifier: `urn:air:${host}:api:sahra-info`, displayName: 'Sahra product info REST API', type: 'application/openapi+json', url: `${SITE}/api/openapi.json`,
        representativeQueries: ['Sahra IPTV supported devices', 'Sahra setup steps for Android TV', 'Sahra IPTV frequently asked questions'] },
      { identifier: `urn:air:${host}:skill:sahra-iptv-setup`, displayName: 'Sahra IPTV setup skill', type: 'text/markdown', url: `${SITE}/.well-known/agent-skills/sahra-iptv-setup/SKILL.md`,
        representativeQueries: ['Set up an Xtream Codes subscription on a TV', 'IPTV shows no channels after login', 'Turn on kids mode in an IPTV app'] },
      { identifier: `urn:air:${host}:docs:llms`, displayName: 'Sahra summary for language models (llms.txt)', type: 'text/markdown', url: `${SITE}/llms.txt`,
        representativeQueries: ['What is the Sahra IPTV player?', 'Best IPTV player for Samsung TV in Arabic'] },
    ],
  };
  write('.well-known/ai-catalog.json', JSON.stringify(aiCatalog, null, 2) + '\n');

  // 6) robots.txt with Content Signals (user's choice 2026-12-05: allow search, AI answers and training)
  write('robots.txt', `User-agent: *
Content-Signal: search=yes, ai-input=yes, ai-train=yes
Allow: /
Disallow: /download/
Disallow: /embed/

Sitemap: ${SITE}/sitemap.xml
Agentmap: ${SITE}/.well-known/ai-catalog.json
`);
  return { knowledge };
}
