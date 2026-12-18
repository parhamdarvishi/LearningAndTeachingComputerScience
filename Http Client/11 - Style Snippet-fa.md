---
title: Style Snippet
lang: fa
dir: rtl
tags:
  - http-client
  - meta
created: 2026-11-15
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت این‌جا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** به‌خوبی رندر می‌شود. این صفحه، snippet **اختیاری** را مستند می‌کند که palette رنگی HTTP Client، calloutهای رنگی، headingهای کارت‌مانند و نوارهای code رنگی اضافه می‌کند.
>
> این یادداشت **فقط documentation است** — بخشی از ترتیب فصل‌ها **نیست**.

# Style Snippet

## ۱. افزودن snippet

> [!tip] از قبل انجام شده
> stylesheet در **`.obsidian/snippets/http-client-notes.css`** نصب است و با `data-path^="Http Client"` محدود شده، پس فقط روی این پوشه اثر می‌گذارد. آن را در *Settings → Appearance → CSS snippets* فعال کنید.

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. مطمئن شوید فایل **`http-client-notes.css`** در فهرست است.
4. آن را روشن کنید (ممکن است نیاز به reload باشد).

> [!warning] در این پوشه `persian-rtl.css` را خاموش نگه دارید
> این vault یک snippet به نام `persian-rtl.css` دارد که `direction: rtl` را اجبار می‌کند. یادداشت‌های نسخهٔ انگلیسی **به انگلیسی** نوشته شده‌اند، پس آن snippet را خاموش بگذارید — وگرنه code blockها، دیاگرام‌های ASCII و جدول‌ها آینه‌ای به نظر می‌رسند.
>
> در نسخهٔ فارسی (`-fa`)، جهت متن از طریق frontmatter (`lang: fa` و `dir: rtl`) و تم RTL خودِ سایت اعمال می‌شود؛ به همین دلیل در این نسخه هم نیازی به snippet `persian-rtl.css` نیست.

## ۲. CSS

snippet کامل در `.obsidian/snippets/http-client-notes.css` است — دو بلوک زیر را ببینید. برای خوانایی این‌جا جدا شده‌اند.

### ۲.۱ Palette، headingها و جدول‌ها

```css
:root {
  --hc-blue: #2f6feb;            /* HttpClient / foundations     */
  --hc-blue-soft: rgba(47, 111, 235, 0.12);
  --hc-teal: #0f8b8d;            /* factory / registration       */
  --hc-green: #2d9d78;           /* pooling / good practice      */
  --hc-purple: #7c5cbf;          /* correlation                  */
  --hc-amber: #d29922;           /* retry / rules                */
  --hc-orange: #d97706;          /* circuit breaker / resilience */
  --hc-rose: #c0392b;            /* danger / socket exhaustion   */
  --hc-slate: #5c6b7a;           /* appendix / meta              */
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered h1 {
  border-bottom: 2px solid var(--hc-blue);
  padding-bottom: 0.25em;
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered h2 {
  padding-left: 0.55em;
  border-left: 3px solid var(--hc-teal);
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered h3 {
  padding-left: 0.5em;
  border-left: 3px solid var(--hc-purple);
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered thead th {
  background: var(--background-secondary);
  border-bottom: 2px solid var(--hc-blue);
  font-weight: 600;
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered tbody tr:nth-child(even) {
  background: var(--background-primary-alt);
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered tbody tr:hover {
  background: var(--background-modifier-hover);
}
```

### ۲.۲ Code، calloutها و navigation

```css
.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered code:not(pre code) {
  background: var(--hc-blue-soft);
  color: var(--text-accent);
  padding: 0.1em 0.35em;
  border-radius: 4px;
  font-size: 0.9em;
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered pre {
  border-left: 3px solid var(--hc-teal);
  border-radius: 6px;
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered pre[class*="language-csharp"],
.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered pre[class*="language-http"],
.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered pre[class*="language-json"],
.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered pre[class*="language-text"] {
  border-left-color: var(--hc-green);
  background: var(--background-secondary-alt);
}

.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="abstract"] { --callout-color: 47, 111, 235;  }
.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="info"]     { --callout-color: 15, 139, 141;  }
.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="tip"]      { --callout-color: 124, 92, 191;  }
.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="example"],
.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="success"]  { --callout-color: 45, 157, 120;  }
.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="warning"],
.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="important"]{ --callout-color: 210, 153, 34;  }
.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="danger"]   { --callout-color: 192, 57, 43;   }
.workspace-leaf-content[data-path^="Http Client"] .callout[data-callout="quote"]    { --callout-color: 92, 107, 122;  }

.workspace-leaf-content[data-path^="Http Client"] a.tag {
  border-radius: 999px;
  padding: 0.1em 0.6em;
  background: var(--background-modifier-hover);
}

.workspace-leaf-content[data-path^="Http Client"] .markdown-rendered p:last-of-type a.internal-link {
  font-weight: 600;
}

@media print {
  .workspace-leaf-content[data-path^="Http Client"] .markdown-rendered pre,
  .workspace-leaf-content[data-path^="Http Client"] .markdown-rendered table { page-break-inside: avoid; }
}
```


## ۳. رنگ‌های استفاده‌شده در این پوشه

| رنگ | بخش | استفاده برای |
| ------ | ------- | -------- |
| 🟪 Blue `#2f6feb` | مبانی · سرصفحه‌های index | client مستقیم، مبانی `HttpClient` |
| 🟩 Teal `#0f8b8d` | Factory و registration | named / typed clientها، `AddHttpClient` |
| 🟦 Purple `#7c5cbf` | Correlation | `X-Correlation-ID`، tracing |
| 🟨 Amber `#d29922` | Lifetime و قواعد | تعداد retry، هشدارهای port exhaustion |
| 🟧 Orange `#d97706` | Resiliency | circuit breaker، fallback |
| 🟥 Rose `#c0392b` | خطر | socket exhaustion، شارژ دوگانه، استفادهٔ نادرست |
| ⬛ Slate `#5c6b7a` | پیوست | style snippet، meta |

## ۴. نوع Calloutهای استفاده‌شده در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | تعریف عیناً از منبع |
| `> [!info]` | تعریف، یا توضیح «چطور کار می‌کند» |
| `> [!important]` | قاعده‌ای که نباید نقض شود |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!example]` | یک نمونهٔ کد |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | یک ریسک production (socket exhaustion، شارژ دوگانه، retry storm) |
| `> [!success]` | گزینهٔ توصیه‌شده و چرایی آن |

## ۵. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Retry Policy            # note title
chapter: 9                     # numeric position in the material
section: Resiliency            # grouping used by the index
tags: [http-client, retry, jitter, polly]
created: 2026-11-15
---
```

> [!tip] نمونهٔ query
> ```dataview
> TABLE chapter, section
> FROM "Http Client"
> WHERE chapter
> SORT chapter ASC
> ```

---

**بازگشت به:** [[00 - Index]]

#http-client/meta
