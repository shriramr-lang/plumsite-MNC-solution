// Reads the app's identity from src/lib/site.ts and src/lib/content.ts, so the
// scripts never carry their own copy of the mount path or origin.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const APP = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const read = (f) => fs.readFileSync(path.join(APP, f), 'utf8');
const pick = (src, name) => (src.match(new RegExp(`export const ${name} = '([^']*)'`)) || [])[1] ?? '';
const field = (src, name) => (src.match(new RegExp(`\\b${name}: '((?:[^'\\\\]|\\\\.)*)'`)) || [])[1]?.replace(/\\'/g, "'") ?? '';

const site = read('src/lib/site.ts');
const content = read('src/lib/content.ts');

export const ORIGIN = pick(site, 'ORIGIN');
export const MOUNT = pick(site, 'MOUNT');
export const ROOT = `${ORIGIN}${MOUNT}`;
export const GTM_ID = pick(site, 'GTM_ID');
export const AHREFS = pick(site, 'AHREFS_ANALYTICS_KEY');
export const APP_ID = pick(site, 'APP_ID');
export const PAGE = {
  title: field(content, 'title'),
  description: field(content, 'description'),
  crumb: field(content, 'crumb'),
};
