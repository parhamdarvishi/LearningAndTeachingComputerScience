---
title: Style Snippet
tags:
  - http-client
  - meta
created: 2026-11-15
---

> [!abstract] Optional styling for this folder
> Every note here renders nicely with **Obsidian's default theme, callouts and tables**. This page documents the **optional** snippet that adds the HTTP Client colour palette, coloured callouts, card-style headings and coloured code bars.
>
> This note is **documentation only** — it is **not** part of the chapter sequence.

# Style Snippet

## 1. Add the snippet

> [!tip] Already done
> The stylesheet is installed at **`.obsidian/snippets/http-client-notes.css`** and scoped with `data-path^="Http Client"`, so it only affects this folder. Enable it in *Settings → Appearance → CSS snippets*.

1. Open **Settings → Appearance → CSS snippets**.
2. Click the folder icon to open `.obsidian/snippets`.
3. Confirm the file **`http-client-notes.css`** is in the list.
4. Toggle it on (a reload may be needed).

> [!warning] Keep `persian-rtl.css` off for this folder
> The vault ships a `persian-rtl.css` snippet that forces `direction: rtl`. These notes are written **in English**, so leave that snippet disabled — otherwise code blocks, ASCII diagrams and tables look mirrored.

## 2. The CSS

The full snippet lives at `.obsidian/snippets/http-client-notes.css` — see the two blocks below. It is split here for readability.

### 2.1 Palette, headings and tables

```css
:root {
  --hc-blue: #2f6feb;            /* HttpClient / foundations     */
  --hc-blue-soft: rgba(47, 111, 235, 0.12);
  --hc-teal: #0f8b8d;            /* factory / registration       */
  --hc-green: #2d9d78;           /* pooling / good practice      */
  --hc-purple: #7c5cbf;          /* correlation                  */
  --hc-amber: #d29922;           /* retry / rules                */
  --hc-orange: #d97706;          /* circuit breaker / resilience */
  --hc-rose: #c0392b;            /* danger / socket exhaustion   */
  --hc-slate: #5c6b7a;           /* appendix / meta              */
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--hc-blue);
  padding-bottom: 0.25em;
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--hc-teal);
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered h3 {
  padding-left: 0.5em;
  border-left: 3px solid var(--hc-purple);
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--hc-blue);
  font-weight: 600;
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}
```

### 2.2 Code, callouts and navigation

```css
.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered code:not(pre code) {
  background: var(--hc-blue-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered pre {
  border-left: 3px solid var(--hc-teal);
  border-radius: 6px;
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered pre[class*="language-csharp"],
.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered pre[class*="language-http"],
.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered pre[class*="language-json"],
.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered pre[class*="language-text"] {
  border-left-color: var(--hc-green);
  background: var(--background-secondary-alt);
}

.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="abstract"] { --callout-color: 47, 111, 235;  }
.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="info"]     { --callout-color: 15, 139, 141;  }
.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="tip"]      { --callout-color: 124, 92, 191;  }
.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="example"],
.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="success"]  { --callout-color: 45, 157, 120;  }
.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="warning"],
.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="important"]{ --callout-color: 210, 153, 34;  }
.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="danger"]   { --callout-color: 192, 57, 43;   }
.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="quote"]    { --callout-color: 92, 107, 122;  }

.workspace-leaf-content[data-path^="Http Client"] a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

@media print {
  .workspace-leaf-content[data-path^="Http Client"] .markdown-rendered pre,
  .workspace-leaf-content[data-path^="Http Client"] .markdown-rendered table { page-break-inside: avoid; }
}
```

## 3. Colours used in this folder

| Colour | Section | Used for |
| ------ | ------- | -------- |
| 🟪 Blue `#2f6feb` | Foundations · index headers | direct client, `HttpClient` basics |
| 🟩 Teal `#0f8b8d` | Factory & registration | named / typed clients, `AddHttpClient` |
| 🟦 Purple `#7c5cbf` | Correlation | `X-Correlation-ID`, tracing |
| 🟨 Amber `#d29922` | Lifetime & rules | retry count, port exhaustion warnings |
| 🟧 Orange `#d97706` | Resiliency | circuit breaker, fallback |
| 🟥 Rose `#c0392b` | Danger | socket exhaustion, double charging, misuse |
| ⬛ Slate `#5c6b7a` | Appendix | style snippet, meta |

## 4. Callout types used in these notes

| Callout | Meaning in these notes |
| ------- | ---------------------- |
| `> [!abstract]` | Chapter header — section and one-line summary |
| `> [!quote]` | Verbatim definition from the source |
| `> [!info]` | Definition, or a "how it works" aside |
| `> [!important]` | A rule you should not break |
| `> [!tip]` | Practical advice or a rule of thumb |
| `> [!example]` | A code sample |
| `> [!warning]` | A pitfall, or something easy to get wrong |
| `> [!danger]` | A production risk (socket exhaustion, double charge, retry storm) |
| `> [!success]` | The recommended option and why |

## 5. Frontmatter schema

Every numbered note uses the same properties, so Dataview / Bases queries work:

```yaml
---
title: Retry Policy            # note title
chapter: 9                     # numeric position in the material
section: Resiliency            # grouping used by the index
tags: [http-client, retry, jitter, polly]
created: 2026-11-15
---
```

> [!tip] Query examples
> ```dataview
> TABLE chapter, section
> FROM "Http Client"
> WHERE chapter
> SORT chapter ASC
> ```

---

**Back to:** [[00 - Index]]

#http-client/meta
