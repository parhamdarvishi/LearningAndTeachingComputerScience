---
title: گام‌به‌گام درک یک Process
lang: fa
dir: rtl
chapter: 3
section: سیستم‌عامل و Scheduling
tags:
  - async
  - process
  - operating-system
created: 2026-11-15
---

> [!abstract] فصل ۰۳ — سیستم‌عامل و Scheduling
> اولین مورد از دو اسلاید **گام‌به‌گام**: سیستم‌عامل چه چیزی به یک process می‌دهد، چرا یک process **بیش از حافظه** است، و چرا برای اینکه واقعاً اجرا شود به **threadها** نیاز دارد.

# ۰۳ — گام‌به‌گام درک یک Process

## گام ۱ — سیستم‌عامل برای شما یک process می‌سازد

> [!quote] از منبع — ترجمه از فارسی
> وقتی یک application را اجرا می‌کنید — مثلاً **VS Code** یا **Chrome**، یا یک برنامهٔ **Go** — سیستم‌عامل برای آن **یک process می‌سازد**.
>
> - می‌توانید process را مثل یک **container / جعبه** در نظر بگیرید: هر resourceی که برنامه نیاز دارد **داخل آن** مدیریت می‌شود.
> - برای مثال: **Memory**، **handles** و **threads**.

```text
 you press Run
       │
       ▼
 ┌────────────── OS ──────────────┐
 │  create process                │
 │    ├── reserve address space   │
 │    ├── load the executable     │
 │    ├── build handle table      │
 │    └── start the main thread   │
 └───────────────┬────────────────┘
                 ▼
           Process (container)
```

## گام ۲ — حافظه دو بخش دارد

> [!quote] از منبع — ترجمه از فارسی
> در حافظه **دو بخش** داریم: یکی برای **code** و یکی برای **data**.

| ناحیه | چه چیزی نگه می‌دارد | محتوای معمول |
| ------ | ----- | ---------------- |
| **Code** | دستورات | بدنهٔ متدهای کامپایل‌شده، مشترک و فقط‌خواندنی |
| **Data** | هر چیزی که کد روی آن کار می‌کند | globalها، constantها، heap، stackها |

> [!info] چرا این تقسیم‌بندی در یادداشت concurrency آمده است
> ناحیهٔ **code** مشترک و فقط‌خواندنی است، و به همین دلیل چند thread می‌توانند *همان* متد را هم‌زمان اجرا کنند بدون کپی کردن آن. ناحیهٔ **data** جایی است که خطر در آن زندگی می‌کند: دو thread که به یک heap object واحد دست می‌زنند، دقیقاً همان race condition توصیف‌شده در [[24 - Thread Safety and Race Conditions]] است.

> [!tip] زنجیره را ادامه دهید
> یک process با حافظه اما بدون thread کاری نمی‌کند. یادداشت بعد دو قطعهٔ گمشده — **threadها** و **OS scheduler** — را اضافه می‌کند: [[04 - OS Scheduler]].

---

**قبلی:** [[02 - Process]] · **فهرست:** [[00 - Index]] · **بعدی:** [[04 - OS Scheduler]]

#async/os
