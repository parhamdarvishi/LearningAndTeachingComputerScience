#!/usr/bin/env node
/**
 * verify-build.mjs — sanity-check the built VitePress output.
 *   node scripts/verify-build.mjs
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BASE_PATH } from './lib/i18n-config.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'docs', '.vitepress', 'dist');

// Site URLs carry the public base path (project GitHub Pages site), e.g.
// /LearningAndTeachingComputerScience/en/linux/…  — build assertions from it.
const based = (p) => BASE_PATH + p.replace(/^\//, '');

let failures = 0;
const ok = (cond, msg) => {
  console.log(`${cond ? '✓' : '✗'} ${msg}`);
  if (!cond) failures++;
};

/**
 * Read a built file. A missing page is a check failure (not an uncaught
 * exception) so the remaining checks still run and the missing path is named.
 */
const read = (rel) => {
  const abs = path.join(dist, rel);
  if (!fs.existsSync(abs)) {
    ok(false, `missing built file: ${rel}`);
    return '';
  }
  return fs.readFileSync(abs, 'utf8');
};

/**
 * A translated note's page URL comes from the sibling file that carries the
 * translation (`<name>-<lang>.md` → `<name>-<lang>.html`), so the fa page of
 * an English note lives at `…-fa.html`, while a page whose content is already
 * written in the note itself keeps its own filename (`file-system.html`).
 */
