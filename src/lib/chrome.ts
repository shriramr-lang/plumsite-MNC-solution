// The main site's navbar and footer, when the app has them.
// `node <skill>/scripts/chrome.mjs on|off .` adds or removes the files in
// src/chrome/ and public/plum-chrome/; nothing else needs to change.
const files = import.meta.glob('../chrome/*.html', { query: '?raw', import: 'default', eager: true }) as Record<string, string>;
const pick = (name: string) => files[`../chrome/${name}.html`] ?? '';

export const navbar = pick('navbar');
export const footer = pick('footer');
export const navScript = pick('nav-script');
/** True when the navbar and footer are on the page. */
export const CHROME = Boolean(navbar);
/** The navbar's colours where no section sits under it (the top of the page,
 *  when the page starts below the fixed bar): '1' light page, plum text;
 *  '0' dark page, cream text. Sections override it with their own data-nav. */
export const NAV_DEFAULT: '0' | '1' = '1';
