---
title: Style Snippet
lang: fa
dir: rtl
tags:
  - ai-agents
  - meta
created: 2026-12-20
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت اینجا از همین حالا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** به‌خوبی رندر می‌شود. این صفحه، snippet **اختیاری** را مستند می‌کند که یک palette رنگی AI Agents، calloutهای رنگی، headingهای کارت‌مانند و palette آرام‌تر برای code اضافه می‌کند.
>
> این یادداشت **فقط documentation است** — بخشی از ترتیب فصل‌ها **نیست**.

# Style Snippet

## ۱. افزودن snippet

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. یک فایل به نام **`ai-agents-notes.css`** بسازید.
4. CSS پایین را paste کنید و snippet را در فهرست فعال کنید.

> [!warning] برای یادداشت‌های انگلیسی `persian-rtl.css` را خاموش نگه دارید
> یادداشت‌های انگلیسی **به انگلیسی** نوشته شده‌اند. snippet به نام `persian-rtl.css` در این vault، `direction: rtl` را اجبار می‌کند، که code blockها و جدول‌ها را آینه‌ای (mirrored) می‌کند. برای انگلیسی آن را خاموش بگذارید، یا مثل بخش ۲ محدود (scoped) کنید. یادداشت‌های `-fa` از همین حالا `dir: rtl` را در frontmatter خود دارند.

## ۲. CSS

```css
/* ─────────────────────────────────────────────────────────────
   AI Agents — note styling
   Scoped to the "AI Agents" folder only.
   Optional. Safe to delete; notes render fine without it.
   ───────────────────────────────────────────────────────────── */

/* ── Brand colours ──────────────────────────────────────────── */
:root {
  --agents-violet: #6c4ab6;     /* foundations */
  --agents-violet-soft: rgba(108, 74, 182, 0.12);
  --agents-blue: #1f6feb;       /* architecture */
  --agents-teal: #0f8b8d;       /* frameworks */
  --agents-amber: #d29922;      /* warnings */
  --agents-red: #c0392b;        /* dangers */
  --agents-green: #2d9d78;      /* success */
  --agents-slate: #4c566a;      /* appendix / meta */
}

/* ── Scope: only notes inside the AI Agents folder ─────────── */
.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--agents-violet);
  padding-bottom: 0.25em;
  letter-spacing: -0.01em;
}

.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--agents-blue);
}

.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered h3 {
  padding-left: 0.55em;
  border-left: 3px solid var(--agents-teal);
  opacity: 0.95;
}

.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered h4 {
  padding-left: 0.5em;
  border-left: 3px solid var(--agents-slate);
  opacity: 0.92;
}

/* ── Tables ───────────────────────────────────────────────── */
.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--agents-violet);
  font-weight: 600;
  letter-spacing: 0.02em;
}

.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}

/* ── Inline code & code blocks ────────────────────────────── */
.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered code:not(pre code) {
  background: var(--agents-violet-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered pre {
  border-left: 3px solid var(--agents-violet);
  border-radius: 6px;
  padding: 0.85em 1em;
}

/* Python, C#, YAML and ASCII-diagram blocks — teal bar */
.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered pre[class*="language-python"],
.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered pre[class*="language-csharp"],
.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered pre[class*="language-yaml"],
.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered pre[class*="language-text"] {
  border-left-color: var(--agents-teal);
  background: var(--background-secondary-alt);
}

/* ── Callouts: colour-coding by type ──────────────────────── */
.workspace-leaf-content[data-path^="AI Agents"] .callout {
  border-radius: 8px;
  margin-block: 1em;
}

.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="abstract"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="summary"] {
  --callout-color: 108, 74, 182;        /* violet */
}

.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="info"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="note"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="important"] {
  --callout-color: 31, 111, 235;        /* blue   */
}

.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="example"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="success"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="check"] {
  --callout-color: 15, 139, 141;        /* teal   */
}

.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="tip"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="todo"] {
  --callout-color: 45, 157, 120;        /* green  */
}

.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="warning"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="question"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="attention"] {
  --callout-color: 210, 153, 34;        /* amber  */
}

.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="danger"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="bug"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="failure"] {
  --callout-color: 192, 57, 43;         /* red    */
}

.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="quote"],
.workspace-leaf-content[data-path^="AI Agents"] .callout[data-callout="cite"] {
  --callout-color: 31, 111, 235;        /* blue   */
}

/* ── Tag pills & the Prev / Index / Next line ─────────────── */
.workspace-leaf-content[data-path^="AI Agents"] a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

/* ── Print / export friendliness ──────────────────────────── */
@media print {
  .workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered pre,
  .workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered table {
    page-break-inside: avoid;
  }
}
```

> [!tip] می‌خواهید فقط روی این پوشه اعمال شود؟
> snippet بالا کل vault را پوشش می‌دهد. برای محدودکردن آن به `AI Agents`، هر selector را با مسیر workspace پیشوند کنید، مثلاً `.workspace-leaf-content[data-path^="AI Agents"] .markdown-rendered h2 { … }`.

## ۳. رنگ‌های استفاده‌شده در این پوشه

| رنگ | بخش | استفاده برای |
| ------ | ------- | -------- |
| 🟪 Violet | مبانی | نظریهٔ اصلی — AI Agent چیست |
| 🟦 Blue | معماری | مدل هفت‌لایه |
| 🟩 Teal | Frameworkها | AutoGen، LangGraph، LlamaIndex، AutoGPT |
| 🟨 Amber | هشدارها | تله‌ها، بده‌بستان‌ها |
| 🟥 Red | خطرها | چه زمانی *از* AI استفاده نکنیم |

## ۴. نوع Calloutهای استفاده‌شده در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | تعریف یا قالب‌بندی عیناً از منبع |
| `> [!important]` | یک خط که باید به یاد سپرد |
| `> [!info]` | تعریف، یا یک توضیح «چطور کار می‌کند» |
| `> [!example]` | یک مثال حل‌شده |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | یک خطر واقعی |

## ۵. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Taxonomy of AI Agents     # note title
chapter: 4                       # numeric position in the material
section: Foundations             # grouping used by the index
tags: [ai-agents, agents, foundations]
created: 2026-12-20
---
```

> [!tip] نمونهٔ query
> ```dataview
> TABLE chapter, section
> FROM "AI Agents"
> WHERE chapter
> SORT chapter ASC
> ```

---

**بازگشت به:** [[00 - Index]]

#ai-agents/meta