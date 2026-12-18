---
title: Applicationهای CPU-Bound
lang: fa
dir: rtl
chapter: 9
section: دسته‌بندی بار کاری
tags:
  - async
  - cpu-bound
  - parallelism
created: 2026-11-15
---

> [!abstract] فصل ۰۹ — دسته‌بندی بار کاری
> یک **application CPU-bound** بیشتر وقتش را صرف **محاسبه** می‌کند — و این دقیقاً همان بار کاری است که <mark>coreهای بیشتر به throughput بیشتر تبدیل می‌شوند</mark>.

# ۰۹ — Applicationهای CPU-Bound

## تعریف

> [!quote] از منبع
> یک **application CPU-bound** بیشتر وقتش را صرف انجام محاسبات با processor می‌کند.
>
> - محاسبات ریاضی
> - encode کردن ویدیو
> - پردازش تصویر
> - آموزش مدل machine learning
> - رمزنگاری / hashing
> - محاسبات روی دادهٔ بزرگ
>
> Parallelism / چند core پردازنده اغلب برای applicationهای CPU-bound مفید است.

## خواندن فهرست

| مثال | چرا CPU-bound است |
| ------- | ------------------- |
| محاسبات ریاضی | حساب محض — هیچ سیستم خارجی برای انتظار نیست |
| encode ویدیو | تبدیل هر فریم: میلیاردها عملیات قطعی |
| پردازش تصویر | filterهای پیکسل‌به‌پیکسل روی میلیون‌ها پیکسل |
| آموزش مدل ML | ضرب ماتریسی، تکرارشده برای ساعت‌ها |
| رمزنگاری / hashing | هدف الگوریتم همین است که سیکل‌های CPU را بسوزاند |
| محاسبات دادهٔ بزرگ | تجمیع روی مجموعه‌های عظیم درون حافظه |

## «مفید» در اینجا یعنی چه

```text
  1 core    ████████████████████████████████  40 s
  4 cores   ██████████                      10 s   ← near-linear speed-up
  8 cores   █████                           5 s
```

> [!tip] ابزار درست
> برای این کارها **`Task.Run`** را می‌خواهید تا کار را از thread صداکننده خارج کند، و **`Parallel.For` / `Parallel.ForEach` / PLINQ** یا `Task.WhenAll` تا آن را روی coreها پخش کند. `async` / `await` به‌تنهایی کمکی نمی‌کند: چیزی برای انتظار نیست، پس thread به‌هرحال مشغول می‌ماند.

```csharp
// CPU-bound: parallelise across cores
var results = await Task.WhenAll(
    Enumerable.Range(0, Environment.ProcessorCount)
              .Select(i => Task.Run(() => ComputeHeavyChunk(i))));
```

```csharp
// I/O-bound: never wrap in Task.Run — await it directly
var json = await httpClient.GetStringAsync(url);
```

> [!warning] دو مدل را قاطی نکنید
> - گذاشتن کار **CPU-bound** روی threadی که *کارش* پاسخ‌گو ماندن است (یک UI thread) مشروع است — `Task.Run` برای همین است.
> - گذاشتن کار **I/O-bound** داخل `Task.Run` مشروع نیست: یک pool thread را می‌سوزاند تا *منتظر بماند*. ببینید [[22 - Task Run Advantages and Disadvantages]] و [[23 - Thread Sleep vs Task Delay]].

> [!info] بازگشت به یادداشت قبل
> جدول مقایسه در [[08 - IO Bound vs CPU Bound]] است؛ مفهوم تقسیم کار در [[07 - Parallel Processing]].

---

**قبلی:** [[08 - IO Bound vs CPU Bound]] · **فهرست:** [[00 - Index]] · **بعدی:** [[10 - What is a Thread]]

#async/workloads
