// The app's sitemap: <mount>/sitemap.xml, production URLs only.
// Webflow's own sitemap does not know about Webflow Cloud routes, so
// scripts/site-files.mjs adds `Sitemap: <origin><mount>/sitemap.xml` to the
// site's robots.txt, and it is submitted in Search Console.
// The Markdown edition stays out of it (its canonical points at the page).
import type { APIRoute } from 'astro';
import { canonical } from '../lib/site';
import { PAGE } from '../lib/content';

/** Images worth listing for Google Images: paths under public/. */
const images = ['og/share.jpg'];

export const GET: APIRoute = () =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
      `  <url>\n    <loc>${canonical('')}</loc>\n    <lastmod>${PAGE.dateModified}</lastmod>\n` +
      images.map((i) => `    <image:image><image:loc>${canonical(`/${i}`)}</image:loc></image:image>\n`).join('') +
      `  </url>\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } },
  );
