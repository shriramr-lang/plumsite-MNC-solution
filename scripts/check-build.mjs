#!/usr/bin/env node
/**
 * check-build: audit dist/ before pushing to the branch Webflow Cloud deploys.
 *
 *   npm run build && npm run check      (must end "0 failed")
 *
 * Fails (exit 1) on what would break the page on the live site or cost it in
 * search: missing or duplicate SEO tags, a wrong canonical, invalid JSON-LD,
 * FAQ schema that doesn't match the visible FAQs, more than one <h1>,
 * analytics loaded twice or not at all, placeholder copy, stale ?v= hashes,
 * asset URLs that don't resolve under the mount, broken config (base/adapter/
 * output in astro.config, an exact astro pin, prerender, trailingSlash 'always'),
 * and files over Webflow Cloud's size limit. Warns on lengths to look at.
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { hashes } from './version-assets.mjs';
import { APP, ORIGIN, MOUNT, ROOT, GTM_ID, AHREFS } from './site-config.mjs';

/** House style: no em or en dashes in what readers see (on for plumhq.com). */
const NO_DASHES = true;

const DIST = process.env.CHECK_DIST_DIR ? path.resolve(process.env.CHECK_DIST_DIR) : path.join(APP, 'dist');
const errors = [], warns = [], ok = [];
const need = (cond, msg) => (cond ? ok.push(msg) : errors.push(msg));
if (!fs.existsSync(DIST)) { console.error('✗ no dist/ — run `npm run build` first'); process.exit(1); }
const clientDir = fs.existsSync(path.join(DIST, 'client')) ? path.join(DIST, 'client') : DIST;
const distFile = (f) => [path.join(DIST, f), path.join(clientDir, f)].find((p) => fs.existsSync(p));

