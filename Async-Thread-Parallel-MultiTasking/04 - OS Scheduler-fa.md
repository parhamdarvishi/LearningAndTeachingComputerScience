---
title: OS Scheduler
lang: fa
dir: rtl
chapter: 4
section: سیستم‌عامل و Scheduling
tags:
  - async
  - scheduler
  - cpu
  - operating-system
created: 2026-11-15
---

> [!abstract] فصل ۰۴ — سیستم‌عامل و Scheduling
> Process → threadها → **OS scheduler**. این یادداشت توضیح می‌دهد که یک process *به‌تنهایی* چه کاری نمی‌تواند انجام دهد، thread چیست، و سیستم‌عامل چطور تصمیم می‌گیرد کدام thread روی کدام **CPU core** اجرا شود.

# ۰۴ — OS Scheduler

## یک process کافی نیست

> [!quote] از منبع — ترجمه از فارسی
> - یک process **فقط** حافظه دارد. **نمی‌تواند** با resourceهای سیستم‌عامل کار کند — و آن resourceها شامل **network socket**ها، **فایل‌ها**، **دستگاه‌ها** و خود **OS** هستند — پس باید بتواند با آن‌ها هم کار کند.
> - آن‌ها هم **resource** هستند.
>
> *(خط منبع به‌خاطر copy/paste راست‌به‌چپ به‌هم‌ریخته است؛ معنای بالا ترجمهٔ مستقیم است: حافظه به‌تنهایی کافی نیست — process به resourceهای سطح OS مثل socketها، فایل‌ها، دستگاه‌ها و خود OS هم نیاز دارد.)*

## Threadها

> [!quote] از منبع — ترجمه از فارسی
> - یک **thread** یک مسیر اجرای کد است.
> - سیستم‌عامل threadها را برای اجرا روی **CPU** زمان‌بندی می‌کند.
> - هر **process** **حداقل یک thread** دارد.
> - و اینجاست که نقش **OS scheduler** وارد می‌شود.

| اصطلاح | تعریف کوتاه |
| ---- | ---------------- |
| **Process** | container: حافظه + handles + حداقل یک thread |
| **Thread** | `=` یک مسیر اجرای کد؛ همان چیزی که CPU واقعاً اجرا می‌کند |
| **OS scheduler** | آن جزء kernel که تصمیم می‌گیرد *کدام* thread *کِی* و روی *کدام* core اجرا شود |

## صحنهٔ scheduling

> [!quote] از منبع — ترجمه از فارسی
> **`OS Scheduler`** — گام‌به‌گام:
> - فرض می‌کنیم کامپیوتر ما **۴ CPU core** دارد.
> - ما **processهای بسیاری** (و در نتیجه threadهای بسیاری) روی آن کامپیوتر داریم.

```text
        OS Scheduler  (the kernel decides, every few milliseconds)

  CORE 0        CORE 1        CORE 2        CORE 3
  ┌──────┐      ┌──────┐      ┌──────┐      ┌──────┐
  │ T1   │      │ T4   │      │ T7   │      │ T2   │
  └──────┘      └──────┘      └──────┘      └──────┘
     ▲             ▲             ▲             ▲
     │             │             │             │
   ┌─┴─────────────┴─────────────┴─────────────┴─┐
   │  run queue of READY threads (far more than 4) │
   └──────────────────────────────────────────────┘

   More runnable threads than cores  ⇒  threads take turns
   (pre-emption / time slicing) — that is CONCURRENCY, not parallelism.
```

> [!info] Time slicing همان parallelism نیست
> با **۴ core** و **۴۰ thread قابل اجرا**، در هر لحظه فقط ۴ thread اجرا می‌شوند. scheduler یک thread در حال اجرا را وقتی time slice آن تمام شود یا وقتی block شود **pre-empt** می‌کند، context آن را ذخیره و به دیگری سوییچ می‌کند. کاربران «همه‌چیز با هم» را می‌بینند؛ سخت‌افزار **context switch**ها را می‌بیند. این دقیقاً همان تمایزی است که در [[01 - Concurrency]] کشیده شده است.
>
> *(یادداشت منبع همچنین دو اسکرین‌شات را جاسازی کرده — یک تصویر **Application / OS** و یک تصویر **Go** — که نشان می‌دهد scheduler گو *بین* application و OS نشسته است. عنوان‌های آن‌ها در [[05 - Go Scheduler]] نگه داشته شده‌اند.)*

> [!warning] پیوند این یادداشت با یادداشت بعد
> یک **syscall** (خواندن از یک socket، نوشتن در یک فایل) می‌تواند یک thread را **block** کند. اگر OS thread مسدود شود، scheduler نمی‌تواند goroutineهای صف‌شده روی آن را اجرا کند — و به همین دلیل Go یک لایهٔ خودش را روی آن اضافه می‌کند: [[05 - Go Scheduler]].

---

**قبلی:** [[03 - Step by Step Understanding of a Process]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - Go Scheduler]]

#async/os
