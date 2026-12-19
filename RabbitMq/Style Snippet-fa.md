---
title: Style Snippet
lang: fa
dir: rtl
tags:
  - rabbitmq
  - meta
created: 2026-12-19
---

> [!abstract] استایل‌دهی اختیاری برای این پوشه
> هر یادداشت این‌جا با **تم پیش‌فرض Obsidian، calloutها و جدول‌ها** از قبل خوب رندر می‌شود. این صفحه snippet اختیاری را مستند می‌کند که **palette مربوط به RabbitMQ**، calloutهای رنگ‌کدگذاری‌شده، headingهای کارت‌مانند و palette آرام‌تر برای code را اضافه می‌کند.
>
> این یادداشت **فقط documentation است** — **بخشی از ترتیب فصل‌ها نیست**.

# Style Snippet

## ۱. افزودن snippet

> [!tip] از قبل انجام شده
> stylesheet همراه پوشه در **`RabbitMq/_css/rabbitmq-notes.css`** است و در `.obsidian/snippets/` به‌عنوان **`rabbitmq-notes.css`** ثبت و در `appearance.json` فعال شده است. اگر صفحه flat به نظر می‌رسد، آن را در *Settings → Appearance → CSS snippets* فعال کنید.
> رنگ‌های صفحه‌ای که می‌خوانید دقیقاً با همین snippet تولید شده‌اند.

1. **Settings → Appearance → CSS snippets** را باز کنید.
2. روی آیکون folder کلیک کنید تا `.obsidian/snippets` باز شود.
3. فایل **`rabbitmq-notes.css`** از قبل آن‌جاست (یا از `RabbitMq/_css/` کپی کنید).
4. snippet را در فهرست فعال کنید.

> [!warning] برای این پوشه `persian-rtl.css` را خاموش نگه دارید
> این vault یک snippet به نام `persian-rtl.css` دارد که `direction: rtl` را اجبار می‌کند. این یادداشت‌ها **به انگلیسی** نوشته شده‌اند، پس آن snippet را غیرفعال بگذارید — وگرنه code blockها، diagramهای ASCII و جدول‌ها آینه‌ای به نظر می‌رسند.

## ۲. رنگ‌های استفاده‌شده در این پوشه

| رنگ | بخش | برای چه |
| ------ | ------- | -------- |
| 🟧 نارنجی RabbitMQ `#ff6600` | عنوان، فهرست، همهٔ `h1`/`h2` | رنگ برند، calloutهای abstract |
| 🟨 کهربایی `#d29922` | تاریخچه، warningها | timeline، pitfalls |
| 🟦 آبی `#1f6feb` | RabbitMQ و AMQP، مفاهیم | پروتکل، `h3`، calloutهای info |
| 🩵 آسمانی `#0db7ed` | درون broker، CLI | diagramها و خروجی دستورها |
| 🟪 بنفش `#7c5cbf` | MassTransit، middleware | `h4`، calloutهای tip |
| 🟩 سبز `#2d9d78` | مثال‌ها، خلاصه‌ها | calloutهای success، code spineها |
| 🩶 فیروزه‌ای `#0f8b8d` | queueها، bindingها، DLQ | calloutهای quote |
| 🟥 زرشکی `#d63031` | danger | ریسک‌های از‌دست‌دادن داده و availability |
| 🟥 قرمز `#c0392b` | ردها، lock-in | سناریوهای failure |
| ⬛ اسلیت `#4c566a` | پیوست | همین صفحه |

## ۳. انواع callout در این یادداشت‌ها

