---
title: Style Snippet
lang: fa
dir: rtl
tags:
  - csharp
  - meta
created: 2026-11-14
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت اینجا از همین حالا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** به‌خوبی رندر می‌شود. این صفحه، snippet **اختیاری** را مستند می‌کند که calloutهای رنگ‌بندی‌شده، headingهای کارت‌مانند و palette آرام‌تر برای code اضافه می‌کند.
>
> این یادداشت فقط documentation است — بخشی از ترتیب فصل‌ها **نیست**.

# ۴۶ — Style Snippet

## ۱. افزودن snippet

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. یک فایل به نام **`csharp-notes.css`** بسازید.
4. CSS پایین را paste کنید و snippet را در فهرست فعال کنید.

> [!warning] در این پوشه snippet RTL را خاموش نگه دارید
> این vault یک snippet به نام `persian-rtl.css` دارد که `direction: rtl` را اجبار می‌کند. یادداشت‌های نسخهٔ انگلیسی **به انگلیسی** نوشته شده‌اند، پس آن snippet را خاموش بگذارید (یا مثل بخش ۳ محدودش کنید) وگرنه code blockها و جدول‌ها آینه‌ای (mirrored) به نظر می‌رسند.
>
> در نسخهٔ فارسی (`-fa`)، جهت متن از طریق frontmatter (`lang: fa` و `dir: rtl`) و تم RTL خودِ سایت اعمال می‌شود؛ به همین دلیل در این نسخه هم نیازی به snippet `persian-rtl.css` نیست.

## ۲. CSS

```css
/* ─────────────────────────────────────────────────────────────
   CSharp Pro — note styling
   Optional. Safe to delete; notes render fine without it.
   ───────────────────────────────────────────────────────────── */

/* ── Brand colours (used by headings and progress bars) ────── */
:root {
  --csharp-purple: #68217a;   /* official C# purple */
  --csharp-purple-soft: rgba(104, 33, 122, 0.12);
  --csharp-blue: #1f6feb;
  --csharp-green: #2d9d78;
  --csharp-amber: #d29922;
}

/* ── Headings: a coloured spine ────────────────────────────── */
.markdown-rendered h1 {
  border-bottom: 2px solid var(--interactive-accent);
  padding-bottom: 0.25em;
}

.markdown-rendered h2 {
  padding-left: 0.5em;
  border-left: 3px solid var(--csharp-purple);
}

/* ── Tables ────────────────────────────────────────────────── */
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

/* ── Inline code & code blocks ─────────────────────────────── */
.markdown-rendered code:not(pre code) {
  background: var(--csharp-purple-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.markdown-rendered pre {
  border-left: 3px solid var(--interactive-accent);
  border-radius: 6px;
}

/* ── Callouts ──────────────────────────────────────────────── */
.callout {
  border-radius: 8px;
  margin-block: 1em;
}

/* ── Tag pills & navigation line ───────────────────────────── */
a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

.markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

/* ── Print / export friendliness ───────────────────────────── */
@media print {
  .markdown-rendered pre,
  .markdown-rendered table { page-break-inside: avoid; }
}
```

## ۳. رنگ‌های استفاده‌شده در این پوشه

هر بخش از فهرست رنگ خودش را دارد، و calloutها هم از همان طرح پیروی می‌کنند:

| رنگ | بخش | استفاده برای |
| ------ | ------- | -------- |
| 🟪 Purple | پلتفرم و Paradigmها · چهار ستون · LINQ | نظریهٔ هسته |
| 🟦 Blue | تحلیل OOP · انواع داده | مدل‌سازی و پارامترها |
| 🟩 Green | کلاس‌ها و اعضا · تست | تعریف‌ها و قواعد |
| 🟨 Amber | Static و Constructorها | چیزهایی که راحت اشتباه می‌شوند |
| 🟧 Orange | انواع کلاس · Runtime و حافظه | توسعه‌پذیری و performance |
| 🟥 Red | Collectionها · SOLID | تله‌ها و قواعد سخت |

## ۴. نوع Calloutهای استفاده‌شده در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!info]` | تعریف، یا یک توضیح «چطور کار می‌کند» |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!example]` | یک نمونهٔ کد |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | یک ریسک زمان اجرا یا از دست رفتن داده |
| `> [!quote]` | تعریف عیناً از منبع |
| `> [!question]` | یک سؤال مصاحبه‌ای و پاسخش |

## ۵. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Access Modifiers      # note title
chapter: 14                  # numeric position in the material
section: Classes and Members # grouping used by the index
tags: [csharp, oop, access-modifiers]
created: 2026-11-14
---
```

> [!tip] نمونهٔ query
> ```dataview
> TABLE chapter, section
> FROM "CSharp"
> WHERE chapter
> SORT chapter ASC
> ```

---

**بازگشت به:** [[00 - Index]] · **قبلی:** [[45 - Static in Memory]]

#csharp/meta
