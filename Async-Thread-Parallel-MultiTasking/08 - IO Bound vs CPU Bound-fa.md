---
title: IO Bound در برابر CPU Bound
lang: fa
dir: rtl
chapter: 8
section: دسته‌بندی بار کاری
tags:
  - async
  - io-bound
  - cpu-bound
  - performance
created: 2026-11-15
---

> [!abstract] فصل ۰۸ — دسته‌بندی بار کاری
> پیش از انتخاب ابزار concurrency، کار را دسته‌بندی کنید: آیا **در حال انتظار** است (I/O-bound) یا **در حال محاسبه** (CPU-bound)؟ پاسخ تعیین می‌کند که به **async** نیاز دارید یا **parallelism**.

# ۰۸ — IO Bound در برابر CPU Bound

## تمایز

> [!quote] از منبع
> **I/O** — انتظار برای **network call**ها، **queryهای پایگاه داده**، یا **عملیات فایل**.
>
> **CPU** — **پردازش داده**، **رمزنگاری**، یا **پردازش تصویر**.

| | **I/O-bound** | **CPU-bound** |
| --- | --- | --- |
| زمان کجا می‌رود | **انتظار** برای چیز دیگری | **اجرای** دستورات |
| thread در حین انتظار | بیکار — مسدود یا معلق | ۱۰۰٪ مشغول |
| بهترین ابزار | **async / await** (concurrency) | **parallelism** روی coreها |
| coreهای بیشتر کمک می‌کنند؟ | به‌سختی | **بله**، تقریباً خطی |
| مثال‌های .NET | `HttpClient.GetStringAsync`، `File.ReadAllTextAsync`، queryهای EF Core | hashing، فشرده‌سازی، filterهای تصویر، آموزش ML |

## یک application I/O-bound چیست

> [!quote] از منبع
> یک **application I/O-bound** بیشتر وقتش را صرف **انتظار** برای عملیات ورودی/خروجی می‌کند، مثل درخواست‌های شبکه، queryهای پایگاه داده، یا عملیات فایل.
>
> - web server در انتظار پاسخ‌های API
> - application در حال query به پایگاه داده
> - خواندن/نوشتن فایل‌های بزرگ
> - ارسال ایمیل
> - آپلود/دانلود فایل از ذخیره‌سازی ابری
>
> برنامه‌نویسی هم‌زمان/async اغلب برای applicationهای I/O-bound مفید است.

```text
  I/O-bound timeline (one request)
  ─────────────────────────────────────────────────────────────►
  CPU ██░░░░░░░░░░░░░░░░░░░░░░░░██░░░░░░░░░░░░░░░░░░░░░░████
        request sent          response arrives        serialize
        (thread is FREE here — async releases it)
```

> [!warning] رایج‌ترین اشتباه
> بسته‌بندی یک عملیات **I/O-bound** در `Task.Run` آن را سریع‌تر نمی‌کند — فقط یک thread pool thread دوم را **block** می‌کند در حین اینکه اولی منتظر است. ببینید [[22 - Task Run Advantages and Disadvantages]].

> [!info] بعدی
> تصویر آینه‌ای — application **CPU-bound** — یادداشت بعد است: [[09 - CPU-Bound Applications]].

---

**قبلی:** [[07 - Parallel Processing]] · **فهرست:** [[00 - Index]] · **بعدی:** [[09 - CPU-Bound Applications]]

#async/workloads