| Callout | معنا در این یادداشت‌ها |
| ------- | ---------------------- |
| `> [!abstract]` | سرآغاز فصل — بخش و خلاصهٔ یک‌خطی |
| `> [!quote]` | قطعهٔ عیناً از منبع (در صورت نیاز ترجمه‌شده) |
| `> [!info]` | یک مفهوم، یا یک نکتهٔ «چطور کار می‌کند» |
| `> [!example]` | یک command، config یا نمونهٔ جدول (همچنین ` ```bash ` / ` ```csharp `) |
| `> [!tip]` | توصیهٔ عملی یا قاعدهٔ سرانگشتی |
| `> [!question]` | یک سؤال باز که منبع مطرح کرده |
| `> [!warning]` | یک pitfall، یا چیزی که راحت اشتباه می‌شود |
| `> [!danger]` | از‌دست‌دادن داده یا انداختن بی‌صدای پیام |
| `> [!success]` | یک خلاصه یا راهنمای تصمیم |


## ۴. Schema مربوط به frontmatter

هر یادداشت شماره‌دار همان propertyها را استفاده می‌کند، تا queryهای Dataview / Bases کار کنند:

```yaml
---
title: Exchange Types          # عنوان یادداشت
chapter: 9                     # جایگاه عددی در مطالب
section: Messaging Model       # گروه‌بندی مورد استفادهٔ فهرست
tags: [rabbitmq, exchanges, direct, fanout, topic, headers]
created: 2026-11-15
---
```

> [!tip] نمونهٔ query
> ````text
> ```dataview
> TABLE chapter, section
> FROM "RabbitMq"
> WHERE chapter
> SORT chapter ASC
> ```
> ````

## ۵. snippet چه می‌کند

| Selector | اثر |
| -------- | ------ |
| `h1` | خط نارنجی زیر عنوان یادداشت |
| `h2` / `h3` / `h4` | spineهای رنگی سمت چپ: نارنجی، آبی، بنفش |
| `thead th` | پس‌زمینهٔ ثانویه با border پایینِ نارنجی |
| `code` | pill نارنجی‌رنگ برای inline code |
| `pre` | spine نارنجی سمت چپ؛ blockهای `bash` / `csharp` / `json` / `yaml` / `text` spine سبز می‌گیرند |
| `.callout[...]` | یک رنگ به‌ازای هر نوع callout (abstract = نارنجی، quote = فیروزه‌ای، danger = زرشکی، …) |
| `a.tag` | pillهای tag گرد |
| `p:last-of-type a.internal-link` | لینک‌های **Prev / Index / Next** پررنگ |

> [!info] محدوده
> همه‌چیز با `.workspace-leaf-content[data-path^="RabbitMq"]` پیشوند شده، پس snippet **فقط** روی یادداشت‌های داخل پوشهٔ `RabbitMq` اثر می‌گذارد و نمی‌تواند به `Redis`، `Docker` یا هیچ پوشهٔ دیگری نشت کند.

## ۶. ساختار پوشه

```text
RabbitMq/
├── 00 - Index.md
├── 01 - Why Messaging - The Scenario.md
├── 02 - History of Messaging Systems.md
├── 03 - What is RabbitMQ and AMQP.md
├── 04 - Kafka vs RabbitMQ.md
├── 05 - How RabbitMQ Works.md
├── 06 - Install RabbitMQ with Docker.md
├── 07 - Enable the Management Plugin.md
├── 08 - Sending Messages - Queues and Exchanges.md
├── 09 - Exchange Types.md
├── 10 - Exchange Configuration.md
├── 11 - Queues and Bindings.md
├── 12 - Rabbit Client Package - Connections and Channels.md
├── 13 - MassTransit.md
├── 14 - Filters and Middleware - Throttling.md
├── 15 - Push vs Pull Model.md
├── 16 - Debouncing, Load Shedding and Backpressure.md
├── 17 - Dead Letter Queue and DLX.md
├── Style Snippet.md              ← همین صفحه
├── RabbitMQ.md                   ← مطالب خام اصلی (بدون تغییر)
└── _css/
    └── rabbitmq-notes.css        ← نسخهٔ منبعِ snippet مربوط به Obsidian
```

---

**بازگشت به:** [[00 - Index]] · **قبلی:** [[17 - Dead Letter Queue and DLX]]

#rabbitmq/meta
