// @ts-check
import { defineConfig } from 'astro/config';

// Webflow Cloud owns the deployment settings. At build time it sets `base` and
// `build.assetsPrefix` from the environment's mount path (/mnc-solution), adds the
// Cloudflare adapter and switches `output` to 'server'. Don't declare any of
// those here: this file stays almost empty on purpose.
//
// Locally the npm scripts pass `--base /mnc-solution`, so dev and preview reproduce
// the production URLs.
//
// No page has a `prerender` export. On Webflow Cloud every page renders on
// demand in the Worker, which keeps the mount path out of the trailing-slash
// redirect loop (a prerendered <mount>/index.html is 307'd to <mount>/ by the
// asset router, and Webflow's edge 301s the slash straight back off).
// Never set trailingSlash: 'always' for the same reason.
export default defineConfig({
  site: 'https://www.plumhq.com',
  build: { format: 'file' },
});
