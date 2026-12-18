---
title: Style Snippet
lang: fa
dir: rtl
chapter: 27
section: Appendix
tags:
  - async
  - meta
  - styling
created: 2026-11-15
---

> [!abstract] Appendix — Style Snippet
> استایل‌دهی **اختیاری** برای پوشهٔ `Async-Thread-Parallel-MultiTasking`. همه‌چیز اینجا **بدون** CSS هم خوب رندر می‌شود — تم پیش‌فرض Obsidian، calloutها و جدول‌ها از قبل خوب به نظر می‌رسند. این را فقط اگر رنگ اضافه می‌خواهید استفاده کنید.

# ۲۷ — Style Snippet

## ۱. افزودن snippet

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا پوشهٔ snippets (`.obsidian/snippets`) باز شود.
3. این فایل دوبار با این پوشه عرضه شده:
   - **`Async-Thread-Parallel-MultiTasking/_css/async-thread-notes.css`** — نسخه‌ای که همراه یادداشت‌هاست،
   - **`.obsidian/snippets/async-thread-notes.css`** — نسخهٔ ثبت‌شده که Obsidian می‌خواند.
4. **`async-thread-notes`** را در فهرست **فعال** کنید (روشنش کنید).

> [!info] محدود به پوشه — نمی‌تواند نشت کند
> هر selector با `[data-path^="Async-Thread-Parallel-MultiTasking"]` شروع می‌شود، پس stylesheet **نمی‌تواند** روی پوشه‌های دیگر vault (`Golang`، `CSharp`، `Architecture`، `Database`، …) اثر بگذارد.

> [!warning] در این پوشه `persian-rtl.css` را خاموش نگه دارید
> این یادداشت‌ها **به انگلیسی** نوشته شده‌اند. snippet به نام `persian-rtl.css` در این vault، `direction: rtl` را روی هر یادداشت اجبار می‌کند، که code blockها، دیاگرام‌های ASCII و جدول‌ها را آینه‌ای (mirrored) می‌کند. آن را خاموش بگذارید.
>
> در نسخهٔ فارسی (`-fa`)، جهت متن از طریق frontmatter (`lang: fa` و `dir: rtl`) و تم RTL خودِ سایت اعمال می‌شود؛ به همین دلیل در این نسخه هم نیازی به snippet `persian-rtl.css` نیست.

## ۲. snippet چه کاری می‌کند

| عنصر | استایل |
| ------- | ------- |
| `h1` | خط زیر violet — خط برند این پوشه |
| `h2` | ستون چپ آبی |
| `h3` / `h4` | ستون چپ teal / سبز |
| `table` | فونت آرام‌تر، خط سرآیند violet، ردیف‌های زبرا، hover |
| `mark` (هایلایت‌ها) | کهربایی ملایم — برای جمله‌های کلیدی استفاده می‌شود |
| `code` درون‌خطی | ته‌رنگ violet، رنگ accent |
| `pre` | نوار teal برای بلوک‌های `csharp` / `text` / `console` / `json` |
| calloutها | رنگ‌بندی‌شده بر اساس نوع (پایین را ببینید) |
| `a.tag` | شکل pill |

## ۳. رنگ‌های استفاده‌شده در این پوشه

| رنگ | بخش | استفاده برای |
| ------ | ------- | -------- |
| 🟪 Violet `#68217a` | مبانی | concurrency، process — رنگ برند .NET |
| 🟦 Blue `#1f6feb` | سیستم‌عامل و scheduling | ستون‌های `h2`، تعریف‌ها، مدل `G-M-P` |
| 🟩 Green `#2d9d78` | دسته‌بندی بار کاری | I/O در برابر CPU، مثال‌ها و موفقیت‌ها |
| 🟨 Amber `#d29922` | Threadها | **warningها** — اولویت‌ها، `async void`، `[ThreadStatic]` |
| 🟧 Orange `#d97706` | ناهمگامی در C# | `> [!quote]` — جمله‌های خود منبع |
| 🟥 Red `#c0392b` | همگام‌سازی | **danger** — deadlockها، `Thread.Abort`، قواعد `ValueTask` |

## ۴. نوع Calloutهای استفاده‌شده در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآیند فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | متن عیناً از منبع (در صورت نیاز ترجمه‌شده) |
| `> [!info]` | تعریف، یا یک توضیح «چطور کار می‌کند» |
| `> [!example]` | یک نمونهٔ کد، جدول یا تمرین |
| `> [!tip]` | توصیهٔ عملی یا یک rule of thumb |
| `> [!warning]` | یک تله، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | یک ریسک درستی، performance یا خرابی داده |
| `> [!success]` | یک مرور یا راهنمای تصمیم |

## ۵. Frontmatter schema

هر یادداشت شماره‌دار از همان propertyها استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Async Await in CSharp      # note title
chapter: 17                       # numeric position in the material
section: Asynchrony in CSharp     # grouping used by the index
tags: [async, await, csharp]
created: 2026-11-15
---
```

> [!tip] نمونهٔ query
> ```dataview
> TABLE chapter, section
> FROM "Async-Thread-Parallel-MultiTasking"
> WHERE chapter
> SORT chapter ASC
> ```

## ۶. CSS

stylesheet کامل **`_css/async-thread-notes.css`** در این پوشه است (حدود ۱۶۰ خط، با comment توضیحی). برای خودبسنده بودن appendix اینجا بازتولید شده است.

> [!note] خواندن فایل
> `_css/async-thread-notes.css` را در file explorer باز کنید (یا نسخهٔ یکسان در `.obsidian/snippets` را). نکات اصلی این‌ها هستند:
>
> ```css
> /* scope: this folder only */
> .workspace-leaf-content[data-path^="Async-Thread-Parallel-MultiTasking"] .markdown-rendered h2 {
>   padding-left: 0.55em;
>   border-left: 3px solid var(--atp-blue);
> }
>
> /* key sentences */
> .workspace-leaf-content[data-path^="Async-Thread-Parallel-MultiTasking"] .markdown-rendered mark {
>   background: var(--atp-amber-soft);
>   border-radius: 3px;
> }
>
> /* code blocks: teal bar for C# and diagrams */
> .workspace-leaf-content[data-path^="Async-Thread-Parallel-MultiTasking"] .markdown-rendered pre[class*="language-csharp"],
> .workspace-leaf-content[data-path^="Async-Thread-Parallel-MultiTasking"] .markdown-rendered pre[class*="language-text"] {
>   border-left-color: var(--atp-teal);
>   background: var(--background-secondary-alt);
> }
> ```

---

**قبلی:** [[26 - Deadlocks and SpinLock]] · **فهرست:** [[00 - Index]]

#async/meta
