#!/usr/bin/env node
/**
 * version-assets: content hashes for the CSS, JS and share image in public/,
 * written to src/lib/asset-versions.json and used as ?v=<hash> on every reference.
 *
 * Cloudflare caches every URL on the main site for hours and ignores the app's
 * cache headers, so a changed file needs a new URL to show up straight away.
 * Stable paths with a query string (rather than Astro's hashed bundle names)
 * also mean a page cached from the previous deploy still finds its CSS.
 * Webflow Cloud ignores custom build scripts: run this after editing any of
 * these files and commit the JSON. `npm run check` fails if it is stale.
 */
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
/** Every file that is referenced with ?v=. Files that don't exist (e.g. the
 *  chrome when the app has no navbar/footer) are skipped. */
const CANDIDATES = ['plum-chrome/chrome.css', 'app.css', 'app.js', 'og/share.jpg'];
export const FILES = CANDIDATES.filter((f) => fs.existsSync(path.join(APP, 'public', f)));
/** Part of every hash. Bump it to give every file a new URL even when its
 *  content hasn't changed: the way out when a browser or a Cloudflare edge is
 *  holding a bad copy (e.g. a 404 cached during a deploy). */
export const RELEASE = '1';

export function hashes() {
  return Object.fromEntries(
    FILES.map((f) => [f, createHash('sha256').update(RELEASE).update(fs.readFileSync(path.join(APP, 'public', f))).digest('hex').slice(0, 10)]),
  );
}

if (fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  fs.writeFileSync(path.join(APP, 'src/lib/asset-versions.json'), JSON.stringify(hashes(), null, 2) + '\n');
  console.log('✓ src/lib/asset-versions.json');
}
