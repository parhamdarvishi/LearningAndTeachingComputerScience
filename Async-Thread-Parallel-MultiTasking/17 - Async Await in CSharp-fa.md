---
title: Async Await در C#
lang: fa
dir: rtl
chapter: 17
section: ناهمگامی در C#
tags:
  - async
  - await
  - csharp
created: 2026-11-15
---

> [!abstract] فصل ۱۷ — ناهمگامی در C#
> **`async` / `await`** در **C# 5.0** آمد. به کد شما اجازه می‌دهد **بدون block کردن thread صداکننده concurrent باشد** — thread در حین انتظار آزاد می‌شود، به‌جای اینکه پارک شود.

# ۱۷ — Async Await در C#

## خاستگاه

> [!quote] از منبع
> **Async/Await در C#** — معرفی‌شده در **C# 5.0**.
>
> **برنامه‌نویسی ناهمگام (asynchronous)** یک تکنیک برنامه‌نویسی است که به کد اجازه می‌دهد **بدون block کردن اجرای thread صداکننده** به‌صورت هم‌زمان اجرا شود.

## از نظر مکانیکی چه معنایی دارد

```text
  Synchronous call                        Asynchronous call

  caller ──► LongProcess()                caller ──► LongProcess()  (returns a Task)
             │                                        │
             │  thread BLOCKED 4 s                    │  thread RELEASED
             │  (nobody else can use it)              │  └── goes back to the pool
             │                                        │
             ◄── returns                             ◄── returns immediately
                                                      later: continuation resumes
```

> [!info] `async` یک thread نمی‌سازد
> `async` یک متد را به‌عنوان یک **state machine** علامت می‌زند (کامپایلر بازنویسی‌اش می‌کند). `await` آن state machine را **معلق** می‌کند و **thread جاری را** به caller / pool **برمی‌گرداند**. به همین دلیل async دربارهٔ **scalability** است (threadهای کمتری منتظر می‌مانند) و نه دربارهٔ «سرعت بیشتر». برای نمای سطح کامپایلر ببینید [[CSharp/31 - async await and foreach Internals|async await and foreach Internals]].

| | **Sync** | **Async** |
| --- | --- | --- |
| thread در حین انتظار | **مسدود** | **آزاد** |
| هزینهٔ ۱۰۰۰ انتظار هم‌زمان | ~۱۰۰۰ thread | ~چند thread |
| نوع برگشتی | `void` / `T` | `Task` / `Task<T>` / `ValueTask` |
| خطاها | مستقیم throw می‌شوند | در `Task` ذخیره و در `await` دوباره throw می‌شوند |

> [!tip] یک قاعده
> **async تا انتها.** قاطی کردن `.Result` / `.Wait()` در بالای یک زنجیرهٔ async یک thread را block می‌کند و می‌تواند deadlock بدهد — ببینید [[24 - Thread Safety and Race Conditions]] برای سمت shared state و [[18 - Asynchronous Program Example]] برای مقایسهٔ قابل اجرا.

---

**قبلی:** [[16 - Thread-Local Variables]] · **فهرست:** [[00 - Index]] · **بعدی:** [[18 - Asynchronous Program Example]]

#async/async-await
