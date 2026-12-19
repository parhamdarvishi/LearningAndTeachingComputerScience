---
title: Style Snippet
lang: fa
dir: rtl
tags:
  - redis
  - meta
created: 2026-12-19
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت این‌جا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** از قبل خوب رندر می‌شود. این صفحه snippet اختیاری را مستند می‌کند که **palette مربوط به Redis**، calloutهای رنگ‌کدگذاری‌شده، headingهای کارت‌مانند و palette آرام‌تر برای code را اضافه می‌کند.
>
> این یادداشت **فقط documentation است** — **بخشی از ترتیب فصل‌ها نیست**.

# Style Snippet

## ۱. افزودن snippet

> [!tip] از قبل انجام شده
> stylesheet همراه پوشه در **`Redis/_css/redis-notes.css`** است و در `.obsidian/snippets/` به‌عنوان **`redis-notes.css`** ثبت شده است. آن را در *Settings → Appearance → CSS snippets* فعال کنید.
> رنگ‌های صفحه‌ای که می‌خوانید دقیقاً با همین snippet تولید شده‌اند، پس اگر صفحه flat به نظر می‌رسد، snippet خاموش است.

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. فایل **`redis-notes.css`** از قبل آن‌جاست (یا از `Redis/_css/` کپی کنید).
4. snippet را در فهرست فعال کنید.

> [!warning] برای این پوشه `persian-rtl.css` را خاموش نگه دارید
> این vault یک snippet به نام `persian-rtl.css` دارد که `direction: rtl` را اجبار می‌کند. این یادداشت‌ها **به انگلیسی** نوشته شده‌اند، پس آن snippet را غیرفعال بگذارید — وگرنه code blockها، diagramهای ASCII و جدول‌ها آینه‌ای به نظر می‌رسند.

## ۲. رنگ‌های استفاده‌شده در این پوشه

| رنگ | بخش | برای چه |
| ------ | ------- | -------- |
| 🟥 قرمز Redis `#c0392b` | مقدمه و مدل داده | عنوان‌ها، فهرست، سرآغاز فصل‌ها |
| 🟧 نارنجی `#d97706` | Caching | cache aside، lockها، pub/sub، queueها |
| 🟨 کهربایی `#d29922` | کاربردها | sessionها، leaderboardها، rate limitها، autocomplete |
| 🟩 سبز `#2d9d78` | Durability و حافظه | RDB، AOF، `maxmemory`، eviction |
| 🟦 آبی `#1f6feb` | High availability | Sentinel، Cluster، failover |
| 🟪 بنفش `#7c5cbf` | کار با Redis | Lua، client دات‌نت، hashها، setها |
| ⬛ اسلیت `#4c566a` | پیوست | همین صفحه، مطالب منبع |

## ۳. انواع callout در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآغاز فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | قطعهٔ عیناً از منبع (در صورت نیاز ترجمه‌شده) |
| `> [!info]` | یک مفهوم، یا یک نکتهٔ «چطور کار می‌کند» |
| `> [!example]` | یک توالی دستور، اسکریپت، یا نمونهٔ جدول |
| `> [!tip]` | توصیهٔ عملی یا قاعدهٔ سرانگشتی |
| `> [!warning]` | یک pitfall، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | ریسک از‌دست‌دادن داده یا availability |
| `> [!success]` | یک خلاصه یا راهنمای تصمیم |

## ۴. Schema مربوط به frontmatter

هر یادداشت شماره‌دار همان propertyها را استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Data Structures      # عنوان یادداشت
chapter: 2                  # جایگاه عددی در مطالب
section: Data Model         # گروه‌بندی مورد استفادهٔ فهرست
tags: [redis, data-structures, strings, hashes]
created: 2026-11-15
---
```

> [!tip] نمونهٔ query
> ````text
> ```dataview
> TABLE chapter, section
> FROM "Redis"
> WHERE chapter
> SORT chapter ASC
> ```
> ````

## ۵. snippet چه می‌کند

| Selector | اثر |
| -------- | ------ |
| `h1` | خط قرمز Redis زیر عنوان یادداشت |
| `h2` / `h3` / `h4` | spineهای رنگی سمت چپ: زرشکی، نارنجی، بنفش |
| `thead th` | پس‌زمینهٔ ثانویه با border پایینِ قرمز |
| `code` | pill قرمز‌رنگ برای inline code |
| `pre` | spine قرمز سمت چپ؛ blockهای `bash` / `lua` / `csharp` / `yaml` / `text` spine سبز می‌گیرند |
| `.callout[...]` | یک رنگ به‌ازای هر نوع callout (abstract = قرمز، quote = نارنجی، danger = زرشکی، …) |
| `a.tag` | pillهای tag گرد |
| `p:last-of-type a.internal-link` | لینک‌های **Prev / Index / Next** پررنگ |

> [!info] محدوده
> همه‌چیز با `.workspace-leaf-content[data-path^="Redis"]` پیشوند شده، پس snippet **فقط** روی یادداشت‌های داخل پوشهٔ `Redis` اثر می‌گذارد و نمی‌تواند به `Golang`، `Database` یا هیچ پوشهٔ دیگری نشت کند.

## ۶. ساختار پوشه

```text
Redis/
├── 00 - Index.md
├── 01 - Redis References.md
├── 02 - Data Structures.md
├── …
├── 16 - Sets - Unique Members.md
├── Style Snippet.md
├── Redis.md                 ← مطالب خام اصلی (بدون تغییر)
└── _css/
    └── redis-notes.css      ← نسخهٔ منبعِ snippet مربوط به Obsidian
```

---

**بازگشت به:** [[00 - Index]] · **قبلی:** [[16 - Sets - Unique Members]]

#redis/meta
