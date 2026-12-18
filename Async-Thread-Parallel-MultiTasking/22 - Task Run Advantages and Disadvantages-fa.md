---
title: مزایا و معایب Task.Run
lang: fa
dir: rtl
chapter: 22
section: Multitasking با Task
tags:
  - async
  - task
  - task-run
  - interview
created: 2026-11-15
---

> [!abstract] فصل ۲۲ — Multitasking با Task
> **`Task.Run`** ابزار درستی برای کار **CPU-bound** و ابزار نادرستی برای کار **I/O-bound** است. منبع هر دو طرف را در یک پاراگراف بیان می‌کند.

# ۲۲ — مزایا و معایب Task.Run

## سؤال

> [!quote] از منبع
> **مزایا و معایب استفاده از `Task.Run` برای کد ناهمگام در .NET چیست؟**
>
> `Task.Run` برای سپردن کار به یک thread background مفید است، به‌ویژه taskهای **CPU-bound**. multithreading را ساده می‌کند اما برای taskهای **I/O-bound** یا وقتی کنترل دقیق روی threadها لازم است **ایده‌آل نیست**. استفاده از `Task.Run` برای عملیات I/O-bound می‌تواند به **استفادهٔ بی‌مورد از thread pool** منجر شود.

## مزایا

| مزیت | چرا |
| --------- | --- |
| caller را پاسخ‌گو نگه می‌دارد | کار سنگین را از thread UI / request بیرون می‌برد |
| بدون مدیریت دستی thread | pool threadها را می‌سازد، دوباره استفاده می‌کند و بازنشسته می‌کند |
| قابل ترکیب (composable) | یک `Task` برمی‌گرداند → `await`، `WhenAll`، `WhenAny` کار می‌کنند |
| exceptionها گرفته می‌شوند | یک `try { await … } catch` همه را مدیریت می‌کند |
| لغو (cancellation) | `Task.Run(work, ct)` به `CancellationToken` احترام می‌گذارد |

## معایب

| عیب | چرا |
| ------------ | --- |
| برای I/O اشتباه است | pool thread به‌جای آزاد شدن، **منتظر می‌ماند** |
| بدون کنترل thread | بدون اولویت، بدون affinity، بدون thread اختصاصی |
| گرسنگی pool | بسیاری از `Task.Run`های blocking، requestهای دیگر را starve می‌کنند |
| از دست رفتن context | HTTP context / `SynchronizationContext` حمل نمی‌شوند |
| سرعت جادویی نیست | `Task.Run`های موازی فقط **روی coreها** کمک می‌کنند |

```csharp
// ✅ CPU-bound: Task.Run earns its keep
var hash = await Task.Run(() => ComputeExpensiveHash(fileBytes));

// ❌ I/O-bound: this parks a pool thread to do nothing
var json = await Task.Run(() => File.ReadAllText(path));

// ✅ I/O-bound: asynchronous all the way — no thread is consumed
var json2 = await File.ReadAllTextAsync(path);
```

> [!warning] مارپیچ مرگ thread pool
> هر `Task.Run` مسدودشده یک pool thread را اشغال می‌کند. وقتی pool پر است، runtime threadهای جدید را **کند** تزریق می‌کند (به‌طور پیش‌فرض حدود یکی در هر ۵۰۰ms). زیر بار این یک پاسخ ۵۰ms را به چند ثانیه تبدیل می‌کند. این رایج‌ترین حادثهٔ production ناشی از استفادهٔ نادرست `Task.Run` است.

> [!info] چه وقت `Task.Run` جواب است
> ۱. کار **CPU-bound** که نباید caller را block کند.
> ۲. سپردن یک API **sync** که همتای async ندارد.
> ۳. اجرای چند قطعهٔ CPU-bound به‌صورت موازی (`Task.WhenAll` از `Task.Run`ها).
>
> وقتی هیچ‌کدام درست نیست، متد async را مستقیم `await` کنید. با [[23 - Thread Sleep vs Task Delay]] و دسته‌بندی در [[08 - IO Bound vs CPU Bound]] مقایسه کنید.

---

**قبلی:** [[21 - Multithreading in .NET and the Task Class]] · **فهرست:** [[00 - Index]] · **بعدی:** [[23 - Thread Sleep vs Task Delay]]

#async/tasks
