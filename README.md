# Learning & Teaching — Bilingual Educational Documentation

An AI-powered, bilingual (English / Persian) documentation website built with
**VitePress**, **TypeScript**, **Vue** and **Markdown**, generated from this
Obsidian vault of Computer Science notes.

- **English:** `/en/…` (LTR)
- **Persian:** `/fa/…` (RTL, `dir="rtl"`, `lang="fa-IR"`)
- One page per note, per language, with a language switcher that keeps the
  reader on the same document whenever a real translation exists.

The original Markdown notes at the repository root are the **single source of
truth** and are never modified or deleted by the tooling.

---

## Quick start

```bash
npm install                 # once
npm run docs:dev            # sync the vault + start VitePress dev server
npm run docs:build          # sync + production build → docs/.vitepress/dist
npm run docs:preview        # preview the production build
npm run docs:verify         # sanity-check the built output
npm test                    # unit tests for the translation engine
```

`docs:dev` / `docs:build` first run `scripts/sync-docs.mjs`, which regenerates
`docs/en/` and `docs/fa/` from the vault (see *Architecture*).

---

## Repository layout

```
/                          Obsidian vault — topic folders (CSharp/, Linux/, …)
docs/                      VitePress source directory
  .vitepress/
    config.mts             bilingual config: locales, RTL, nav, sidebar, SEO head
    theme/                 custom Vue theme (LanguageSwitcher, Breadcrumbs, …)
    generated/             data written by sync-docs.mjs (git-ignored)
  en/                      GENERATED English tree (git-ignored)
  fa/                      GENERATED Persian tree (git-ignored)
  public/logo.svg          static assets
scripts/
  sync-docs.mjs            vault → docs/en + docs/fa generator
  translate.mjs            AI translation CLI (list/plan/run/review/approve/…)
  verify-build.mjs         post-build HTML checks
  lib/
    i18n-config.mjs        languages, site metadata, constants
    content.mjs            vault collection, translationKey, manifest, hashing
    translate-segmenter.mjs Markdown ↔ translatable units (code-safe)
    translator.mjs         prompt + batch + validate + save
    review.mjs             review workflow + outdated detection
    llm-client.mjs         OpenAI-compatible client (env-configured)
translations/              COMMITTED reviewed translations (legacy overlay)
  manifest.json            per-document hashes + review status
  content/<lang>/…         translated Markdown overrides
.env.example               provider configuration template
```

---

## Architecture

### 1. Content model

Every note under a topic folder gets a **stable `translationKey`** derived
from its path, e.g. `csharp/csharp-pro`, `linux/file-system`. The key is the
same in both languages and is stored in the generated frontmatter:

```yaml
---
title: مقدمه پایتون
lang: fa
translationKey: python-introduction
translationStatus: ok        # or "fallback" when not translated yet
---
```

A translation lives **next to its note** as a sibling file whose name carries
the language code:

```
C4 Model/00 - Index.md        ← the source note (English)
C4 Model/00 - Index-fa.md     ← its Persian translation
```

The `-<lang>` suffix must be a code from `LANGS` in
`scripts/lib/i18n-config.mjs`. The sibling is a full note (same callouts,
tables, code blocks, diagrams); the pipeline pairs the two files, and the
generated Persian page gets the URL derived from the **sibling's own name**
(`/fa/c4-model/00-index-fa.html`), while the English source keeps
`/en/c4-model/index.html`. The language switcher links the two pages together.

### 2. Two independent language trees

`scripts/sync-docs.mjs` walks the vault and writes **both** trees:

| Language | Generated pages | `lang` / `dir` |
| -------- | --------------- | -------------- |
| English  | `docs/en/<topic>/<note>.md` | `en-US` / `ltr` |
| Persian  | `docs/fa/<topic>/<note>-fa.md` | `fa-IR` / `rtl` |

For each note × language, the effective content is chosen by `resolveContent`:

1. **The note is written in that language** → the note itself (native).
2. **A sibling translation `<name>-<lang>.md` exists** → that file (its own
   file name gives the page URL).
3. **Otherwise a legacy overlay** exists in
   `translations/content/<lang>/<translationKey>.md` → that translation.
4. **Otherwise** → the original text is used as a **fallback** page, flagged
   `translationStatus: fallback` (so the language switcher and a notice on the
   page tell the reader the translation is missing).

The site is fully static: **no database**, Markdown stays the content format,
and Persian/English content stay independent files.

### 3. Navigation is generated, never hardcoded

`sync-docs.mjs` writes `docs/.vitepress/generated/topics.json` (keyed by
language) and `translations.json` (translationKey → per-language URL).
`config.mts` derives the sidebar, nav and local-search config from that data,
and the Vue components (`TopicTabs`, `ChapterTabs`, `Breadcrumbs`,
`LanguageSwitcher`, `TranslationNote`) read the same generated files. Adding
a note or a topic folder requires no config change.

### 4. Language switching

`LanguageSwitcher.vue` (in the nav bar) uses `translations.json`:

