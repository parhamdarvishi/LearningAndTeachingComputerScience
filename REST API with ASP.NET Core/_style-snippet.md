---
title: Style Snippet
tags:
  - rest-api
  - meta
---

> [!abstract] Optional styling for this folder
> Everything in these notes works **without** any CSS — Obsidian's default theme plus callouts already renders it nicely. This page documents an **optional** snippet if you want extra colour and card styling.
>
> This note is documentation only. It is not part of the chapter sequence.

# Style Snippet

## 1. Add the snippet

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open the snippets folder (`.obsidian/snippets`).
3. Create a file named **`rest-api-notes.css`**.
4. Paste the CSS below, then enable the snippet in the list.

## 2. The CSS

```css
/* ─────────────────────────────────────────────────────────────
   REST API with ASP.NET Core — note styling
   Optional. Safe to delete; notes render fine without it.
   ───────────────────────────────────────────────────────────── */

/* Slightly tighter, more readable tables */
.markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--interactive-accent);
  font-weight: 600;
}

.markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}

/* Chapter number in the H1 — accent colour, subtle */
.markdown-rendered h1 {
  border-bottom: 2px solid var(--interactive-accent);
  padding-bottom: 0.25em;
}

/* Inline code — a calm accent instead of a loud red */
.markdown-rendered code:not(pre code) {
  background: var(--background-secondary);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

/* Code blocks — left accent bar */
.markdown-rendered pre {
  border-left: 3px solid var(--interactive-accent);
  border-radius: 6px;
}

/* Prev / Next navigation line at the bottom of each note */
.markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

/* Blockquotes used for definitions */
.markdown-rendered blockquote {
  border-left: 3px solid var(--color-purple);
  background: var(--background-secondary-alt);
  border-radius: 0 6px 6px 0;
}

/* Callout: a little more breathing room */
.callout {
  border-radius: 8px;
  margin-block: 1em;
}

/* Tag pills — softer */
a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

/* Print / export friendliness */
@media print {
  .markdown-rendered pre,
  .markdown-rendered table { page-break-inside: avoid; }
}
```

## 3. Callout types used in this folder

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!info]` | Definition, or a "how it works" aside |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!example]` | A code or request/response sample |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A security or data-loss risk |
| `> [!quote]` | Verbatim source definition |

## 4. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Http Basics          # note title
chapter: 9                  # numeric position in the book
section: HTTP               # grouping used by the index
tags: [rest-api, aspnet-core, http]
created: 2026-11-14
---
```

> [!tip] Query examples
> ```dataview
> TABLE chapter, section
> FROM "REST API with ASP.NET Core"
> WHERE chapter
> SORT chapter ASC
> ```

---

**Back to:** [[00 - Index]]

#rest-api/meta
