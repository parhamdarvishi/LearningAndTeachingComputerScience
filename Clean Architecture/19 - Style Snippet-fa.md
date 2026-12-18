---
title: Style Snippet
lang: fa
dir: rtl
chapter: 19
section: Appendix
tags:
  - clean-architecture
  - meta
created: 2026-11-14
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت اینجا از همین حالا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** به‌خوبی رندر می‌شود. این صفحه، snippet **اختیاری** را مستند می‌کند که یک palette رنگی Clean Architecture، **calloutهای رنگی‌شده بر اساس لایه**، headingهای کارت‌مانند و palette آرام‌تر برای code اضافه می‌کند.
>
> این یادداشت **فقط documentation است** — بخشی از ترتیب فصل‌ها **نیست**.

# ۱۹ — Style Snippet

## ۱. افزودن snippet

> [!tip] از قبل انجام شده
> stylesheet در **`.obsidian/snippets/clean-architecture-notes.css`** نصب است و با `data-path^="Clean Architecture"` محدود (scoped) شده، پس فقط روی این پوشه اثر می‌گذارد. آن را در *Settings → Appearance → CSS snippets* فعال کنید.

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. مطمئن شوید فایل **`clean-architecture-notes.css`** در فهرست است.
4. آن را روشن کنید (ممکن است نیاز به reload باشد).

> [!warning] در این پوشه `persian-rtl.css` را خاموش نگه دارید
> این vault یک snippet به نام `persian-rtl.css` دارد که `direction: rtl` را اجبار می‌کند. یادداشت‌های نسخهٔ انگلیسی **به انگلیسی** نوشته شده‌اند، پس آن snippet را خاموش بگذارید، وگرنه code blockها، دیاگرام‌های ASCII لایه‌ها و جدول‌ها آینه‌ای (mirrored) به نظر می‌رسند.
>
> در نسخهٔ فارسی (`-fa`)، جهت متن از طریق frontmatter (`lang: fa` و `dir: rtl`) و تم RTL خودِ سایت اعمال می‌شود؛ به همین دلیل در این نسخه هم نیازی به snippet `persian-rtl.css` نیست.

## ۲. CSS

snippet کامل در `.obsidian/snippets/clean-architecture-notes.css` است — دو بلوک زیر را ببینید. برای خوانایی اینجا جدا شده‌اند.

### ۲.۱ Palette، headingها و جدول‌ها

```css
:root {
  --ca-violet: #6d4aff;          /* foundations / dependency rule */
  --ca-violet-soft: rgba(109, 74, 255, 0.12);
  --ca-indigo: #3b5bdb;          /* domain layer                  */
  --ca-teal: #0f8b8d;            /* application layer             */
  --ca-amber: #d29922;           /* aggregates / rules            */
  --ca-orange: #d97706;          /* infrastructure                */
  --ca-rose: #c2416b;            /* presentation / danger         */
  --ca-slate: #5c6b7a;           /* principles / appendix         */
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--ca-violet);
  padding-bottom: 0.25em;
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--ca-teal);
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered h3 {
  padding-left: 0.55em;
  border-left: 3px solid var(--ca-indigo);
  opacity: 0.95;
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--ca-violet);
  font-weight: 600;
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}
```

### ۲.۲ Code، calloutها و navigation

```css
.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered code:not(pre code) {
  background: var(--ca-violet-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered pre {
  border-left: 3px solid var(--ca-indigo);
  border-radius: 6px;
  padding: 0.85em 1em;
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered pre[class*="language-csharp"],
.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered pre[class*="language-text"],
.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered pre[class*="language-css"],
.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered pre[class*="language-yaml"] {
  border-left-color: var(--ca-teal);
  background: var(--background-secondary-alt);
}

.workspace-leaf-content[data-path^="Clean Architecture"] .callout {
  border-radius: 8px;
  margin-block: 1em;
}

.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="abstract"],
.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="info"] {
  --callout-color: 109, 74, 255;      /* violet */
}

.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="important"],
.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="question"] {
  --callout-color: 59, 91, 219;       /* indigo */
}

.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="success"],
.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="tip"] {
  --callout-color: 15, 139, 141;      /* teal   */
}

.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="example"] {
  --callout-color: 217, 119, 6;       /* orange */
}

.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="warning"] {
  --callout-color: 210, 153, 34;      /* amber  */
}

.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="danger"],
.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="bug"] {
  --callout-color: 194, 65, 107;      /* rose   */
}

.workspace-leaf-content[data-path^="Clean Architecture"] .callout[data-callout="quote"] {
  --callout-color: 92, 107, 122;      /* slate  */
}

.workspace-leaf-content[data-path^="Clean Architecture"] a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

.workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

@media print {
  .workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered pre,
  .workspace-leaf-content[data-path^="Clean Architecture"] .markdown-rendered table { page-break-inside: avoid; }
}
```

## ۳. رنگ‌های استفاده‌شده در این پوشه

هر بخش از فهرست رنگ خودش را دارد، و calloutها هم از همان طرح پیروی می‌کنند:

| رنگ | بخش | استفاده برای |
| ------ | ------- | -------- |
| 🟪 Violet `#6d4aff` | مبانی | pattern در برابر style، چهار لایه، dependency rule |
| 🟦 Indigo `#3b5bdb` | لایهٔ Domain | entityها، value objectها، aggregateها |
| 🟩 Teal `#0f8b8d` | لایهٔ Application · code blockها | use caseها، contracts |
| 🟧 Orange `#d97706` | Infrastructure | adapterها، EF Core، brokerها |
| 🟥 Rose `#c2416b` | Presentation | نقاط ورود، تله‌ها (pitfallها)، ریسک‌های داده |
| 🟨 Amber `#d29922` | قوانین Aggregate | invariantها، قوانین طلایی |
| ⬛ Slate `#5c6b7a` | اصول Package · Appendix | متریک‌های پایداری، ابزارها |

## ۴. نوع Calloutهای استفاده‌شده در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | تعریف یا فهرست عیناً از منبع |
| `> [!info]` | تعریف، یا یک توضیح «چطور کار می‌کند» |
| `> [!important]` | قاعده‌ای که نباید نقض شود (dependency rule، هفت‌گانهٔ طلایی) |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!example]` | یک نمونهٔ کد یا ساختار پروژه |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | یک ریسک درستی / معماری (نشتی‌ها، مرزهای شکسته) |
| `> [!success]` | مزایای این معماری |
| `> [!question]` | یک سؤال مصاحبه‌ای و پاسخش |

## ۵. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: The Dependency Rule      # note title
chapter: 4                      # numeric position in the material
section: Foundations            # grouping used by the index
tags: [clean-architecture, dependency-rule]
created: 2026-11-14
---
```

> [!tip] نمونهٔ query
> ```dataview
> TABLE chapter, section
> FROM "Clean Architecture"
> WHERE chapter
> SORT chapter ASC
> ```

---

**بازگشت به:** [[00 - Index]] · **قبلی:** [[18 - Tooling and NDepend]]

#clean-architecture/meta