const switcherLinks = (html) =>
  [...html.matchAll(/lp-lang-switch__item[^\"]*\"[^>]*href=\"([^\"]+)\"/g)].map((m) => m[1]);
const activeItem = (html) => {
  const m = html.match(/<a[^>]*aria-current="true"[^>]*>([A-Z]+)</);
  return m ? m[1] : null;
};
/** URL the language switcher points at for `lang` (e.g. 'EN', 'FA') on a page. */
const switchTarget = (html, lang) => {
  const m = html.match(new RegExp(`<a[^>]*lp-lang-switch__item[^>]*hreflang="${lang}"[^>]*>`));
  return m ? m[0].match(/href=\"([^\"]+)\"/)[1] : null;
};

// 1. RTL + Persian language page (a real fa translation: `…-fa.html`)
const FA_HOSTNAME = path.join('fa', 'linux', '01-hostname-and-static-vs-dynamic-ip-fa.html');
const fa = read(FA_HOSTNAME);
ok(/<html[^>]*dir="rtl"/.test(fa), 'fa page: <html dir="rtl">');
ok(/<html[^>]*lang="fa-IR"/.test(fa), 'fa page: <html lang="fa-IR">');
ok(fa.includes('hreflang="en"'), 'fa page: hreflang en');
ok(fa.includes('hreflang="fa"'), 'fa page: hreflang fa');
ok(fa.includes('rel="canonical"'), 'fa page: canonical');
ok(fa.includes('lp-lang-switch'), 'fa page: language switcher rendered');
ok(fa.includes('lp-reading-progress'), 'fa page: reading progress rendered');

// 2. LTR English page
const en = read(path.join('en', 'linux', '01-hostname-and-static-vs-dynamic-ip.html'));
ok(/<html[^>]*dir="ltr"/.test(en), 'en page: <html dir="ltr">');
ok(/<html[^>]*lang="en-US"/.test(en), 'en page: <html lang="en-US">');
ok(en.includes('hreflang="fa"'), 'en page: hreflang fa');

// 3. The fa translation of an English note is a REAL translation (not a
//    fallback): the switcher highlights FA, links to the `…-fa.html` page and
//    the EN link goes back to the English source page.
const faSwitcher = switcherLinks(fa);
ok(activeItem(fa) === 'FA', 'fa translated page highlights FA (content language)');
ok(
  faSwitcher.includes(based('/fa/linux/01-hostname-and-static-vs-dynamic-ip-fa.html')),
  `fa translated page: switcher links to the fa page (${faSwitcher.join(', ')})`
);
ok(
  faSwitcher.includes(based('/en/linux/01-hostname-and-static-vs-dynamic-ip.html')),
  `fa translated page: switcher links to the en source page (${faSwitcher.join(', ')})`
);
ok(!fa.includes('lp-translation-note'), 'fa translated page: no translation notice');

// 4. A page whose content is written in Persian: the page keeps its own URL
//    and the switcher highlights FA.
const faNative = read(path.join('fa', 'linux', 'file-system.html'));
ok(faNative.includes('lp-lang-switch__item'), 'fa native page has switcher');
ok(faNative.includes(based('/fa/linux/file-system.html')), 'fa native page canonical path');
ok(activeItem(faNative) === 'FA', 'fa native page highlights FA');

// 5. Home pages
const faHome = read(path.join('fa', 'index.html'));
const enHome = read(path.join('en', 'index.html'));
ok(faHome.includes('dir="rtl"'), 'fa home rtl');
ok(enHome.includes('dir="ltr"'), 'en home ltr');
ok(faHome.includes('vp-topic-tabs'), 'fa home has topic tabs');
ok(enHome.includes('vp-topic-tabs'), 'en home has topic tabs');
ok(enHome.includes('topic-tabs') && enHome.includes('hreflang="fa"'), 'en home has hreflang fa');

// 6. Sitemap
const sitemap = read('sitemap.xml');
ok(sitemap.includes('/en/') && sitemap.includes('/fa/'), 'sitemap contains both languages');
ok(sitemap.includes('xhtml:link') || sitemap.includes('hreflang'), 'sitemap has alternates');

// 7. Root redirect
ok(fs.existsSync(path.join(dist, 'index.html')), 'root index.html exists');

// 8. The English page of a translated note: no notice, switcher returns to
//    itself for EN and links to the `…-fa.html` translation for FA.
const enFallback = read(path.join('en', 'linux', '01-hostname-and-static-vs-dynamic-ip.html'));
ok(!enFallback.includes('lp-translation-note'), 'en native page: no translation notice');
ok(activeItem(enFallback) === 'EN', 'en native page highlights EN');
ok(
  switcherLinks(enFallback).includes(based('/en/linux/01-hostname-and-static-vs-dynamic-ip.html')),
  'en page switcher returns to itself for EN'
);
ok(
  switcherLinks(enFallback).includes(based('/fa/linux/01-hostname-and-static-vs-dynamic-ip-fa.html')),
  `en page switcher links to the fa translation (${switcherLinks(enFallback).join(', ')})`
);

// 9. A Persian note with no English translation: the en page is a fallback
//    copy (the original Persian text is shown), so the switcher highlights FA
//    and the EN link stays on the same page (the fallback English URL).
const enOfFaNative = read(path.join('en', 'linux', 'file-system.html'));
ok(enOfFaNative.includes('lp-translation-note'), 'en fallback page (fa-native note): notice shown');
ok(
  switcherLinks(enOfFaNative).includes(based('/en/linux/file-system.html')),
  'en fallback page: EN link points to the same page'
);
ok(
  switcherLinks(enOfFaNative).includes(based('/en/')),
  `en fallback page: FA link goes to the en home (${switcherLinks(enOfFaNative).join(', ')})`
);
// The switcher highlights the language the content is actually written in.
ok(activeItem(enOfFaNative) === 'FA', `en fallback page highlights FA (content language)`);

// 10. Real translation (the sample Persian translation of "watch and wc")
const faTranslated = read(path.join('fa', 'linux', '03-watch-and-wc-fa.html'));
ok(faTranslated.includes('watch و wc'), 'fa translated page: translated title');
ok(!faTranslated.includes('lp-translation-note'), 'fa translated page: no notice');
const enOfTranslated = read(path.join('en', 'linux', '03-watch-and-wc.html'));
ok(
  switcherLinks(enOfTranslated).includes(based('/fa/linux/03-watch-and-wc-fa.html')),
  `en page switcher → translated fa page (${switcherLinks(enOfTranslated).join(', ')})`
);
ok(
  switcherLinks(faTranslated).includes(based('/en/linux/03-watch-and-wc.html')),
  'fa translated page → en page'
);
ok(
  switchTarget(faTranslated, 'fa') === based('/fa/linux/03-watch-and-wc-fa.html'),
  'fa translated page: FA switcher item points at the `-fa` page'
);

// 11. RTL: the menu (sidebar) is docked to the right edge. VitePress's default
//     theme positions it with physical values (left: 0 / padding-left), so
//     i18n.css must override them whenever <html dir="rtl"> is active.
const cssFile = fs.readdirSync(path.join(dist, 'assets')).find((f) => /^style\..*\.css$/.test(f));
const css = cssFile ? read(path.join('assets', cssFile)) : '';
ok(!!cssFile, `style bundle found (${cssFile})`);
ok(/html\[dir=rtl\] \.VPSidebar\{[^}]*right:0/.test(css), 'rtl: sidebar docked to the right edge');
ok(/html\[dir=rtl\] \.VPSidebar\{[^}]*left:auto/.test(css), 'rtl: sidebar no longer pinned to the left');
ok(/html\[dir=rtl\] \.VPContent\.has-sidebar\{[^}]*padding-right:var\(--vp-sidebar-width\)/.test(css), 'rtl: content leaves room on the right');
ok(/html\[dir=rtl\] \.VPNavBar\.has-sidebar \.title\{[^}]*right:0/.test(css), 'rtl: nav bar title sits over the right sidebar');

// 12. Asset URLs must be prefixed with the public base path — a missing `base`
//     in config.mts 404s every stylesheet/script on a project Pages site.
const rootAssetUrls = [...en.matchAll(/(?:href|src)="(\/(?!\/)[^"]*)"/g)]
  .map((m) => m[1])
  .filter((u) => !u.startsWith(BASE_PATH));
ok(rootAssetUrls.length === 0, `all root-absolute URLs carry the base path (${BASE_PATH})`);
for (const u of rootAssetUrls.slice(0, 5)) console.log(`   leaked: ${u}`);

console.log(failures ? `\n${failures} check(s) failed` : '\nall checks passed');
process.exit(failures ? 1 : 0);
