---
title: Style Snippet
lang: fa
dir: rtl
chapter: 19
section: Appendix
tags:
  - database
  - meta
created: 2026-11-14
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت اینجا از همین حالا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** به‌خوبی رندر می‌شود. این صفحه، snippet **اختیاری** را مستند می‌کند که یک palette رنگی Database، calloutهای رنگی، headingهای کارت‌مانند و palette آرام‌تر برای SQL اضافه می‌کند.
>
> این یادداشت **فقط documentation است** — بخشی از ترتیب فصل‌ها نیست.

# ۱۹ — Style Snippet

## ۱. افزودن snippet

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. فایل از قبل آنجا هست: **`database-notes.css`**.
4. آن را در فهرست فعال کنید (ممکن است نیاز به reload باشد).

> [!warning] در این پوشه `persian-rtl.css` را خاموش نگه دارید
> این یادداشت‌ها **به انگلیسی** نوشته شده‌اند. snippet به نام `persian-rtl.css` در این vault، `direction: rtl` را روی هر یادداشت اجبار می‌کند، که code blockها و SQL را آینه‌ای (mirrored) می‌کند. آن را خاموش بگذارید، یا مطابق پایین محدودش کنید.
>
> در نسخهٔ فارسی (`-fa`)، جهت متن از طریق frontmatter (`lang: fa` و `dir: rtl`) و تم RTL خودِ سایت اعمال می‌شود؛ به همین دلیل در این نسخه هم نیازی به snippet `persian-rtl.css` نیست.

## ۲. CSS

snippet از قبل در `.obsidian/snippets/database-notes.css` نصب شده است. برای خوانایی، پایین به سه بلوک تقسیم شده است.

### ۲.۱ Palette و headingها

```css
:root {
  --db-slate: #4c566a;           /* index / appendix          */
  --db-purple: #68217a;          /* architecture              */
  --db-blue: #1f6feb;            /* storage engine            */
  --db-teal: #0f8b8d;            /* memory & disk             */
  --db-green: #2d9d78;           /* durability & layout       */
  --db-olive: #7a8b1f;           /* data files & pages        */
  --db-orange: #d97706;          /* database models           */
  --db-amber: #d29922;           /* schema & indexing         */
  --db-red: #c0392b;             /* SQL Server specifics      */
  --db-purple-soft: rgba(104, 33, 122, 0.12);
}

/* Scope: only notes inside the Database folder */
.workspace-leaf-content[data-path^="Database"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--db-purple);
  padding-bottom: 0.25em;
    letter-spacing: -0.01em;
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--db-blue);
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered h3 {
  padding-left: 0.55em;

### ۲.۲ جدول‌ها، code و calloutها

```css
.workspace-leaf-content[data-path^="Database"] .markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--db-purple);
  font-weight: 600;
  letter-spacing: 0.02em;
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered code:not(pre code) {
  background: var(--db-purple-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered pre {
  border-left: 3px solid var(--db-blue);
  border-radius: 6px;
  padding: 0.85em 1em;
}

/* SQL, T-SQL and ASCII-diagram blocks get a teal bar */
.workspace-leaf-content[data-path^="Database"] .markdown-rendered pre[class*="language-sql"],
.workspace-leaf-content[data-path^="Database"] .markdown-rendered pre[class*="language-tsql"],
.workspace-leaf-content[data-path^="Database"] .markdown-rendered pre[class*="language-text"] {
  border-left-color: var(--db-teal);
  background: var(--background-secondary-alt);
}

.workspace-leaf-content[data-path^="Database"] .callout {
  border-radius: 8px;
  margin-block: 1em;
}

.workspace-leaf-content[data-path^="Database"] .callout[data-callout="abstract"],
.workspace-leaf-content[data-path^="Database"] .callout[data-callout="info"] {
  --callout-color: 104, 33, 122;      /* purple */
}

.workspace-leaf-content[data-path^="Database"] .callout[data-callout="example"],
.workspace-leaf-content[data-path^="Database"] .callout[data-callout="success"] {
  --callout-color: 45, 157, 120;      /* green  */
}

.workspace-leaf-content[data-path^="Database"] .callout[data-callout="tip"] {
  --callout-color: 31, 111, 235;      /* blue   */
}

.workspace-leaf-content[data-path^="Database"] .callout[data-callout="question"],
.workspace-leaf-content[data-path^="Database"] .callout[data-callout="warning"] {
  --callout-color: 210, 153, 34;      /* amber  */
}

.workspace-leaf-content[data-path^="Database"] .callout[data-callout="danger"] {
  --callout-color: 192, 57, 43;       /* red    */
}

.workspace-leaf-content[data-path^="Database"] .callout[data-callout="quote"] {
  --callout-color: 217, 119, 6;       /* orange */
}
```

  border-left: 3px solid var(--db-teal);
  opacity: 0.95;
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered h4 {
  padding-left: 0.45em;
  border-left: 2px solid var(--db-green);
  opacity: 0.95;
}
```



### ۲.۳ Tag pillها، navigation و print

```css
.workspace-leaf-content[data-path^="Database"] a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

.workspace-leaf-content[data-path^="Database"] .markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

@media print {
  .workspace-leaf-content[data-path^="Database"] .markdown-rendered pre,
  .workspace-leaf-content[data-path^="Database"] .markdown-rendered table { page-break-inside: avoid; }
}
```

> [!tip] می‌خواهید همه‌جا اعمال شود؟
> snippet از طریق `.workspace-leaf-content[data-path^="Database"]` به `Database` محدود شده، پس به پوشه‌های دیگر نشت نمی‌کند. اگر می‌خواهید کل vault را پوشش دهد، آن پیشوند را حذف کنید.

## ۳. رنگ‌های استفاده‌شده در این پوشه

| رنگ | بخش | استفاده برای |
| ------ | ------- | -------- |
| 🟪 Purple | معماری یک DBMS | query processor، optimizer، execution plan |
| 🟦 Blue | Storage engine | تراکنش‌ها، قفل‌ها، access methodها، buffer، recovery |
| 🟩 Teal / green | حافظه و پایداری | in-memory، NVM، WAL، checkpointها |
| 🟧 Orange | چیدمان داده و مدل‌ها | row/column storeها، خانواده‌های پایگاه داده |
| 🟨 Amber | Schema و indexing | schemaها، مدل هزینهٔ index |
| 🟥 Red | مبانی SQL Server | system DBها، constraintها، T-SQL، `TRUNCATE` |
| ⬛ Slate | Appendix | فهرست، این صفحه، منبع |

## ۴. نوع Calloutهای استفاده‌شده در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | تعریف عیناً، یا عبارت خود کتاب درسی |
| `> [!info]` | یک توضیح «چطور کار می‌کند» |
| `> [!example]` | یک مورد عینی، یک log/tombstone، یا یک نمونهٔ SQL |
| `> [!success]` | مزایا / منافع |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!question]` | سؤال راهنمای یک بخش |
| `> [!warning]` | یک تله یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | ریسک از دست رفتن داده یا durability |

## ۵. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Memory vs Disk-Based DBMS     # note title
chapter: 3                           # numeric position in the material
section: Memory, Disk and Durability # grouping used by the index
tags: [database, internals, in-memory, durability]
created: 2026-11-14
---
```

> [!tip] نمونهٔ query
> ```dataview
> TABLE chapter, section
> FROM "Database"
> WHERE chapter
> SORT chapter ASC
> ```

---

**قبلی:** [[18 - TRUNCATE vs DELETE]] · **بازگشت به:** [[00 - Index]]

#database/meta