- switching keeps the current document if the target translation **exists and
  is real** (not a fallback);
- if the translation is missing/fallback, it redirects to the target
  language's **home page** (or the topic section if it exists);
- fallback pages highlight the language the content is *actually* written in;
- the chosen language is remembered in `localStorage` and the root `/` page
  redirects accordingly;
- `<html lang dir>` and per-page `hreflang` alternates are emitted by
  VitePress locales + `transformHead`.

### 5. SEO

`config.mts → transformHead` adds, per page:

```
<link rel="canonical">
<link rel="alternate" hreflang="en|fa|x-default">
<meta property="og:url|og:locale|og:locale:alternate">
```

plus `sitemap.xml` (both languages, with alternates) and per-locale `description`.

### 6. Design features

Responsive layout, modern home page (`TopicTabs`), sidebar, table of contents,
local full-text search, dark/light theme, syntax highlighting, breadcrumbs,
previous/next lesson (from the generated sidebar order), reading-progress bar,
mobile navigation, Persian typography (Vazirmatn) and RTL layout.

---

## AI translation workflow

The translation system is modular and lives outside the site bundle. API keys
are read **only** by the Node CLI — never in client code.

```
scripts/translate.mjs
  list    → table of jobs and their state
  plan    → what `run` would translate (no network)
  run     → translate with the configured LLM → translations/content/<lang>/…
  review  → list translations needing human review
  show    → print one translation + diagnostics
  approve → mark reviewed translation as approved
  reject  → mark rejected
  status  → counts + hash-based outdated detection   (--write to persist)
  clean   → drop manifest entries for removed notes
```

Typical flow:

```bash
cp .env.example .env            # set LLM_API_KEY / LLM_MODEL / LLM_BASE_URL
npm run translate:plan -- --lang fa --only linux
npm run translate:run  -- --lang fa --only linux/file-system
npm run translate:review -- --lang fa
# open the file, fix what you want, then:
npm run translate:approve -- linux/file-system --lang fa
```

### What the translator does (and never touches)

- **Segments** Markdown into numbered text units. Fenced code, inline code,
  LaTeX (`$…$`), HTML tags, URLs, file paths, CLI flags, file names and
  Obsidian callout markers (`[!tip]`, `[!abstract]`) are replaced by
  placeholders and **never sent to the model**.
- Translates **prose only**: headings, paragraphs, list items, table cells,
  blockquote/callout text, link text, and whitelisted frontmatter keys
  (`title`, `description`, …). All other frontmatter is untouched.
- Writes a prompt that requires **natural educational English** (or Persian),
  keeps **technical terminology in English**, keeps placeholders intact and
  returns `uN: …` lines.
- **Validates** each unit (placeholders preserved, one line) and the whole
  document (same number of code fences, tables, headings, links, images).
- **Never overwrites** an existing translation unless you pass `--force`, and
  only after you've reviewed it (`approved` blocks automatic regeneration).

### Synchronisation

`translations/manifest.json` stores `sourceHash` (SHA-256 of the source body)
per translation. When the source note changes:

- `translate.mjs status` reports the translation as **outdated**;
- `translate.mjs status --write` marks it in the manifest;
- the site marks the page `translationOutdated: true` (a notice is shown);
- approved translations are **never regenerated automatically** — run
  `translate.mjs run --lang fa --force --only <translationKey>` to regenerate
  manually, then re-review.

---

## Deploying

The site is a static build in `docs/.vitepress/dist`.

### GitHub Pages

`.github/workflows/deploy.yml` (included) builds and publishes on push to
`main`:

```
npm ci
npm run docs:build
```

**Prerequisite — enable Pages once before the first deploy.** Open
`https://github.com/<owner>/<repo>/settings/pages` and set
**Build and deployment → Source → GitHub Actions**, then save. The workflow
cannot do this for you: creating a Pages site via the API requires repo admin
rights, which the default `GITHUB_TOKEN` does not have. If Pages is not
enabled, the run fails at the `Setup Pages` step (`actions/configure-pages`)
with *"Get Pages site failed … Not Found"* (HTTP 404) — enable it and re-run
the workflow.

The canonical host is
set in `scripts/lib/i18n-config.mjs` (`SITE.hostname`) and `SITE_HOST` in
`docs/.vitepress/config.mts`; update both if you publish elsewhere.

### Vercel

`vercel.json` (included) sets:

```json
{ "buildCommand": "npm run docs:build", "outputDirectory": "docs/.vitepress/dist" }
```

Import the repository in Vercel — the defaults above are read from the file.
No environment variables are required for the site itself (LLM keys are only
needed for CLI translation runs).

### Netlify

`netlify.toml` (included):

```toml
[build]
  command = "npm run docs:build"
  publish = "docs/.vitepress/dist"
```

Connect the repository in Netlify (configuration is read from the file).

---

## Adding content

See **`CONTENT.md`** for step-by-step instructions: adding a note, adding a
topic, adding a language, and configuring the translation provider.



