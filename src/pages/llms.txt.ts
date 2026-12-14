// llms.txt: a plain-text map of the page for AI assistants and answer
// engines, at <mount>/llms.txt. Google Search does not read it. Linked from
// the page's head (rel="describedby") and from the site's root /llms.txt
// (scripts/site-files.mjs adds the entry there).
import type { APIRoute } from 'astro';
import { canonical, ctaHref, ORIGIN, ORG_NAME } from '../lib/site';
import { PAGE, HERO, FAQ, KEY_FACTS, text, md } from '../lib/content';
import { pageMarkdown } from '../lib/markdown';

export const GET: APIRoute = () => {
  const full = pageMarkdown();
  const lines = [
    `# ${PAGE.crumb}`,
    '',
    HERO.lede.map((p) => `> ${md(p)}`).join('\n>\n'),
    '',
    PAGE.definition,
    '',
    `${PAGE.description} Published by ${ORG_NAME} (${ORIGIN}). Updated ${PAGE.dateModified}.`,
    '',
    '## Pages',
    '',
    `- [${PAGE.crumb}](${canonical('')}): ${text(HERO.headline).replace(/\.$/, '')}. The whole page in Markdown: ${canonical('/index.md')} (~${Math.max(1, Math.round(full.length / 1000))}k characters)`,
    `- [${text(HERO.cta)}](${ctaHref('llms')}): the page's main call to action`,
    `- [${ORG_NAME} homepage](${ORIGIN})`,
    '',
    '## Key facts',
    '',
    ...KEY_FACTS.map((f) => `- ${md(f)}`),
    ...(FAQ.items.length ? [`- ${FAQ.items.length} frequently asked questions are answered in full at the end of the page below.`] : []),
    '',
    '## Full page',
    '',
    full,
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } });
};
