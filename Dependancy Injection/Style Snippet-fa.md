---
title: Style Snippet
lang: fa
dir: rtl
tags:
  - dependency-injection
  - meta
created: 2026-11-15
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت اینجا از همین حالا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** به‌خوبی رندر می‌شود. این صفحه، snippet **اختیاری** را مستند می‌کند که یک palette رنگی Dependency Injection، **calloutهای رنگی‌شده بر اساس lifetime**، headingهای کارت‌مانند و نوارهای رنگی code اضافه می‌کند.
>
> این یادداشت **فقط documentation است** — بخشی از ترتیب فصل‌ها **نیست**.

# Style Snippet

## ۱. افزودن snippet

> [!tip] از قبل انجام شده
> stylesheet در **`.obsidian/snippets/dependency-injection-notes.css`** نصب است و با `data-path^="Dependancy Injection"` محدود (scoped) شده، پس فقط روی این پوشه اثر می‌گذارد. آن را در *Settings → Appearance → CSS snippets* فعال کنید.

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. مطمئن شوید فایل **`dependency-injection-notes.css`** در فهرست است.
4. آن را روشن کنید (ممکن است نیاز به reload باشد).

> [!warning] در این پوشه `persian-rtl.css` را خاموش نگه دارید
> این vault یک snippet به نام `persian-rtl.css` دارد که `direction: rtl` را اجبار می‌کند. یادداشت‌های نسخهٔ انگلیسی **به انگلیسی** نوشته شده‌اند، پس آن snippet را خاموش بگذارید، وگرنه code blockها، دیاگرام‌های ASCII و جدول‌ها آینه‌ای (mirrored) به نظر می‌رسند.
>
> در نسخهٔ فارسی (`-fa`)، جهت متن از طریق frontmatter (`lang: fa` و `dir: rtl`) و تم RTL خودِ سایت اعمال می‌شود؛ به همین دلیل در این نسخه هم نیازی به snippet `persian-rtl.css` نیست.

## ۲. CSS

snippet کامل در `.obsidian/snippets/dependency-injection-notes.css` است — دو بلوک زیر را ببینید. برای خوانایی اینجا جدا شده‌اند.

### ۲.۱ Palette، headingها و جدول‌ها

```css
:root {
  --di-violet: #6d4aff;          /* foundations / IoC          */
  --di-violet-soft: rgba(109, 74, 255, 0.12);
  --di-indigo: #3b5bdb;          /* injection types            */
  --di-teal: #0f8b8d;            /* containers / aspnet core   */
  --di-amber: #d29922;           /* lifetimes / rules          */
  --di-orange: #d97706;          /* design choices             */
  --di-rose: #c2416b;            /* danger / captive dependency*/
  --di-slate: #5c6b7a;           /* appendix / meta            */
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--di-violet);
  padding-bottom: 0.25em;
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--di-teal);
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered h3 {
  padding-left: 0.55em;
  border-left: 3px solid var(--di-indigo);
  opacity: 0.95;
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered table {
  border-collapse: collapse;
  font-size: 0.92em;
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--di-violet);
  font-weight: 600;
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}
```

### ۲.۲ Code، calloutها و navigation

```css
.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered code:not(pre code) {
  background: var(--di-violet-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered pre {
  border-left: 3px solid var(--di-indigo);
  border-radius: 6px;
  padding: 0.85em 1em;
}

/* C#, text diagrams, YAML frontmatter and HTTP samples get a teal bar */
.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered pre[class*="language-csharp"],
.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered pre[class*="language-text"],
.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered pre[class*="language-yaml"],
.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered pre[class*="language-http"] {
  border-left-color: var(--di-teal);
  background: var(--background-secondary-alt);
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .callout {
  border-radius: 8px;
  margin-block: 1em;
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="abstract"],
.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="info"] {
  --callout-color: 109, 74, 255;      /* violet */
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="important"],
.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="question"] {
  --callout-color: 59, 91, 219;       /* indigo */
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="success"],
.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="tip"] {
  --callout-color: 15, 139, 141;      /* teal   */
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="example"] {
  --callout-color: 217, 119, 6;       /* orange */
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="warning"] {
  --callout-color: 210, 153, 34;      /* amber  */
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="danger"],
.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="bug"] {
  --callout-color: 194, 65, 107;      /* rose   */
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .callout[data-callout="quote"] {
  --callout-color: 92, 107, 122;      /* slate  */
}

.workspace-leaf-content[data-path^="Dependancy Injection"] a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

.workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

@media print {
  .workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered pre,
  .workspace-leaf-content[data-path^="Dependancy Injection"] .markdown-rendered table { page-break-inside: avoid; }
}
```

## ۳. رنگ‌های استفاده‌شده در این پوشه

هر بخش از فهرست رنگ خودش را دارد، و calloutها هم از همان طرح پیروی می‌کنند:

| رنگ | بخش | استفاده برای |
| ------ | ------- | -------- |
| 🟪 Violet `#6d4aff` | مبانی | principle در برابر pattern، IoC، DIP |
| 🟦 Indigo `#3b5bdb` | Coupling و انواع Injection | tight coupling، constructor / property / method |
| 🟩 Teal `#0f8b8d` | DI در ASP.NET Core · code blockها | container، interfaceها، lifetimeها، keyed serviceها |
| 🟧 Orange `#d97706` | انتخاب‌های طراحی | singleton در برابر static، multi-tenancy، سرویس‌های framework |
| 🟨 Amber `#d29922` | Runtime Resolution | startup resolution، قواعدی که راحت اشتباه می‌شوند |
| 🟥 Rose `#c2416b` | خطر | captive dependency، نشت tenant |
| ⬛ Slate `#5c6b7a` | Appendix | style snippet، meta |

## ۴. نوع Calloutهای استفاده‌شده در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | تعریف یا جدول عیناً از منبع |
| `> [!info]` | تعریف، یا یک توضیح «چطور کار می‌کند» |
| `> [!important]` | قاعده‌ای که نباید نقض شود (هرگز scoped را در singleton تزریق نکن، …) |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!example]` | یک نمونهٔ کد |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | یک ریسک درستی / امنیتی (captive dependency، نشت tenant) |
| `> [!success]` | گزینهٔ توصیه‌شده و چرایی آن |

## ۵. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Service Lifecycle        # note title
chapter: 8                      # numeric position in the material
section: DI in ASP.NET Core     # grouping used by the index
tags: [dependency-injection, lifetime, scoped, singleton]
created: 2026-11-15
---
```

> [!tip] نمونهٔ query
> ```dataview
> TABLE chapter, section
> FROM "Dependancy Injection"
> WHERE chapter
> SORT chapter ASC
> ```

---

**بازگشت به:** [[00 - Index]] · **قبلی:** [[13 - Resolve a Service at Startup]]

#dependency-injection/meta
