---
title: Style Snippet
lang: fa
dir: rtl
chapter: 18
section: پیوست
tags:
  - microservices
  - meta
created: 2026-11-15
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت این‌جا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** به‌خوبی رندر می‌شود. این صفحه، snippet **اختیاری** را مستند می‌کند که یک palette رنگی Microservices، calloutهای رنگی‌کدشده، headingهای کارت‌مانند و palette آرام‌تری برای code اضافه می‌کند.
>
> این یادداشت **فقط documentation است** — بخشی از ترتیب فصل‌ها **نیست**.

# ۱۸ — Style Snippet

## ۱. افزودن snippet

> [!tip] از قبل انجام شده
> stylesheet در **`.obsidian/snippets/microservice-notes.css`** نصب است (کپی منبع: `Microservice/_css/microservice-notes.css`) و با `data-path^="Microservice"` محدود شده، پس فقط روی این پوشه اثر می‌گذارد. آن را در *Settings → Appearance → CSS snippets* فعال کنید.

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. مطمئن شوید فایل **`microservice-notes.css`** در فهرست است.
4. آن را روشن کنید (ممکن است نیاز به reload باشد).

> [!warning] در این پوشه `persian-rtl.css` را خاموش نگه دارید
> این vault یک snippet به نام `persian-rtl.css` دارد که `direction: rtl` را اجبار می‌کند. این یادداشت‌ها **به انگلیسی** نوشته شده‌اند، پس آن snippet را خاموش بگذارید، وگرنه code blockها، دیاگرام‌های ASCII و جدول‌ها آینه‌ای به نظر می‌رسند.

## ۲. CSS

snippet کامل در `.obsidian/snippets/microservice-notes.css` است. برای خوانایی این‌جا جدا شده است.

### ۲.۱ Palette، headingها و جدول‌ها

```css
:root {
  --ms-purple: #5b21b6;          /* overview / definitions / index */
  --ms-purple-soft: rgba(91, 33, 182, 0.12);
  --ms-blue: #1f6feb;            /* catalogs & core infra          */
  --ms-indigo: #3b5bdb;          /* decomposition & migration      */
  --ms-teal: #0f8b8d;            /* integration / communication    */
  --ms-green: #2d9d78;           /* database & data patterns       */
  --ms-amber: #d29922;           /* stability / pitfalls           */
  --ms-orange: #d97706;          /* security / operational         */
  --ms-rose: #c2416b;            /* failure modes / anti-patterns  */
  --ms-slate: #5c6b7a;           /* appendix / meta                */
}

.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--ms-purple);
  padding-bottom: 0.25em;
}

.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--ms-blue);
}

.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered h3 {
  padding-left: 0.55em;
  border-left: 3px solid var(--ms-teal);
  opacity: 0.95;
}

.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--ms-purple);
  font-weight: 600;
}

.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}
```

### ۲.۲ Code، calloutها و navigation

```css
.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered code:not(pre code) {
  background: var(--ms-purple-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered pre {
  border-left: 3px solid var(--ms-blue);
  border-radius: 6px;
  padding: 0.85em 1em;
}

/* text, ASCII diagrams, yaml, css and json get a teal bar */
.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered pre[class*="language-text"],
.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered pre[class*="language-css"],
.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered pre[class*="language-yaml"],
.workspace-leaf-content[data-path^="Microservice"] .markdown-rendered pre[class*="language-json"] {
  border-left-color: var(--ms-teal);
  background: var(--background-secondary-alt);
}

.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="abstract"],
.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="info"] {
  --callout-color: 91, 33, 182;       /* purple */
}

.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="important"],
.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="question"] {
  --callout-color: 31, 111, 235;      /* blue   */
}

.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="success"] {
  --callout-color: 45, 157, 120;      /* green  */
}

.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="tip"],
.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="quote"] {
  --callout-color: 15, 139, 141;      /* teal   */
}

.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="warning"],
.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="caution"] {
  --callout-color: 210, 153, 34;      /* amber  */
}

.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="danger"],
.workspace-leaf-content[data-path^="Microservice"] .callout[data-callout="bug"] {
  --callout-color: 194, 65, 107;      /* rose   */
}
```

## ۳. رنگ‌های استفاده‌شده در این پوشه

هر بخش از index رنگ خودش را دارد، و calloutها همان طرح را دنبال می‌کنند:

| رنگ | بخش | استفاده برای |
| ------ | ------- | -------- |
| 🟪 Purple `#5b21b6` | مبانی | تعریف‌ها، کاتالوگ، index |
| 🟦 Blue `#1f6feb` | Decomposition و مهاجرت | برش‌های capability، Strangler، ستون‌فقرات `h2` |
| 🟩 Green `#2d9d78` | Resilience Patternها | Bulkhead، Circuit Breaker، Sidecar |
| 🟨 Amber `#d29922` | پایداری سیستم | Fiddling، Steady State، Fail Fast |
| 🟧 Orange `#d97706` | ساختن سرویس | امنیت، DevOps، performance |
| 🟥 Rose `#c2416b` | Deployment و دغدغه‌های توزیع‌شده | deployment، sharding، SOA، communication |
| ⬛ Slate `#5c6b7a` | پیوست | نقل‌قول‌ها، مستندات style |

## ۴. نوع Calloutهای استفاده‌شده در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | تعریف یا فهرست عیناً از منبع |
| `> [!info]` | تعریف، یا توضیح «چطور کار می‌کند» |
| `> [!important]` | قاعده‌ای که نباید نقض شود (مرز، پایداری، قرارداد) |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!example]` | یک نمونه، فهرست سرویس یا پیکربندی |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | یک ریسک سیستم توزیع‌شده (cascading failure، رشد بی‌کران) |
| `> [!success]` | سمت سود یک مصالحه |
| `> [!question]` | یک پرسش به سبک مصاحبه و پاسخش |

## ۵. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Bulkhead Pattern             # note title
chapter: 6                          # numeric position in the material
section: Resilience Patterns        # grouping used by the index
tags: [microservices, resilience, patterns]
created: 2026-11-15
---
```

> [!tip] نمونه‌های query
> ```dataview
> TABLE chapter, section
> FROM "Microservice"
> WHERE chapter
> SORT chapter ASC
> ```

---

**بازگشت به:** [[00 - Index]] · **قبلی:** [[17 - Inter-Service Communication]]

#microservices/meta
