// The app's identity: canonical URLs, analytics, share defaults, CTAs.
// Everything SEO-facing reads from here, and scripts/check-build.mjs and
// scripts/site-files.mjs read ORIGIN, MOUNT and GTM_ID from this file too.
//
// Canonical URLs always point at production, whatever environment builds the
// app, so a staging mount or a local preview never competes in search.

export const ORIGIN = 'https://www.plumhq.com';
/** Must match the mount path of the Webflow Cloud environment. */
export const MOUNT = '/mnc-solution';
export const ROOT = `${ORIGIN}${MOUNT}`;
/** Short name used in analytics events ({ page: APP_ID }) and file names. */
export const APP_ID = 'mnc-solution';

/** Production URL for a path under the mount ('' or '/' is the page itself). */
export const canonical = (p = '') => `${ROOT}${p === '/' ? '' : p}`.replace(/\/$/, '');

/** Link under the current base (the mount on Webflow Cloud and locally).
 *  Every local URL on the page goes through this. Never hard-code the mount. */
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const href = (p = '') => {
  const clean = p.replace(/^\//, '');
  return clean ? `${base}/${clean}` : base || '/';
};

/** The main site's GTM container (GA4 and ad pixels come through it).
 *  Loaded on production hosts only. '' ships without it. */
export const GTM_ID = 'GTM-NRWNV4G';
/** Hostnames GTM may load on (a regex source). Local and preview traffic never reaches GA4. */
export const GTM_HOSTS = '^(www\\.)?plumhq\\.com$';
/** Ahrefs Web Analytics key (not in GTM). Its script ignores localhost itself. '' ships without it. */
export const AHREFS_ANALYTICS_KEY = 'ItUz8HwzBdaLPj8QnqrHAg';

/** The homepage publishes these entities; this page references the same @ids
 *  so search engines merge them into one organisation. */
export const ORG_NAME = 'Plum';
export const ENTITY = {
  organization: `${ORIGIN}/#organization`,
  website: `${ORIGIN}/#website`,
  logo: 'https://cdn.prod.website-files.com/63413ad4dec8a91fe53f4fb0/6875d6002f4ee75eaa3bed48_plum%20logo.svg',
  /** Word for word from the homepage's Organization node (read 2026-12-10), so
   *  answer engines see one description of Plum everywhere. Re-copy if the
   *  homepage's changes. The legal entity and registration are in the footer. */
  legalName: 'Plum Benefits Private Limited',
  description:
    'Plum is an employee health benefits and insurance platform in India. It arranges group health, group term life and group personal accident insurance for startups, SMBs, enterprises and multinational companies, with telehealth, health checkups and mental health support. Insurance is offered and serviced by Plum Benefits Insurance Brokers Private Limited, an IRDAI-registered direct broker (Life & General), registration no. 897.',
};

export const SOCIAL = {
  twitter: '@getplumhq',
  sameAs: ['https://www.linkedin.com/company/plumhq', 'https://x.com/getplumhq', 'https://www.instagram.com/getplumhq/'] as string[],
};

/** The primary CTA. Links to the same site go out clean (UTM tags on internal
 *  links start a new GA4 session and wipe the real traffic source); which
 *  button was clicked is tracked through each button's data-cta attribute
 *  instead. Links to another domain get UTM tags so that site can attribute
 *  the visit. */
export const CTA_URL = 'https://www.plumhq.com/get-quote';
export const ctaHref = (placement: string) => {
  const u = new URL(CTA_URL);
  if (u.host === new URL(ORIGIN).host) return CTA_URL;
  u.searchParams.set('utm_source', new URL(ORIGIN).host.replace(/^www\./, ''));
  u.searchParams.set('utm_medium', 'website');
  u.searchParams.set('utm_campaign', APP_ID);
  u.searchParams.set('utm_content', placement);
  return u.toString();
};
