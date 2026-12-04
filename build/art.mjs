// node build/art.mjs → assets/art/*.svg: the painted scenes the store screenshots use (same generator as
// streamix/scripts/mock-xtream.mjs, store mode), without titles: the page writes the titles in its own language.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/, '$1')), '..');
const out = path.join(root, 'assets/art');
fs.mkdirSync(out, { recursive: true });

const hue = (i) => (i * 47) % 360;
function rnd(seed) { let x = seed * 9301 + 49297; return () => ((x = (x * 9301 + 49297) % 233280) / 233280); }
const n = (v) => Math.round(v * 10) / 10;
function scene(id, w, h) {
  const r = rnd(id);
  const kind = id % 5;
  const a = hue(id * 3), b = (a + 30 + Math.floor(r() * 60)) % 360;
  const sky = [`hsl(${a},60%,${kind === 1 ? 10 : 22}%)`, `hsl(${b},70%,${kind === 1 ? 22 : 55}%)`];
  let body = '';
  const sunX = w * (0.25 + r() * 0.5), sunY = h * (0.3 + r() * 0.2), sunR = w * (0.07 + r() * 0.06);
  if (kind === 1) {
    for (let i = 0; i < 60; i++) body += `<circle cx="${n(r() * w)}" cy="${n(r() * h * 0.5)}" r="${n(r() * 1.6 + 0.3)}" fill="#fff" opacity="${n(0.3 + r() * 0.6)}"/>`;
    body += `<circle cx="${n(sunX)}" cy="${n(sunY * 0.7)}" r="${n(sunR * 0.7)}" fill="hsl(${b},40%,88%)" opacity=".9"/>`;
    let x = 0;
    while (x < w) {
      const bw = w * (0.05 + r() * 0.09), bh = h * (0.18 + r() * 0.38);
      body += `<rect x="${n(x)}" y="${n(h - bh)}" width="${n(bw)}" height="${n(bh)}" fill="hsl(${a},35%,${n(6 + r() * 6)}%)"/>`;
      for (let wy = h - bh + 8; wy < h - 6; wy += 12) for (let wx = x + 5; wx < x + bw - 6; wx += 10)
        if (r() > 0.62) body += `<rect x="${n(wx)}" y="${n(wy)}" width="4" height="6" fill="hsl(${n(40 + r() * 20)},90%,70%)" opacity=".85"/>`;
      x += bw + 2;
    }
  } else {
    body += `<circle class="sun" cx="${n(sunX)}" cy="${n(sunY)}" r="${n(sunR * 2.4)}" fill="hsl(${b},90%,75%)" opacity=".18"/>`;
    body += `<circle cx="${n(sunX)}" cy="${n(sunY)}" r="${n(sunR)}" fill="hsl(${(b + 20) % 360},95%,80%)"/>`;
    for (let L = 0; L < 4; L++) {
      const base = h * (0.5 + L * 0.13), amp = h * (kind === 2 ? 0.05 : kind === 3 ? 0.02 : 0.16) * (1 - L * 0.15);
      const light = 30 - L * 6, sat = 45;
      const col = kind === 3 && L > 1 ? `hsl(${(a + 180) % 360},55%,${24 - L * 4}%)` : kind === 4 ? `hsl(${120 + L * 8},${sat}%,${light - 8}%)` : `hsl(${a},${sat}%,${light}%)`;
      let d = `M0 ${h} L0 ${n(base)}`;
      const steps = 8 + Math.floor(r() * 6);
      for (let i = 1; i <= steps; i++) {
        const x = (w * i) / steps, y = base - amp * (kind === 0 ? (i % 2 ? 1 : 0.2) * r() * 1.6 : Math.sin(i + L + r()) * 0.8 + 0.4);
        d += kind === 0 ? ` L${n(x)} ${n(y)}` : ` Q${n(x - w / steps / 2)} ${n(y - amp * 0.6)} ${n(x)} ${n(y)}`;
      }
      body += `<path d="${d} L${w} ${h} Z" fill="${col}"/>`;
      if (kind === 4 && L >= 2) for (let t = 0; t < 14; t++) { const tx = r() * w, ty = base + r() * h * 0.08; body += `<path d="M${n(tx)} ${n(ty - h * 0.12)} L${n(tx - w * 0.025)} ${n(ty)} L${n(tx + w * 0.025)} ${n(ty)} Z" fill="hsl(150,40%,${8 + L * 2}%)"/>`; }
    }
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid slice">
<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient>
<linearGradient id="v" x1="0" y1="0" x2="0" y2="1"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient></defs>
<rect width="100%" height="100%" fill="url(#s)"/>${body}<rect width="100%" height="100%" fill="url(#v)"/></svg>`;
}

// Multi-view channel pictures (16:9) and kids-mode posters (2:3). Ids picked for colour and variety.
const wide = process.argv[2] === 'all' ? Array.from({ length: 40 }, (_, i) => 3000 + i) : [];
const tall = process.argv[2] === 'all' ? Array.from({ length: 40 }, (_, i) => 1000 + i) : [];
const pick = JSON.parse(fs.readFileSync(path.join(root, 'build/art.json'), 'utf8'));
for (const id of [...wide, ...pick.wide]) fs.writeFileSync(path.join(out, `w${id}.svg`), scene(id, 640, 360));
for (const id of [...tall, ...pick.tall]) fs.writeFileSync(path.join(out, `t${id}.svg`), scene(id, 300, 450));
console.log('art:', fs.readdirSync(out).length, 'files');
