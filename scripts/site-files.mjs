#!/usr/bin/env node
/**
 * site-files: prepares the two files on the main Webflow site that must
 * mention this app, starting from the LIVE versions so nobody's earlier edits
 * get lost:
 *
 *   docs/robots.txt     the live robots.txt + `Sitemap: <origin><mount>/sitemap.xml`
 *   docs/root-llms.txt  the live /llms.txt + this app's entry under a section
 *
 *   npm run site-files -- --section "Research and reports"
 *   npm run site-files -- --section "..." --summary "One or two sentences."
 *   npm run site-files -- --robots-from saved.txt --llms-from saved.txt   (offline)
 *
 * The person then pastes both into Webflow → Site settings → SEO (robots.txt)
 * and the llms.txt upload, saves and publishes. Running it again is safe:
 * an existing entry for this app is replaced, not duplicated.
 */
import fs from 'node:fs';
import path from 'node:path';
import { APP, ORIGIN, MOUNT, ROOT, PAGE } from './site-config.mjs';

const args = process.argv.slice(2);
const arg = (k) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : undefined; };
const section = arg('section');
const summary = arg('summary') || PAGE.description;

async function live(file, from) {
  if (from) return fs.readFileSync(from, 'utf8');
  const url = `${ORIGIN}/${file}?cb=${Date.now()}`;
  const r = await fetch(url, { headers: { 'cache-control': 'no-cache' } });
  if (!r.ok) throw new Error(`${url} answered ${r.status}`);
  return r.text();
}

fs.mkdirSync(path.join(APP, 'docs'), { recursive: true });

// robots.txt: add this app's sitemap next to the other app sitemaps, above the
// site's own Sitemap line, unless it's already there.
{
  let robots = await live('robots.txt', arg('robots-from'));
  const line = `Sitemap: ${ROOT}/sitemap.xml`;
  if (robots.split(/\r?\n/).some((l) => l.trim() === line)) {
    console.log(`= robots.txt already has ${line}`);
  } else {
    const lines = robots.replace(/\s+$/, '').split(/\r?\n/);
    const mainIdx = lines.findIndex((l) => l.trim() === `Sitemap: ${ORIGIN}/sitemap.xml`);
    if (mainIdx >= 0) {
      // After the last app sitemap that sits before the main one, else just above it.
      let at = mainIdx;
      while (at > 0 && lines[at - 1].trim() === '') at--;
      const appLines = lines.slice(0, at).map((l, i) => [l, i]).filter(([l]) => /^Sitemap:/i.test(l.trim()));
      if (appLines.length) lines.splice(appLines[appLines.length - 1][1] + 1, 0, line);
      else lines.splice(mainIdx, 0, line, '');
    } else {
      lines.push('', line);
    }
    robots = lines.join('\n') + '\n';
    console.log(`+ robots.txt: ${line}`);
  }
  fs.writeFileSync(path.join(APP, 'docs/robots.txt'), robots);
  console.log('✓ docs/robots.txt');
}

// Root llms.txt: one bullet for this app under the chosen section.
{
  let llms;
  try { llms = await live('llms.txt', arg('llms-from')); } catch (e) { console.log(`! no root llms.txt (${e.message}); skipped`); process.exit(0); }
  const entry = `- [${PAGE.crumb}](${ROOT}): ${summary.replace(/\s+$/, '')}${/[.!?]$/.test(summary.trim()) ? '' : '.'} Map for AI assistants: ${ROOT}/llms.txt. Full page as Markdown: ${ROOT}/index.md`;
  const lines = llms.replace(/\s+$/, '').split(/\r?\n/);
  const existing = lines.findIndex((l) => l.startsWith('- [') && l.includes(`](${ROOT})`));
  if (existing >= 0) {
    lines[existing] = entry;
    console.log('~ root llms.txt: replaced the existing entry');
  } else {
    const headings = lines.map((l, i) => [l, i]).filter(([l]) => /^## /.test(l));
    if (!section) {
      console.log(`! pass --section "<heading>" to place the entry. Sections in the live llms.txt:\n  ${headings.map(([l]) => l.slice(3)).join('\n  ')}`);
      process.exit(1);
    }
    const h = headings.find(([l]) => l.slice(3).trim().toLowerCase() === section.trim().toLowerCase());
    if (h) {
      const next = headings.find(([, i]) => i > h[1]);
      let at = next ? next[1] : lines.length;
      while (at > h[1] + 1 && lines[at - 1].trim() === '') at--;
      lines.splice(at, 0, entry);
      console.log(`+ root llms.txt: entry added under "## ${section}"`);
    } else {
      lines.push('', `## ${section}`, '', entry);
      console.log(`+ root llms.txt: new section "## ${section}" with the entry (no such heading existed)`);
    }
  }
  fs.writeFileSync(path.join(APP, 'docs/root-llms.txt'), lines.join('\n') + '\n');
  console.log('✓ docs/root-llms.txt');
}
