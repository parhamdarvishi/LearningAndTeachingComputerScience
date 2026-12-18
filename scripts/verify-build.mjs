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

const read = (rel) => fs.readFileSync(path.join(dist, rel), 'utf8');

// 1. RTL + Persian language page
const fa = read(path.join('fa', 'linux', '01-hostname-and-static-vs-dynamic-ip.html'));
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

// 3. Language switcher targets
const sw = [...fa.matchAll(/lp-lang-switch__item[^"]*"[^>]*href="([^"]+)"/g)].map((m) => m[1]);
// The fa copy of an English note is a fallback page (English content shown):
// the switcher highlights EN and the FA link goes to the language home
// because no real Persian translation exists yet.
ok(fa.includes('aria-current="true"') && /aria-current="true"[^>]*>EN</.test(fa), 'fa fallback page highlights EN (content language)');
ok(sw.includes(based('/fa/')), `fa fallback page: FA link → language home (${sw.join(', ')})`);

// 4. Persian native page whose English side is a fallback: switching to EN goes home
const faNative = read(path.join('fa', 'linux', 'file-system.html'));
ok(faNative.includes('lp-lang-switch__item'), 'fa native page has switcher');
ok(faNative.includes(based('/fa/linux/file-system.html')), 'fa native page canonical path');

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

// 8. Fallback note (source is English, fa translation is a fallback copy)
const enFallback = read(path.join('en', 'linux', '01-hostname-and-static-vs-dynamic-ip.html'));
const faFallback = read(path.join('fa', 'linux', '01-hostname-and-static-vs-dynamic-ip.html'));
const switcherLinks = (html) =>
  [...html.matchAll(/lp-lang-switch__item[^"]*"[^>]*href="([^"]+)"/g)].map((m) => m[1]);
ok(!enFallback.includes('lp-translation-note'), 'en native page: no translation notice');
ok(faFallback.includes('lp-translation-note'), 'fa fallback page: translation notice shown');
ok(switcherLinks(enFallback).some((u) => u === based('/en/linux/01-hostname-and-static-vs-dynamic-ip.html')), 'en page switcher returns to itself for EN');
ok(switcherLinks(faFallback).some((u) => u === based('/fa/linux/01-hostname-and-static-vs-dynamic-ip.html')), 'fa page switcher links to FA page');

// 9. Persian-native note: English side is a fallback → switcher highlights FA,
//    and the EN link goes to the language home (no real English translation).
const enOfFaNative = read(path.join('en', 'linux', 'file-system.html'));
ok(enOfFaNative.includes('lp-translation-note'), 'en fallback page (fa-native note): notice shown');
ok(
  switcherLinks(enOfFaNative).includes(based('/en/')),
  `en fallback page switcher → en home (${switcherLinks(enOfFaNative).join(', ')})`
);
ok(
  switcherLinks(enOfFaNative).includes(based('/en/linux/file-system.html')),
  'en fallback page: FA content link points to the same page'
);
// The switcher highlights the language the content is actually written in.
const activeItem = (html) => {
  const m = html.match(/<a[^>]*aria-current="true"[^>]*>([A-Z]+)</);
  return m ? m[1] : null;
};
ok(activeItem(enOfFaNative) === 'FA', `en fallback page highlights FA (content language)`);
ok(activeItem(enFallback) === 'EN', 'en native page highlights EN');

// 10. Real translation (the sample Persian translation of "watch and wc")
const faTranslated = read(path.join('fa', 'linux', '03-watch-and-wc.html'));
ok(faTranslated.includes('دستورهای watch و wc'), 'fa translated page: translated title');
ok(!faTranslated.includes('lp-translation-note'), 'fa translated page: no notice');
const enOfTranslated = read(path.join('en', 'linux', '03-watch-and-wc.html'));
ok(
  switcherLinks(enOfTranslated).includes(based('/fa/linux/03-watch-and-wc.html')),
  `en page switcher → translated fa page (${switcherLinks(enOfTranslated).join(', ')})`
);
ok(switcherLinks(faTranslated).includes(based('/en/linux/03-watch-and-wc.html')), 'fa translated page → en page');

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
