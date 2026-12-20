---
title: Style Snippet
lang: fa
dir: rtl
tags:
  - machine-learning
  - ml
  - meta
created: 2026-12-20
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت اینجا از همین حالا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** به‌خوبی رندر می‌شود. این صفحه، snippet **اختیاری** را مستند می‌کند که یک palette رنگی Machine Learning، calloutهای رنگی، headingهای کارت‌مانند و palette آرام‌تر برای code اضافه می‌کند.
>
> این یادداشت **فقط documentation است** — بخشی از ترتیب فصل‌ها **نیست**.

# Style Snippet

## ۱. افزودن snippet

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. یک فایل به نام **`machine-learning-notes.css`** بسازید.
4. CSS پایین را paste کنید و snippet را در فهرست فعال کنید.

> [!warning] برای یادداشت‌های انگلیسی `persian-rtl.css` را خاموش نگه دارید
> یادداشت‌های انگلیسی **به انگلیسی** نوشته شده‌اند. snippet به نام `persian-rtl.css` در این vault، `direction: rtl` را اجبار می‌کند، که code blockها و جدول‌ها را آینه‌ای (mirrored) می‌کند. برای انگلیسی آن را خاموش بگذارید، یا مثل بخش ۲ محدود (scoped) کنید. یادداشت‌های `-fa` از همین حالا `dir: rtl` را در frontmatter خود دارند.

## ۲. CSS

```css
/* ─────────────────────────────────────────────────────────────
   Machine Learning — note styling
   Optional. Safe to delete; notes render fine without it.
   ───────────────────────────────────────────────────────────── */

/* ── Brand colours ──────────────────────────────────────────── */
:root {
  --ml-violet: #6c4ab6;         /* foundations */
  --ml-violet-soft: rgba(108, 74, 182, 0.12);
  --ml-blue: #1f6feb;           /* data / use-cases */
  --ml-teal: #0f8b8d;           /* performance */
  --ml-amber: #d29922;          /* pitfalls */
  --ml-red: #c0392b;            /* danger */
  --ml-green: #2d9d78;          /* success */
}

/* ── Headings: a coloured spine ─────────────────────────────── */
.markdown-rendered h1 {
  border-bottom: 2px solid var(--interactive-accent);
  padding-bottom: 0.25em;
}

.markdown-rendered h2 {
  padding-left: 0.5em;
  border-left: 3px solid var(--ml-violet);
}

.markdown-rendered h3 {
  padding-left: 0.4em;
  border-left: 2px solid var(--ml-teal);
  color: var(--text-accent);
}

/* ── Tables: results-table look ─────────────────────────────── */
.markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--interactive-accent);
  font-weight: 600;
  letter-spacing: 0.02em;
}

.markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}

/* ── Inline code ────────────────────────────────────────────── */
.markdown-rendered code:not(pre code) {
  background: var(--ml-violet-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

/* ── Code blocks: left accent bar + room to breathe ─────────── */
.markdown-rendered pre {
  border-left: 3px solid var(--interactive-accent);
  border-radius: 6px;
  padding: 0.85em 1em;
}

/* "text" (diagram) blocks get the teal bar */
.markdown-rendered pre[class*="language-text"],
.markdown-rendered pre[class*="language-python"] {
  border-left-color: var(--ml-teal);
  background: var(--background-secondary-alt);
}

/* ── Callouts: colour-coding by type ────────────────────────── */
.callout {
  border-radius: 8px;
  margin-block: 1em;
}

.callout[data-callout="abstract"],
.callout[data-callout="info"] {
  --callout-color: 108, 74, 182;      /* violet */
}

.callout[data-callout="example"] {
  --callout-color: 15, 139, 141;      /* teal — worked examples */
}

.callout[data-callout="tip"] {
  --callout-color: 45, 157, 120;      /* green */
}

.callout[data-callout="warning"] {
  --callout-color: 210, 153, 34;      /* amber */
}

.callout[data-callout="danger"] {
  --callout-color: 192, 57, 43;       /* red — when not to use ML */
}

.callout[data-callout="quote"] {
  --callout-color: 31, 111, 235;      /* blue — verbatim source */
}

/* ── Navigation line + tag pills ────────────────────────────── */
.markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

/* ── Print / export friendliness ───────────────────────────── */
@media print {
  .markdown-rendered pre,
  .markdown-rendered table { page-break-inside: avoid; }
}
```

> [!tip] می‌خواهید فقط روی این پوشه اعمال شود؟
> snippet بالا کل vault را پوشش می‌دهد. برای محدودکردن آن به `Machine Learning`، هر selector را با مسیر workspace پیشوند کنید، مثلاً `.workspace-leaf-content[data-path^="Machine Learning"] .markdown-rendered h2 { … }`.

## ۳. رنگ‌های استفاده‌شده در این پوشه

| رنگ | بخش | استفاده برای |
| ------ | ------- | -------- |
| 🟪 Violet | مبانی | نظریهٔ اصلی — ML system چیست |
| 🟦 Blue | کاربردها | چه زمانی از ML استفاده کنیم، متن اصلی |
| 🟩 Teal | کارایی | latency، throughput، مثال‌های حل‌شده |
| 🟨 Amber | تله‌ها | هشدارها، چیزهایی که راحت اشتباه می‌شوند |
| 🟥 Red | خطر | چه زمانی *از* ML استفاده نکنیم، data poisoning |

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
| `> [!danger]` | چه زمانی از ML استفاده نکنیم، یا یک خطر واقعی |

## ۵. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Computational Priorities   # note title
chapter: 3                         # numeric position in the material
section: Foundations               # grouping used by the index
tags: [machine-learning, ml, foundations]
created: 2026-12-20
---
```

> [!tip] نمونهٔ query
> ```dataview
> TABLE chapter, section
> FROM "Machine Learning"
> WHERE chapter
> SORT chapter ASC
> ```

---

**بازگشت به:** [[00 - Index]]

#machine-learning/meta