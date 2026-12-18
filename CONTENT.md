# Content Guide — Adding Lessons, Topics and Languages

Everything is generated from the Markdown notes at the repository root. You
describe content with folders and frontmatter; navigation, URLs, sidebars,
search and the language switcher are derived automatically.

---

## Adding a new lesson

1. Put the `.md` file in the topic folder (create the folder for a new topic):

   ```
   Linux/27 - Networking Basics.md
   ```

   File names are slugified into URLs: `27 - Networking Basics.md` →
   `/en/linux/27-networking-basics.html` (and the `/fa/...` equivalent).
   `00 - Index.md` is treated as the topic index page (`…/index.html`).

2. Add frontmatter (all optional except `title`):

   ```yaml
   ---
   title: Networking Basics
   chapter: 27
   section: Networking
   tags:
     - linux
     - networking
   created: 2026-12-15
   ---
   ```

   - `chapter` orders the note in the sidebar/tabs; `section` is kept as
     metadata; `tags` are inherited from the existing notes' convention.
   - Frontmatter `title` is the display title; without it the first `#`
     heading (or the file name) is used.

3. Run `npm run docs:sync` (or `npm run docs:dev`). The note appears in both
   language trees. If a topic has an index (`00 - Index.md`), add the note to
   its table there to control the ordering inside the topic's sections.

4. Write the note in **English or Persian** — the language it is written in
   is detected automatically (`persianRatio` over the body; ≥ 5% Persian
   letters = Persian source). The other language shows it as a *fallback*
   page until a translation exists.

5. Add a translation by putting a **sibling file next to the note** whose name
   ends with the language code:

   ```
   C4 Model/00 - Index.md          ← English (the source note)
   C4 Model/00 - Index-fa.md       ← Persian translation of the same note
   ```

   The sibling is *the* translation: it is shown in the `/fa/` tree at the URL
   derived from its own file name (`…/00-index-fa.html`), the English source
   stays at its own URL (`…/index.html`), and the language switcher links the
   two pages together. `-<lang>` must be a language code from
   `scripts/lib/i18n-config.mjs` (`LANGS`); the file is otherwise an ordinary
   note (same callouts/tables/code/diagrams). The translator writes there by
   default, so `npm run translate:run -- --lang fa --only <topic>` creates the
   same sibling file. (A legacy overlay in `translations/content/<lang>/…` is
   still read, but the sibling file is preferred and is where new translations
   belong.)

> Use Obsidian wikilinks (`[[Note]]`, `[[Note|alias]]`), callouts
> (`> [!tip] Title`), tables, LaTeX (`$…$`), images (`![](path.png)`).
> `sync-docs.mjs` resolves wikilinks inside the same language tree and
> copies image/video assets from the topic folders automatically.

---

## Adding a new topic

Create a top-level folder containing Markdown notes, e.g. `Kubernetes/`.
Nothing else is required:

- the folder name becomes the URL slug (`kubernetes`),
- the home page, `/topics`, sidebar and tabs include it automatically,
- optionally add `Kubernetes/00 - Index.md` for a topic landing page with an
  abstract callout (`> [!abstract] …`), `##` sections and a table of notes
  (see `Linux/00 - Index.md` for the pattern).

Then run `npm run docs:sync`.

---

## Adding a new language

The site currently ships `en` (LTR) and `fa` (RTL). Adding a third language is
mostly data, concentrated in three places:

1. **`scripts/lib/i18n-config.mjs` → `LANGS`** — append an entry:

   ```js
   { code: 'ar', htmlLang: 'ar', dir: 'rtl', label: 'العربية', short: 'AR',
     locale: 'ar_SA', ogLocale: 'ar_SA', ogLocaleAlternate: ['en_US'] }
   ```

   `LANG_CODES` and the sidebar/language switcher pick it up automatically.

2. **`docs/.vitepress/config.mts`** — add
   - a `locales.<code>` block (`lang`, `dir`, `description`, `themeConfig: themeFor('<code>')`)
   - strings in `STRINGS.<code>` (nav labels, outline, search, footer, …)
   - the `home/topics` strings in `scripts/sync-docs.mjs` → `HOME_TEXT.<code>`
   - a `LANGS` entry in `LanguageSwitcher.vue` (label/short/dir)
   - optionally RTL/LTR rules in `theme/i18n.css` (the `html[dir='rtl']` rules
     already apply to any RTL language).

3. **Translation direction** is automatic: a non-source language needs a
   translation via a `<name>-<code>.md` sibling file next to the note (or a
   legacy overlay under `translations/content/<code>/…`); run

   ```bash
   node scripts/translate.mjs plan --lang ar
   node scripts/translate.mjs run  --lang ar --only linux
   ```

   The translator receives `fromLabel`/`toLabel` from `LANGS[].label`.

Then `npm run docs:sync && npm run docs:build`.

---

## Configuring the AI translation provider

The CLI talks to any OpenAI-compatible `/chat/completions` endpoint. It reads:

| Variable | Meaning | Default |
| -------- | ------- | ------- |
| `LLM_API_KEY` | secret key (never sent to the browser) | — |
| `LLM_BASE_URL` | API base URL | `https://api.openai.com/v1` |
| `LLM_MODEL` | model name | `gpt-4o-mini` |
| `LLM_TEMPERATURE` | sampling temperature | `0.2` |
| `LLM_TIMEOUT_MS` | per-request timeout | `120000` |
| `LLM_MAX_RETRIES` | retries on 429/5xx/network errors | `2` |

Configure by copying the template and editing the values:

```bash
cp .env.example .env
```

`.env` is git-ignored. The scripts also honour variables exported in the shell
(`$env:LLM_API_KEY="..."` on Windows PowerShell, `export LLM_API_KEY=...` on
bash).

### Provider examples

```bash
# OpenAI
LLM_BASE_URL=https://api.openai.com/v1
LLM_MODEL=gpt-4o-mini

# OpenRouter
LLM_BASE_URL=https://openrouter.ai/api/v1
LLM_MODEL=openai/gpt-4o-mini

# Groq
LLM_BASE_URL=https://api.groq.com/openai/v1
LLM_MODEL=llama-3.3-70b-versatile

# Ollama (local, no key needed)
LLM_BASE_URL=http://localhost:11434/v1
LLM_MODEL=llama3.1
```

### Tips

- Start with `--dry-run --limit 1` to verify connectivity and the response
  format before translating everything.
- Use `--only <topic|key|glob>` to translate a subset
  (`linux`, `linux/*`, `linux/file-system`, `*protocol*`).
- Output goes to the sibling file `…/<name>-<lang>.md` next to the source note
  (a legacy `translations/content/<lang>/…` file is still accepted) with
  `translationStatus: needs-review`; nothing else is modified.
- Re-run `npm run translate:review` and `approve` after you check the text.

