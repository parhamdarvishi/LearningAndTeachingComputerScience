---
title: Style Snippet
lang: fa
dir: rtl
chapter: 30
tags:
  - grpc
  - meta
created: 2026-11-14
---

> [!abstract] Appendix — Style Snippet
> استایل‌دهی **اختیاری** برای پوشهٔ `ASP.net Core gRPC`. همه‌چیز اینجا **بدون** CSS هم خوب رندر می‌شود — تم پیش‌فرض Obsidian به‌علاوهٔ calloutها از قبل خوب به نظر می‌رسد. این را فقط اگر رنگ اضافه می‌خواهید استفاده کنید.

# ۳۰ — Style Snippet

## ۱. افزودن snippet

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا پوشهٔ snippets (`.obsidian/snippets`) باز شود.
3. یک فایل به نام **`grpc-notes.css`** بسازید.
4. CSS پایین را paste کنید، سپس آن را در فهرست **فعال** کنید.

> [!info] محدود به پوشه
> این CSS با `[data-path^="ASP.net Core gRPC"]` محدود (scoped) شده، پس **نمی‌تواند** به پوشه‌های دیگر vault (`REST API`، `Database`، `CSharp`، …) نشت کند.

## ۲. CSS

```css
/* ─────────────────────────────────────────────────────────────
   ASP.NET Core gRPC — note styling
   Scoped to the "ASP.net Core gRPC" folder only.
   Optional. Safe to delete; notes render fine without it.
   ───────────────────────────────────────────────────────────── */

/* ── Brand colours (headings, spines, tables) ─────────────── */
:root {
  --grpc-indigo: #3d6bb3;        /* foundations / gRPC blue   */
  --grpc-indigo-soft: rgba(61, 107, 179, 0.12);
  --grpc-teal: #0f8b8d;          /* protobuf / wire format    */
  --grpc-green: #2d9d78;         /* data types / success      */
  --grpc-amber: #d29922;         /* warnings / gotchas        */
  --grpc-orange: #d97706;        /* quotes / source           */
  --grpc-purple: #7c5cbf;        /* streaming                 */
  --grpc-red: #c0392b;           /* danger / breaking change  */
}

/* ── Scope: only notes inside the gRPC folder ─────────────── */
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--grpc-indigo);
  padding-bottom: 0.25em;
  letter-spacing: -0.01em;
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--grpc-teal);
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered h3 {
  padding-left: 0.5em;
  border-left: 3px solid var(--grpc-green);
  opacity: 0.95;
}

/* ── Tables ───────────────────────────────────────────────── */
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--grpc-indigo);
  font-weight: 600;
  letter-spacing: 0.02em;
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}

/* ── Inline code & code blocks ────────────────────────────── */
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered code:not(pre code) {
  background: var(--grpc-indigo-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered pre {
  border-left: 3px solid var(--grpc-teal);
  border-radius: 6px;
  padding: 0.85em 1em;
}

/* C#, Protobuf, HTTP, JSON and ASCII diagrams — green bar */
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered pre[class*="language-csharp"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered pre[class*="language-protobuf"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered pre[class*="language-json"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered pre[class*="language-http"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered pre[class*="language-text"] {
  border-left-color: var(--grpc-green);
  background: var(--background-secondary-alt);
}

/* ── Callouts: colour-coding by type ──────────────────────── */
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout {
  border-radius: 8px;
  margin-block: 1em;
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="abstract"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="summary"] {
  --callout-color: 61, 107, 179;       /* indigo */
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="info"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="note"] {
  --callout-color: 15, 139, 141;       /* teal   */
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="example"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="success"] {
  --callout-color: 45, 157, 120;       /* green  */
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="tip"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="todo"] {
  --callout-color: 124, 92, 191;       /* purple */
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="warning"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="question"] {
  --callout-color: 210, 153, 34;       /* amber  */
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="danger"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="bug"] {
  --callout-color: 192, 57, 43;        /* red    */
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="quote"],
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .callout[data-callout="cite"] {
  --callout-color: 217, 119, 6;        /* orange */
}

/* ── Tag pills & the Prev / Index / Next line ─────────────── */
.workspace-leaf-content[data-path^="ASP.net Core gRPC"] a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

.workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

/* ── Print / export friendliness ──────────────────────────── */
@media print {
  .workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered pre,
  .workspace-leaf-content[data-path^="ASP.net Core gRPC"] .markdown-rendered table {
    page-break-inside: avoid;
  }
}
```

## ۳. نوع Calloutهای استفاده‌شده در این پوشه

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | متن عیناً (یا ترجمه‌شده) از منبع |
| `> [!info]` | یک تعریف، یا یک توضیح «چطور کار می‌کند» |
| `> [!note]` | اشاره‌گر به فصل بعد |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!example]` | یک نمونهٔ `.proto`، C# یا خط فرمان |
| `> [!todo]` | یک چک‌لیست |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | یک ریسک امنیتی یا یک **breaking change** |

## ۴. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Data Type Guid        # note title
chapter: 15                  # numeric position in the material
section: Message Flow and Data Types
tags: [grpc, aspnet-core, guid]
created: 2026-11-14
---
```

> [!tip] نمونهٔ query
> ```dataview
> TABLE chapter, section
> FROM "ASP.net Core gRPC"
> WHERE chapter AND chapter <= 29
> SORT chapter ASC
> ```

---

**بازگشت به:** [[00 - Index]]

#grpc/meta
