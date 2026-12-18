---
title: Style Snippet
lang: fa
dir: rtl
chapter: 11
section: Appendix
tags:
  - c4-model
  - meta
created: 2026-11-15
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت اینجا از همین حالا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** به‌خوبی رندر می‌شود. این صفحه، snippet **اختیاری** را مستند می‌کند که یک palette رنگی C4، calloutهای سطح‌بندی‌شده، headingهای کارت‌مانند و palette آرام‌تر برای code/diagram اضافه می‌کند.
>
> این یادداشت **فقط documentation است** — بخشی از ترتیب فصل‌ها **نیست**.

# ۱۱ — Style Snippet

## ۱. فعال‌سازی snippet

> [!tip] از قبل نصب شده
> stylesheet در **`.obsidian/snippets/c4-model-notes.css`** قرار دارد و با `data-path^="C4 model"` محدود (scoped) شده است، پس فقط روی این پوشه اثر می‌گذارد. آن را در *Settings → Appearance → CSS snippets* فعال کنید.

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. مطمئن شوید فایل **`c4-model-notes.css`** در فهرست است.
4. آن را روشن کنید (ممکن است نیاز به reload باشد).

> [!warning] در این پوشه `persian-rtl.css` را خاموش نگه دارید
> این مجموعه یک snippet به نام `persian-rtl.css` دارد که `direction: rtl` را اجبار می‌کند. یادداشت‌های نسخهٔ انگلیسی **به انگلیسی** نوشته شده‌اند، پس آن snippet را خاموش بگذارید، وگرنه code blockها، diagramهای ASCII و جدول‌ها آینه‌ای (mirrored) به نظر می‌رسند.
>
> در نسخهٔ فارسی (`-fa`)، جهت متن از طریق frontmatter (`lang: fa` و `dir: rtl`) و تم RTL خودِ سایت اعمال می‌شود؛ به همین دلیل در این نسخه هم نیازی به snippet `persian-rtl.css` نیست.

## ۲. CSS — palette، headingها، جدول‌ها

```css
:root {
  --c4-violet: #6d4aff;           /* foundations / level 1 context     */
  --c4-violet-soft: rgba(109, 74, 255, 0.12);
  --c4-indigo: #3b5bdb;           /* containers / level 2              */
  --c4-teal: #0f8b8d;             /* components / level 3              */
  --c4-amber: #d29922;            /* code / level 4 + pitfalls         */
  --c4-orange: #d97706;           /* diagrams / examples               */
  --c4-rose: #c2416b;             /* "not a Docker container"          */
  --c4-slate: #5c6b7a;            /* appendix / meta                   */
}

.workspace-leaf-content[data-path^="C4 model"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--c4-violet);
  padding-bottom: 0.25em;
}

.workspace-leaf-content[data-path^="C4 model"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--c4-teal);
}

.workspace-leaf-content[data-path^="C4 model"] .markdown-rendered h3 {
  padding-left: 0.55em;
  border-left: 3px solid var(--c4-indigo);
}

.workspace-leaf-content[data-path^="C4 model"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--c4-violet);
  font-weight: 600;
}
```

## ۳. CSS — code، calloutها، navigation

```css
.workspace-leaf-content[data-path^="C4 model"] .markdown-rendered code:not(pre code) {
  background: var(--c4-violet-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
}

.workspace-leaf-content[data-path^="C4 model"] .markdown-rendered pre {
  border-left: 3px solid var(--c4-indigo);
  border-radius: 6px;
}

.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="info"],
.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="abstract"] {
  --callout-color: 109, 74, 255;      /* violet */
}

.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="question"],
.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="important"] {
  --callout-color: 59, 91, 219;       /* indigo */
}

.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="tip"],
.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="success"] {
  --callout-color: 15, 139, 141;      /* teal   */
}

.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="warning"] {
  --callout-color: 210, 153, 34;      /* amber  */
}

.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="danger"],
.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="bug"] {
  --callout-color: 194, 65, 107;      /* rose   */
}

.workspace-leaf-content[data-path^="C4 model"] .callout[data-callout="quote"] {
  --callout-color: 92, 107, 122;      /* slate  */
}
```

> [!info] فایل کامل
> snippet کامل (جدول‌ها، tag pillها، قواعد چاپ) در `.obsidian/snippets/c4-model-notes.css` است — بلوک‌های بالا بخش‌هایی هستند که بیشترین تغییر ظاهری را ایجاد می‌کنند.

## ۴. رنگ‌های استفاده‌شده در این پوشه

| رنگ | بخش | استفاده برای |
| ------ | ------- | -------- |
| 🟪 Violet `#6d4aff` | مبانی | مدل چیست، abstraction، سطح ۱ context |
| 🟦 Indigo `#3b5bdb` | Containerها | container، container typeها، container Q&A |
| 🟩 Teal `#0f8b8d` | Componentها · code blockها | component، component در برابر code، diagramهای ASCII |
| 🟨 Amber `#d29922` | Code · تله‌ها (pitfallها) | سطح ۴، هشدارهای «اتلاف وقت» |
| 🟧 Orange `#d97706` | Diagramها · نمونه‌ها | context، container، component، code diagram |
| 🟥 Rose `#c2416b` | خطرها | «Docker نیست»، «componentها deployable نیستند» |
| ⬛ Slate `#5c6b7a` | Appendix | نقل‌قول‌های عیناً، مستندات استایل |

## ۵. نوع Calloutهای استفاده‌شده در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | تعریف یا فهرست عیناً از منبع |
| `> [!info]` | تعریف، یا یک توضیح «چطور کار می‌کند» |
| `> [!important]` | قاعده‌ای که نباید نقض شود |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!example]` | یک سناریو، یک diagram نمونه، یک سیستم آشنا |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | یک «نه» قاطع — مثلاً container ≠ Docker، component ≠ deployable |
| `> [!success]` | سمت مزیت یک trade-off |
| `> [!question]` | یک سؤال پرتکرار و پاسخش |

## ۶. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Container Types        # note title
chapter: 4                    # numeric position in the material
section: Containers           # grouping used by the index
tags: [c4-model, container]   # topic tags
created: 2026-11-15
---
```

> [!tip] نمونهٔ query
> ```dataview
> TABLE chapter, section
> FROM "C4 model"
> WHERE chapter
> SORT chapter ASC
> ```

---

**بازگشت به:** [[00 - Index]] · **قبلی:** [[10 - Container, Component and Code Diagrams]]

#c4-model/meta
