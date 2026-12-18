---
title: Style Snippet
lang: fa
dir: rtl
tags:
  - ado-net
  - sql
  - meta
created: 2026-11-14
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت اینجا از همین حالا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** به‌خوبی رندر می‌شود. این صفحه، snippet **اختیاری** را مستند می‌کند که یک palette رنگی ADO.NET، calloutهای رنگی، headingهای کارت‌مانند و palette آرام‌تر برای code/SQL اضافه می‌کند.
>
> این یادداشت **فقط documentation است** — بخشی از ترتیب فصل‌ها **نیست**.

# Style Snippet

## ۱. افزودن snippet

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. یک فایل به نام **`ado-net-notes.css`** بسازید.
4. CSS پایین را paste کنید و snippet را در فهرست فعال کنید.

> [!warning] در این پوشه `persian-rtl.css` را خاموش نگه دارید
> یادداشت‌های نسخهٔ انگلیسی **به انگلیسی** نوشته شده‌اند. snippet به نام `persian-rtl.css` در این vault، `direction: rtl` را اجبار می‌کند، که code blockها و جدول‌ها را آینه‌ای (mirrored) می‌کند. آن را خاموش بگذارید، یا مثل بخش ۲ محدود (scoped) کنید.

## ۲. CSS

```css
/* ─────────────────────────────────────────────────────────────
   ADO.NET — note styling
   Optional. Safe to delete; notes render fine without it.
   ───────────────────────────────────────────────────────────── */

/* ── Brand colours ──────────────────────────────────────────── */
:root {
  --ado-purple: #68217a;        /* .NET purple — ADO.NET / foundations */
  --ado-purple-soft: rgba(104, 33, 122, 0.12);
  --ado-blue: #1f6feb;          /* database design */
  --ado-teal: #0f8b8d;          /* SQL statements */
  --ado-amber: #d29922;         /* query processing */
  --ado-red: #c0392b;           /* security / danger */
  --ado-green: #2d9d78;         /* success */
}

/* ── Headings: a coloured spine ─────────────────────────────── */
.markdown-rendered h1 {
  border-bottom: 2px solid var(--interactive-accent);
  padding-bottom: 0.25em;
}

.markdown-rendered h2 {
  padding-left: 0.5em;
  border-left: 3px solid var(--ado-purple);
}

.markdown-rendered h3 {
  padding-left: 0.4em;
  border-left: 2px solid var(--ado-teal);
  color: var(--text-accent);
}

/* ── Tables: SQL-editor look ────────────────────────────────── */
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
  background: var(--ado-purple-soft);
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

/* SQL, C# and "diagram" blocks get the teal bar */
.markdown-rendered pre[class*="language-sql"],
.markdown-rendered pre[class*="language-csharp"],
.markdown-rendered pre[class*="language-text"] {
  border-left-color: var(--ado-teal);
  background: var(--background-secondary-alt);
}

/* ── Callouts: colour-coding by type ────────────────────────── */
.callout {
  border-radius: 8px;
  margin-block: 1em;
}

.callout[data-callout="abstract"],
.callout[data-callout="info"] {
  --callout-color: 104, 33, 122;      /* purple */
}

.callout[data-callout="example"] {
  --callout-color: 15, 139, 141;      /* teal — SQL samples */
}

.callout[data-callout="tip"] {
  --callout-color: 45, 157, 120;      /* green */
}

.callout[data-callout="warning"] {
  --callout-color: 210, 153, 34;      /* amber */
}

.callout[data-callout="danger"] {
  --callout-color: 192, 57, 43;       /* red — destructive SQL */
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
> snippet بالا کل vault را پوشش می‌دهد. برای محدودکردن آن به `Ado.net`، هر selector را با مسیر workspace پیشوند کنید، مثلاً `.workspace-leaf-content[data-path^="Ado.net"] .markdown-rendered h2 { … }`.

## ۳. رنگ‌های استفاده‌شده در این پوشه

هر بخش از فهرست رنگ خودش را دارد، و calloutها هم از همان طرح پیروی می‌کنند:

| رنگ | بخش | استفاده برای |
| ------ | ------- | -------- |
| 🟪 Purple | مبانی | نظریهٔ اصلی — ADO.NET چیست |
| 🟦 Blue | طراحی پایگاه داده | normalization، mapping، typeها |
| 🟩 Green | دستورات SQL | `CREATE`، `INSERT`، `UPDATE`، `DELETE` |
| 🟨 Amber | پردازش Query | ترتیب اجرا، تله‌ها (pitfallها) |
| 🟥 Red | امنیت | injection، دستورات مخرب |

## ۴. نوع Calloutهای استفاده‌شده در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | تعریف یا syntax عیناً از منبع |
| `> [!info]` | تعریف، یا یک توضیح «چطور کار می‌کند» |
| `> [!example]` | یک دستور SQL یا یک نمونهٔ `SqlCommand` |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | ریسک از دست رفتن داده یا امنیتی |

## ۵. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Create Table      # note title
chapter: 7               # numeric position in the material
section: SQL Statements  # grouping used by the index
tags: [ado-net, sql, sql-statements, ddl]
created: 2026-11-14
---
```

> [!tip] نمونهٔ query
> ```dataview
> TABLE chapter, section
> FROM "Ado.net"
> WHERE chapter
> SORT chapter ASC
> ```

---

**بازگشت به:** [[00 - Index]]

#ado-net/meta
