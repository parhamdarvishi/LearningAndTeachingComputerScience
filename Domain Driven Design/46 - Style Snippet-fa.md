---
title: Style Snippet
lang: fa
dir: rtl
tags:
  - ddd
  - meta
created: 2026-11-14
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت اینجا از همین حالا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** به‌خوبی رندر می‌شود. این صفحه، snippet **اختیاری** را مستند می‌کند که calloutهای رنگی، headingهای کارت‌مانند و پالتی آرام‌تر برای code را به یادداشت‌های DDD اضافه می‌کند.
>
> این یادداشت فقط documentation است — بخشی از ترتیب فصل‌ها **نیست**.

# ۴۶ — Style Snippet

## ۱. افزودن snippet

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. فایلی به نام **`ddd-notes.css`** بسازید.
4. CSS زیر را بچسبانید و snippet را در فهرست فعال کنید.

> [!warning] snippet مربوط به RTL را برای این پوشه خاموش نگه دارید
> این vault یک snippet به نام `persian-rtl.css` دارد که `direction: rtl` را اجبار می‌کند. یادداشت‌های نسخهٔ انگلیسی **به انگلیسی** نوشته شده‌اند، پس آن snippet را خاموش بگذارید (یا مثل بخش ۳ محدودش کنید) وگرنه code blockها، دیاگرام‌ها و جدول‌ها آینه‌ای به نظر می‌رسند.
>
> در نسخهٔ فارسی (`-fa`)، جهت متن از طریق frontmatter (`lang: fa` و `dir: rtl`) و تم RTL خودِ سایت اعمال می‌شود؛ به همین دلیل در این نسخه هم نیازی به snippet `persian-rtl.css` نیست.

## ۲. CSS

```css
/* ─────────────────────────────────────────────────────────────
   Domain-Driven Design — note styling
   Optional. Safe to delete; notes render fine without it.
   ───────────────────────────────────────────────────────────── */

/* ── Brand colours (headings, spines, progress bars) ────────── */
:root {
  --ddd-indigo: #4c3fd6;         /* strategic design / core */
  --ddd-indigo-soft: rgba(76, 63, 214, 0.12);
  --ddd-teal: #178a7c;           /* boundaries / contexts    */
  --ddd-amber: #d29922;          /* rules and pitfalls       */
  --ddd-rose: #c2416b;           /* events / warnings        */
}

/* ── Headings: a coloured spine ─────────────────────────────── */
.markdown-rendered h1 {
  border-bottom: 2px solid var(--ddd-indigo);
  padding-bottom: 0.25em;
  letter-spacing: -0.01em;
}

.markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--ddd-teal);
}

.markdown-rendered h3 {
  padding-left: 0.55em;
  border-left: 3px solid var(--ddd-indigo);
  opacity: 0.95;
}

/* ── Tables ────────────────────────────────────────────────── */
.markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--ddd-indigo);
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
  background: var(--ddd-indigo-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.markdown-rendered pre {
  border-left: 3px solid var(--ddd-indigo);
  border-radius: 6px;
}

/* ── Callouts ──────────────────────────────────────────────── */
.callout {
  border-radius: 8px;
  margin-block: 1em;
}

.callout[data-callout="important"] {
  border-left: 3px solid var(--ddd-indigo);
}

.callout[data-callout="warning"],
.callout[data-callout="danger"] {

## ۳. رنگ‌های استفاده‌شده در این پوشه

هر بخش از فهرست رنگ خودش را دارد، و calloutها هم از همان طرح پیروی می‌کنند:

| رنگ | بخش | استفاده برای |
| ------ | ------- | -------- |
| 🟪 Purple | مبانی · Tactical Design | نظریه و تعاریف اصلی |
| 🟦 Blue | Domain · Aggregateها | ساختار modelling |
| 🟩 Green | Model and Language · Eventها و Serviceها | واژگان و ارتباط |
| 🟨 Amber | Bounded Context | مرزها و تصمیم‌ها |
| 🟧 Orange | Context Mapping | الگوهای integration |
| 🟥 Red | Implementing Business Logic | تله‌های رویه‌ای |

## ۴. نوع Calloutهای استفاده‌شده در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!info]` | تعریف، یا توضیح «چطور کار می‌کند» |
| `> [!important]` | قاعده‌ای که نباید نقض شود |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!example]` | یک نمونهٔ کد یا modelling |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | یک ریسک درستی (consistency، از دست رفتن داده، جفت‌شدگی) |
| `> [!quote]` | تعریف عیناً از منبع |
| `> [!question]` | یک پرسش مصاحبه‌ای و پاسخش |

## ۵. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Bounded Context (Definition)   # note title
chapter: 17                           # numeric position in the material
section: Bounded Context              # grouping used by the index
tags: [ddd, bounded-context]
created: 2026-11-14
---
```

> [!tip] نمونهٔ query
> ```dataview
> TABLE chapter, section
> FROM "Domain Driven Design"
> WHERE chapter
> SORT chapter ASC
> ```

---

**بازگشت به:** [[00 - Index]] · **قبلی:** [[45 - DDD Cycle]]

#ddd/meta

  border-left: 3px solid var(--ddd-rose);
}

.callout[data-callout="quote"] {
  border-left: 3px solid var(--ddd-teal);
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