// ── Config that makes or breaks a Webflow Cloud deploy ──────────────────────
const cfg = fs.readFileSync(path.join(APP, 'astro.config.mjs'), 'utf8').replace(/\/\/.*$/gm, '');
need(!/\bbase\s*:/.test(cfg) && !/\badapter\s*:/.test(cfg) && !/\boutput\s*:/.test(cfg), 'astro.config has no base/adapter/output (Webflow Cloud sets them)');
need(!/trailingSlash\s*:\s*['"]always/.test(cfg), "no trailingSlash: 'always'");
const pkg = JSON.parse(fs.readFileSync(path.join(APP, 'package.json'), 'utf8'));
need(/^\^/.test(pkg.dependencies?.astro || ''), `astro is a caret range (${pkg.dependencies?.astro})`);
const pages = fs.readdirSync(path.join(APP, 'src/pages'), { recursive: true }).filter((f) => /\.(astro|ts|js|md)$/.test(f));
const pre = pages.filter((f) => /export\s+const\s+prerender/.test(fs.readFileSync(path.join(APP, 'src/pages', f), 'utf8')));
need(pre.length === 0, `no prerender exports${pre.length ? `: ${pre.join(', ')}` : ''}`);
need(fs.existsSync(path.join(APP, 'webflow.json')), 'webflow.json present');

// ── Head ───────────────────────────────────────────────────────────────────
const staging = process.argv.includes('--staging');
const decode = (s = '') => s.replace(/&(?:amp|apos|quot|lt|gt|nbsp|#\d+|#x[\da-f]+);/gi, (entity) => {
  const key = entity.slice(1, -1).toLowerCase();
  if (key.startsWith('#x')) return String.fromCodePoint(parseInt(key.slice(2), 16));
  if (key.startsWith('#')) return String.fromCodePoint(Number(key.slice(1)));
  return { amp: '&', apos: "'", quot: '"', lt: '<', gt: '>', nbsp: ' ' }[key];
});
const normalized = (s = '') => s.replace(/\s+/g, ' ').trim();
const visibleText = (s) => normalized(decode(s.replace(/<[^>]+>/g, '')));
const indexFile = distFile('index.html');
if (!indexFile) { console.error('✗ dist has no index.html'); process.exit(1); }
const html = fs.readFileSync(indexFile, 'utf8');
const head = html.slice(0, html.indexOf('</head>'));
const meta = (attr, name) => {
  const all = [...head.matchAll(new RegExp(`<meta[^>]*${attr}="${name}"[^>]*>`, 'g'))];
  return { n: all.length, content: all[0] ? decode((all[0][0].match(/content="([^"]*)"/) || [])[1]) : undefined };
};
const titles = [...head.matchAll(/<title>([^<]*)<\/title>/g)];
need(titles.length === 1, 'one <title>');
const title = decode(titles[0]?.[1]);
if (title.length > 62) warns.push(`<title> is ${title.length} chars (aim for ~60): ${title}`);
const desc = meta('name', 'description');
need(desc.n === 1, 'one meta description');
if (desc.content && (desc.content.length < 70 || desc.content.length > 160)) warns.push(`description is ${desc.content.length} chars (70 to 160)`);
need((head.match(/rel="canonical"/g) || []).length === 1 && head.includes(`<link rel="canonical" href="${ROOT}">`), `canonical is ${ROOT}`);
need(meta('name', 'robots').content?.startsWith(staging ? 'noindex' : 'index'), staging ? 'staging is noindex' : 'robots allows indexing (production mount)');
for (const p of ['og:title', 'og:description', 'og:image', 'og:url']) need(meta('property', p).n === 1, `one ${p}`);
need(meta('property', 'og:url').content === ROOT, 'og:url matches the canonical');
need(meta('property', 'og:image').content?.startsWith(`${ROOT}/og/share.jpg?v=`), 'OG image URL is on the canonical mount');
need(meta('name', 'twitter:card').content === 'summary_large_image', 'twitter card');
need(/rel="icon"[^>]*favicon-32\.png/.test(head) && /rel="apple-touch-icon"/.test(head), 'favicon links');
for (const f of ['favicon-32.png', 'favicon-192.png', 'apple-touch-icon.png']) if (!distFile(f)) warns.push(`public/${f} is missing (add the site's icons)`);
const shareFile = distFile('og/share.jpg');
const share = shareFile ? await sharp(shareFile).metadata() : {};
need(share.format === 'jpeg' && share.width === 1200 && share.height === 630, 'share image is an actual 1200 × 630 JPEG');

// ── Structured data ────────────────────────────────────────────────────────
const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
need(ld.length === 1, 'one JSON-LD block');
try {
  const g = JSON.parse(ld[0][1]);
  const types = g['@graph'].map((n) => n['@type']);
  need(['Organization', 'WebSite', 'WebPage', 'BreadcrumbList', 'Service', 'FAQPage'].every((t) => types.includes(t)), `JSON-LD has ${types.join(', ')}`);
  const faqLd = g['@graph'].find((n) => n['@type'] === 'FAQPage')?.mainEntity || [];
  const faqVisible = [...html.matchAll(/<details class="faq-wrap faq__item"[^>]*>([\s\S]*?)<\/details>/g)].map(([, item]) => ({
    question: visibleText(item.match(/<h3 class="faq__q"[^>]*>([\s\S]*?)<\/h3>/)?.[1] ?? ''),
    answer: visibleText(item.match(/<p class="body-regular-3[^"]*"[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? ''),
  }));
  need(faqVisible.length > 0 && faqLd.length === faqVisible.length && faqLd.every((q, i) => (
    q.name === faqVisible[i].question && normalized(q.acceptedAnswer?.text) === faqVisible[i].answer && Boolean(faqVisible[i].answer)
  )), `FAQPage matches all ${faqVisible.length} visible questions and answers`);
  for (const f of ['index.md', 'llms.txt']) {
    const file = distFile(f);
    if (!file) continue;
    const body = fs.readFileSync(file, 'utf8');
    need(faqVisible.every(({ question, answer }) => body.includes(`### ${question}\n\n${answer}\n`)), `${f} includes the visible FAQ answers`);
  }
} catch (e) { errors.push(`JSON-LD does not parse: ${e.message}`); }

// ── Content ────────────────────────────────────────────────────────────────
need((html.match(/<h1[\s>]/g) || []).length === 1, 'exactly one <h1>');
const imgs = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
need(imgs.every((i) => /\salt="/.test(i)), 'every <img> has an alt attribute');
const main = html.slice(0, html.indexOf('<body')) + html.slice(html.indexOf('<main'), html.indexOf('</main>'));
const aiText = ['index.md', 'llms.txt'].map(distFile).filter(Boolean).map((p) => fs.readFileSync(p, 'utf8')).join('\n');
need(!/\[PLACEHOLDER|\bTODO\b|lorem ipsum/i.test(main + aiText), 'no [PLACEHOLDER] / TODO / lorem ipsum copy (page, index.md, llms.txt)');
// Currency: "$" means US dollars. Any block with dollar amounts says so once; no "$100 USD" or "USD 100".
const money = [main.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' '), aiText];
need(money.every((t) => !/\$\d/.test(t) || /US dollars \(USD\)/.test(t)), 'dollar amounts are declared as US dollars (USD) on the page, in index.md and in llms.txt');
need(money.every((t) => !/\$[\d,.]+\+?\s*USD\b|\bUSD\s*\$?\d|\bUS\$/.test(t)), 'one currency style: $ with a US dollars (USD) line, never "$100 USD", "USD 100" or "US$"');
const ctas = [...main.matchAll(/<a\b[^>]*>/g)].map((m) => m[0]).filter((a) => /class="[^"]*\b(?:btn|button-[34])\b/.test(a));
need(ctas.length > 0 && ctas.every((a) => /data-cta="[^"]+"/.test(a)), `all ${ctas.length} page buttons have data-cta`);
if (NO_DASHES) {
  const page = main.replace(/<!--[\s\S]*?-->/g, '');
  const texts = { 'index.html': page };
  for (const f of ['index.md', 'llms.txt']) { const p = distFile(f); if (p) texts[f] = fs.readFileSync(p, 'utf8'); }
  const hits = Object.entries(texts).flatMap(([f, t]) => [...t.matchAll(/.{0,30}[–—].{0,30}/g)].map((m) => `${f}: …${m[0]}…`));
  need(hits.length === 0, `no em or en dashes (house style)${hits.length ? `:\n      ${hits.slice(0, 8).join('\n      ')}` : ''}`);
}

// ── Analytics: GTM (production hosts only) and Ahrefs, once each; GA4 never direct.
if (GTM_ID) need((html.match(/googletagmanager\.com\/gtm\.js/g) || []).length === (staging ? 0 : 1) && (staging || html.includes(GTM_ID)), staging ? 'no GTM on staging' : 'GTM container once');
else warns.push('no GTM container set in src/lib/site.ts');
if (AHREFS) need((html.match(/analytics\.ahrefs\.com\/analytics\.js/g) || []).length === (staging ? 0 : 1), staging ? 'no Ahrefs on staging' : 'Ahrefs Web Analytics once');
need(!/gtag\/js\?id=G-/.test(html), 'GA4 not loaded directly (it comes through GTM)');

// ── Assets: every local URL resolves under the mount, ?v= hashes are fresh.
const base = staging ? process.env.CHECK_MOUNT || '/mnc-preview' : MOUNT;
const esc = base.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const refs = new Set([...html.matchAll(new RegExp(`(?:src|href|poster|data-src)="(${esc}/[^"?#]+)`, 'g'))].map((m) => m[1]));
for (const [, set] of html.matchAll(/(?:image)?srcset="([^"]+)"/g)) {
  for (const candidate of set.split(',')) {
    const url = candidate.trim().split(/\s+/)[0];
    if (url.startsWith(`${base}/`)) refs.add(url.split(/[?#]/)[0]);
  }
}
const missing = [...refs].filter((r) => !/\.(md|txt|xml)$/.test(r) && !fs.existsSync(path.join(clientDir, r.slice(base.length))));
need(missing.length === 0, `every asset URL exists${missing.length ? `: missing ${missing.join(', ')}` : ''}`);
const absLocal = [...html.matchAll(/(?:src|href)="(\/(?!\/)[^"]*)"/g)].map((m) => m[1]).filter((u) => u !== base && !u.startsWith(`${base}/`));
need(absLocal.length === 0, `no root-relative URLs outside the mount (use href())${absLocal.length ? `: ${absLocal.slice(0, 5).join(', ')}` : ''}`);
const fresh = hashes();
const stale = Object.entries(fresh).filter(([f, h]) => html.includes(`${f}?v=`) && !html.includes(`${f}?v=${h}`));
need(stale.length === 0, `?v= hashes current${stale.length ? ` (stale: ${stale.map(([f]) => f).join(', ')}; run npm run versions)` : ''}`);
if (!fs.existsSync(path.join(DIST, 'server'))) {
  const missingFiles = ['index.md', 'llms.txt', 'sitemap.xml', '404.html'].filter((f) => !distFile(f));
  need(missingFiles.length === 0, `all discovery and 404 files are built${missingFiles.length ? `: missing ${missingFiles.join(', ')}` : ''}`);
  const sitemap = distFile('sitemap.xml');
  if (sitemap) {
    const locs = [...fs.readFileSync(sitemap, 'utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(([, u]) => u);
    need(locs.length === 1 && locs[0] === ROOT, 'sitemap lists only the canonical HTML page');
  }
}

// ── Webflow Cloud limits: 20 MB per static file.
const big = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); const s = fs.statSync(p); if (s.isDirectory()) walk(p); else if (s.size > 20 * 1024 * 1024) big.push(path.relative(DIST, p)); } })(DIST);
need(big.length === 0, `no file over 20 MB${big.length ? `: ${big.join(', ')}` : ''}`);

for (const m of ok) console.log(`  ✓ ${m}`);
for (const m of warns) console.log(`  ! ${m}`);
for (const m of errors) console.log(`  ✗ ${m}`);
console.log(`\n${ok.length} passed, ${warns.length} warnings, ${errors.length} failed`);
process.exit(errors.length ? 1 : 0);
