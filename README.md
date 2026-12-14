# India benefits for global companies

Run a world-class India health plan from HQ: benchmarks for MNCs and GCCs, cover with no deductible or co-payment, and claims handled in India.

Intended production URL: **https://www.plumhq.com/mnc-solution**. This Astro app
replaces the existing Webflow page at that path. The current live page is not this build.

Project context, rules (approved numbers, writing style, placeholder markers) and the
history of changes live in `README.md` and `CHANGELOG.md` at the root of the `mnc`
folder. Read those first.

| URL | What it is |
|---|---|
| `/mnc-solution` | The page |
| `/mnc-solution/index.md` | The page in Markdown, for AI assistants (canonical → the page, `noindex`) |
| `/mnc-solution/llms.txt` | Map + full text for AI assistants, linked from the site's root `/llms.txt` |
| `/mnc-solution/sitemap.xml` | The app's sitemap (Webflow's own sitemap doesn't know about Cloud routes) |
| anything else under `/mnc-solution` | A real 404 |

## Run it locally

```bash
npm install
npm run dev        # http://localhost:4321/mnc-solution
```

Node 22.12+. Keep `astro` a caret range in package.json, never an exact pin:
Webflow's builder adds the latest `@astrojs/cloudflare`, and an exact pin fails
the deploy with `ERESOLVE`.

## Where things live

```
src/lib/content.ts      every word on the page (one source for the HTML, index.md, llms.txt, JSON-LD)
src/lib/site.ts         origin, mount path, GTM + Ahrefs, organisation, CTA link
src/lib/schema.ts       JSON-LD (@graph includes WebPage, Service, BreadcrumbList and FAQPage)
src/lib/chrome.ts       picks up the main site's navbar/footer from src/chrome/ if present
src/layouts/Page.astro  <head> (SEO, Open Graph, favicons, analytics), navbar, footer
src/pages/index.astro   the page's markup
public/app.css, app.js  styles; CTA and FAQ dataLayer events
public/plum-chrome/     navbar/footer styles (only when the chrome is on)
scripts/                share image, ?v= versioning, pre-push checks, robots/llms files
docs/                   files to paste into the Webflow site settings
```

## Changing it

- **Copy:** `src/lib/content.ts`, then bump `PAGE.dateModified`.
- **CSS/JS:** edit `public/app.css` or `public/app.js`, then `npm run versions`
  and commit `src/lib/asset-versions.json`. The main site's CDN caches every URL
  for hours, so a changed file needs a new `?v=`.
- **Share image:** `npm run og` builds it from the hero and title. A designer's
  `src/assets/og-source.jpg` overrides that treatment.
- **Quote CTAs** use `ctaHref('<placement>')` and `data-cta="<placement>"`.
  The country guide board uses `data-country` and keeps the existing country
  fields alongside the common `cta_click` fields.

## Before pushing

```bash
npm run build && npm run check     # must end "0 failed"
stage_dir=$(mktemp -d)
npm exec -- astro build --base /mnc-preview --outDir "$stage_dir"
CHECK_DIST_DIR="$stage_dir" npm run check -- --staging
```

## First production release

1. Close the outstanding benchmark source checks in the root README before
   publishing. Gana confirmed Priti Shetty's quote for this page on 2026-12-14.
2. With Gana's go-ahead, push to a review branch in
   [the target repository](https://github.com/shriramr-lang/plumsite-mnc-solution).
   Verify GitHub access, connect the repo to Webflow Cloud and preview the
   deploy under a staging mount. At cutover, unpublish or move the legacy
   Webflow page: Webflow pages take precedence over Cloud mounts at the same
   URL. Then publish the live Webflow site with the Cloud app mounted at
   `/mnc-solution`.
3. Check that the live HTML is the replacement, not just that it returns 200.
   Check `/mnc-solution/index.md` (Markdown, canonical `Link`, and `X-Robots-Tag:
   noindex`), `/mnc-solution/llms.txt`, `/mnc-solution/sitemap.xml`, and an
   unknown URL (404). Verify desktop and phone, the quote form destination,
   and one `cta_click` per click in GTM Preview and GA4 DebugView. Confirm
   the trigger passes `page` and `detail`; the app queues the event but
   cannot verify the GA4 tag from a local build.
4. Regenerate `docs/robots.txt` and `docs/root-llms.txt` from the latest live
   files with `npm run site-files`, using the MNC summary already in
   `docs/root-llms.txt`. Review the diff before applying the files in Webflow
   Site settings and publishing. The MNC-specific entry is updated; the
   site-wide claims summary still has different legacy turnaround figures
   and needs a separate numbers review. Add the “For MNCs” link to the main
   site's Solutions footer; the live India Benefits Stack already links to
   the canonical route. Submit the app sitemap and inspect the canonical URL
   in Search Console. Verify indexing and query impressions for the priority
   terms; compare answer-engine citations against the baseline. A passing
   build cannot confirm ranking.

Subsequent updates can deploy when a PR merges to the configured branch.

```bash
curl -sSI "https://www.plumhq.com/mnc-solution/index.md?cb=$RANDOM"
```

## Never

- add `base`, `adapter` or `output` to `astro.config.mjs` (Webflow Cloud sets them)
- add `export const prerender` to a page, or `trailingSlash: 'always'`
- hard-code `/mnc-solution` in a URL: use `href()` from `src/lib/site.ts`
- load GA4 directly (it comes through GTM)
