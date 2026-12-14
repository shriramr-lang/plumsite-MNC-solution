#!/usr/bin/env node
/**
 * make-og: writes public/og/share.jpg (1200×630, JPEG, which every social
 * network reads).
 *
 * - If the designer's share image is at src/assets/og-source.(jpg|png|webp),
 *   it is resized to cover 1200×630.
 * - Otherwise the MNC share treatment uses the campaign’s hero illustration
 *   with the page title, so it remains reproducible without a separate export.
 *
 *   npm run og      (also refreshes the ?v= hashes)
 */
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { APP, PAGE, ORIGIN, MOUNT } from './site-config.mjs';

const out = path.join(APP, 'public/og/share.jpg');
fs.mkdirSync(path.dirname(out), { recursive: true });
const src = ['jpg', 'jpeg', 'png', 'webp'].map((e) => path.join(APP, `src/assets/og-source.${e}`)).find((p) => fs.existsSync(p));

if (src) {
  await sharp(src).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 90, mozjpeg: true }).toFile(out);
  console.log(`✓ public/og/share.jpg from ${path.relative(APP, src)}`);
} else {
  const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const title = (PAGE.title.split(' | ')[0] || PAGE.title).trim();
  const lines = [];
  for (const word of title.split(/\s+/)) {
    const last = lines.at(-1);
    if (last && last.length + word.length + 1 <= 22) lines[lines.length - 1] = `${last} ${word}`;
    else lines.push(word);
  }
  const size = lines.length > 3 ? 48 : 52;
  const tspans = lines.map((l, i) => `<tspan x="68" dy="${i ? size * 1.14 : 0}">${esc(l)}</tspan>`).join('');
  const host = new URL(ORIGIN).host.replace(/^www\./, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
  <rect width="1200" height="630" fill="#3a0e2b"/>
  <text x="68" y="111" font-family="Georgia, serif" font-size="43" fill="#fffaf2">Plum</text>
  <path d="M68 140h70" stroke="#ff737f" stroke-width="3"/>
  <text x="68" y="${337 - (lines.length - 1) * size * 0.44}" font-family="Georgia, 'DejaVu Serif', serif" font-size="${size}" fill="#fffaf2">${tspans}</text>
  <text x="68" y="549" font-family="Helvetica, Arial, 'DejaVu Sans', sans-serif" font-size="25" fill="#f3c9d7">${esc(host + MOUNT)}</text>
</svg>`;
  const width = 498, height = 530;
  const mask = Buffer.from(`<svg width="${width}" height="${height}"><rect width="${width}" height="${height}" rx="16" fill="white"/></svg>`);
  const hero = await sharp(path.join(APP, 'public/img/hero-team-handshake-1200.webp'))
    .resize(width, height, { fit: 'cover' }).toBuffer();
  const art = await sharp(hero).ensureAlpha().composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
  await sharp(Buffer.from(svg)).composite([{ input: art, left: 652, top: 50 }]).jpeg({ quality: 90, mozjpeg: true }).toFile(out);
  console.log('✓ public/og/share.jpg from the campaign hero and title');
}
