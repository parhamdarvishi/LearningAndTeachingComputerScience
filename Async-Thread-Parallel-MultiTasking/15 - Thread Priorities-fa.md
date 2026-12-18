---
title: اولویت Threadها
lang: fa
dir: rtl
chapter: 15
section: Threadها
tags:
  - async
  - thread
  - scheduler
  - interview
created: 2026-11-15
---

> [!abstract] فصل ۱۵ — Threadها
> `ThreadPriority` یک **اشاره (hint)** به OS scheduler است — هرگز یک تضمین. پنج مقدار و، مهم‌تر از آن، محدودیت‌هایشان.

# ۱۵ — اولویت Threadها

## سؤال

> [!quote] از منبع
> **اولویت threadها در .NET چیست و چطور استفاده می‌شوند؟**
>
> اولویت threadها در .NET برای تأثیرگذاری بر ترتیبی که سیستم‌عامل threadها را برای اجرا زمان‌بندی می‌کند استفاده می‌شوند. enum `ThreadPriority` مقادیری مثل `Lowest`، `BelowNormal`، `Normal`، `AboveNormal` و `Highest` دارد. مهم است بدانید که اولویت threadها **ترتیب اجرای دقیق را تضمین نمی‌کنند**.

## enum

| مقدار | معنای معمول | مناسب برای |
| ----- | --------------- | -------- |
| `Highest` | اول من را زمان‌بندی کن | نادر — کار کوتاه و latency-حیاتی |
| `AboveNormal` | کمی ترجیح‌داده‌شده | کمک‌کننده‌های پاسخ‌گویی UI |
| `Normal` | پیش‌فرض | تقریباً همه‌چیز |
| `BelowNormal` | به دیگران جا بده | کار batch / housekeeping |
| `Lowest` | آخر من را زمان‌بندی کن | logging، telemetry، پاک‌سازی |

```csharp
var t = new Thread(ProcessQueue) { Priority = ThreadPriority.BelowNormal };
t.Start();
```

> [!warning] چرا اولویت ابزار ضعیفی است
> - **OS مالک زمان‌بندی واقعی است.** Windows پنج مقدار را روی priority classهای خودش نگاشت می‌کند؛ روی سیستم‌عامل‌های دیگر اثرش می‌تواند کم‌رنگ یا نادیده گرفته شود. روی .NET Core / .NET 5+ حتی نمی‌توانید بدون احتیاط از `Highest` روی threadهای **pool** استفاده کنید — و `Task` اصلاً property اولویت **ندارد**.
> - **Priority inversion.** یک thread با اولویت بالا که منتظر قفلی است که یک thread با اولویت پایین نگه داشته، تا وقتی thread کم‌اولویت اجرا شود گیر می‌کند. بالا بردن اولویت‌ها این را حل نمی‌کند، آن را *پنهان* می‌کند.
> - **Starvation.** به‌اندازه کافی thread `Highest` و کار `Normal` هرگز اجرا نمی‌شود.
>
> قاعدهٔ سرانگشتی: **درستی را حول اولویت‌ها طراحی نکنید.** طوری طراحی کنید که اولویت‌ها اهمیتی نداشته باشند.

> [!tip] به‌جایش چه استفاده کنیم
> - ترتیب می‌خواهید؟ از یک **queue** (`Channel<T>`، `ConcurrentQueue<T>`) با فیلدهای اولویت صریح و یک مصرف‌کنندهٔ واحد استفاده کنید — قطعی و قابل تست.
> - لغو می‌خواهید؟ `CancellationToken` — ببینید [[14 - Starting and Stopping Threads]].
> - انصاف بین taskهای مستقل می‌خواهید؟ به آن‌ها یک **`TaskScheduler`** / سقف `SemaphoreSlim` اختصاصی بدهید تا اولویت.

> [!info] اولویت از کجا می‌آید
> تصمیم‌گیری کار scheduler است، پس اولویت‌ها یک مبحث **scheduling** است — ببینید [[11 - Scheduling Algorithms]] و [[04 - OS Scheduler]].

---

**قبلی:** [[14 - Starting and Stopping Threads]] · **فهرست:** [[00 - Index]] · **بعدی:** [[16 - Thread-Local Variables]]

#async/threads
