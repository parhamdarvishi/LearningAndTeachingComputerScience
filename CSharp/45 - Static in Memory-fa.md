---
title: Static در حافظه
lang: fa
dir: rtl
chapter: 45
section: Runtime، حافظه و مصاحبه
tags:
  - csharp
  - static
  - memory
created: 2026-11-14
---

> [!abstract] فصل ۴۵ — Runtime، حافظه و مصاحبه
> چرا کلاس‌های static لازم‌اند، اعضای static **کجا** زندگی می‌کنند، و استدلال **performance** برای آن‌ها.

# ۴۵ — Static در حافظه

ترجمه از منبع فارسی:

> [!info] چرا به کلاس static نیاز داریم؟
> یک کلاس static **بی‌حالت (stateless)** است: طبق تعریف، قرار نیست رفتار خودش را داشته باشد. همان‌طور که گفتیم، یک کلاس static **خودمختار و مستقل** است — **هیچ وابستگی** به objectهای دیگر ندارد. بنابراین **بهترین جا برای تعریف متدهای کمکی** که توسط اعضای دیگر استفاده می‌شوند، یک کلاس static است.

> [!quote] استدلال performance
> در یک application، **متدهای کمکی مکرراً صدا زده می‌شوند** و باید **به‌سرعت در دسترس باشند**. حذف دست‌کم یک گام — **ساختن یک نمونه از کلاس** — در اینجا **کارآمدی** را بهتر می‌کند.

## دادهٔ static کجا زندگی می‌کند

```text
  ┌────────────────────────── Application Domain ──────────────────────────┐
  │                                                                        │
  │  ┌── High-Frequency Heap ──┐   ┌─────────── Loader Heap ───────────┐  │
  │  │  Gen 0 objects          │   │  type metadata (System.Type)      │  │
  │  │  Gen 1 / Gen 2 objects  │   │  method tables (JIT code, vtables)│  │
  │  └─────────────────────────┘   │  STATIC FIELDS (per closed type)  │  │
  │                                └───────────────────────────────────┘  │
  └────────────────────────────────────────────────────────────────────────┘
```

| حافظه | نگه‌دارندهٔ | طول عمر |
| ------- | ----- | -------- |
| **Stack** | متغیرهای محلی، پارامترها | فراخوانی متد |
| **Managed heap (Gen 0/1/2)** | objectهای `new` (reference typeها) | تا جمع‌آوری |
| **Loader heap** | metadata نوع، method tableها، **fieldهای static** | تا unload شدن load context |
| **AppDomain / AssemblyLoadContext** | staticهای نوع‌های بارگذاری‌شده در آن | تا وقتی context زنده است |

> [!warning] fieldهای static و garbage collector
> - یک **field static یک GC root است**: هرچه به آن ارجاع دهد **هرگز جمع‌آوری نمی‌شود** تا وقتی نوع بارگذاری‌شده است — یک الگوی کلاسیک **memory-leak** (cacheهای `static List<T>`، اشتراک‌های event static).
> - **State static بین همهٔ threadها مشترک است** — نوشتن‌ها به همگام‌سازی نیاز دارند ([[40 - Lock, Covariance and Contravariance#Lock|lock]]).
> - staticها **به ازای هر assembly load context** هستند؛ در ASP.NET Core / pluginها، بارگذاری دوبارهٔ یک context staticهای تازه می‌دهد — به همین دلیل cache کردن در staticها می‌تواند غیرمنتظره رفتار کند.

> [!tip] کلاس static در برابر کلاس instance
> | نیاز | استفاده |
> | ---- | --- |
> | تابع‌های محض / کمکی / constantها | **کلاس static** |
> | هر state به ازای هر object | کلاس معمولی |
> | testability با mocking | کلاس معمولی + interface |
>
> کلاس‌های static سریع‌ترین برای صدا زدن‌اند، اما **سخت‌ترین برای mock کردن**. در C# مدرن، سازش معمول یک wrapper static کوچک روی یک سرویس injectable است.

> [!info] مرتبط
> [[16 - Static]] · [[18 - Static Constructors]] · [[23 - Partial, Sealed and Static Classes]]

---

**قبلی:** [[44 - Interview Questions]] · **بعدی:** [[46 - Style Snippet]]

#csharp/static
