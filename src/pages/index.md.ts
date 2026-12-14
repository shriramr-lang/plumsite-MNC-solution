// The page in Markdown, at <mount>/index.md: the same copy as the HTML, for
// AI assistants and agents. Points its canonical at the HTML page so it never
// competes with it in search, and stays out of the sitemap.
import type { APIRoute } from 'astro';
import { canonical } from '../lib/site';
import { pageMarkdown } from '../lib/markdown';

export const GET: APIRoute = () =>
  new Response(pageMarkdown(), {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
      Link: `<${canonical('')}>; rel="canonical"`,
      'X-Robots-Tag': 'noindex',
    },
  });
