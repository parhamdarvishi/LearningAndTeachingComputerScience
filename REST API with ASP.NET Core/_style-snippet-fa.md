---
title: Style Snippet
lang: fa
dir: rtl
tags:
  - rest-api
  - meta
created: 2026-12-19
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> همه‌چیز در این یادداشت‌ها **بدون** هیچ CSS هم کار می‌کند — تم پیش‌فرض Obsidian به‌همراه calloutها از قبل آن را خوب رندر می‌کند. این صفحه یک snippet **اختیاری** را مستند می‌کند اگر رنگ و استایل کارتی اضافه می‌خواهید.
>
> این یادداشت فقط documentation است. بخشی از ترتیب فصل‌ها نیست.

# Style Snippet

## ۱. افزودن snippet

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا پوشهٔ snippetها (`.obsidian/snippets`) باز شود.
3. یک فایل به نام **`rest-api-notes.css`** بسازید.
4. CSS زیر را paste کنید، سپس snippet را در فهرست فعال کنید.

## ۲. CSS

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

## ۳. انواع callout در این پوشه

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآغاز فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!info]` | تعریف، یا یک نکتهٔ «چطور کار می‌کند» |
| `> [!tip]` | توصیهٔ عملی یا قاعدهٔ سرانگشتی |
| `> [!example]` | نمونهٔ کد یا request/response |
| `> [!warning]` | یک pitfall، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | ریسک امنیتی یا از‌دست‌دادن داده |
| `> [!quote]` | تعریف عیناً از منبع |

## ۴. Schema مربوط به frontmatter

هر یادداشت شماره‌دار همان propertyها را استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Http Basics          # عنوان یادداشت
chapter: 9                  # جایگاه عددی در کتاب
section: HTTP               # گروه‌بندی مورد استفادهٔ فهرست
tags: [rest-api, aspnet-core, http]
created: 2026-11-14
---
```

> [!tip] نمونه‌های query
> ```dataview
> TABLE chapter, section
> FROM "REST API with ASP.NET Core"
> WHERE chapter
> SORT chapter ASC
> ```

---

**بازگشت به:** [[00 - Index]]

#rest-api/meta
