---
title: شروع و توقف Threadها
lang: fa
dir: rtl
chapter: 14
section: Threadها
tags:
  - async
  - thread
  - cancellation
  - interview
created: 2026-11-15
---

> [!abstract] فصل ۱۴ — Threadها
> **`Thread.Start()`** وجود دارد — و `Thread.Stop()` وجود ندارد. توقف **تعاملی (cooperative)** است: یک flag یا یک **`CancellationToken`**.

# ۱۴ — شروع و توقف Threadها

## سؤال

> [!quote] از منبع
> **چطور threadها را در .NET شروع و متوقف می‌کنید؟**
>
> threadها در .NET با متد `Thread.Start()` شروع می‌شوند. اما هیچ متد مستقیمی برای توقف یک thread وجود ندارد. به‌جایش باید یک مکانیزم لغو cooperative با flagها یا یک `CancellationToken` پیاده‌سازی کنید.

## شروع

| راه | API | توضیح |
| --- | --- | --- |
| thread خام | `new Thread(Work).Start()` | کنترل کامل، گران، به‌طور پیش‌فرض **foreground** |
| thread pool | `ThreadPool.QueueUserWorkItem(...)` | ارزان، **background**، بدون مقدار برگشتی |
| Task | `Task.Run(Work)` | ترجیح‌داده‌شده — composable، awaitable، pooled |
| Async | `await SomeAsync(...)` | در حین انتظار هیچ threadی ساخته نمی‌شود |

## توقف — قرارداد cooperative

```csharp
// ✅ signal, do not abort
using var cts = new CancellationTokenSource();

var thread = new Thread(() => Loop(cts.Token)) { IsBackground = true };
thread.Start();

Console.ReadLine();
cts.Cancel();          // ask
thread.Join();         // wait for the loop to leave politely

static void Loop(CancellationToken token)
{
    while (!token.IsCancellationRequested)   // ← the checkpoint
    {
        DoOneUnitOfWork(token);              // pass the token further down
    }
}
```

> [!danger] هرگز از `Thread.Abort()` استفاده نکنید
> `Thread.Abort` (و `Thread.Suspend` / `Thread.Resume`) یک `ThreadAbortException` را **در یک دستور دلخواه** raise می‌کند — احتمالاً در میانهٔ یک `lock`، که shared state را خراب می‌کند. `Thread.Abort` روی .NET Core / .NET 5+ خطای `PlatformNotSupportedException` می‌دهد.

> [!warning] یک flag فقط *نیمی* cooperative است
> یک flag سادهٔ `volatile bool` برای حلقه‌ای که آن را چک می‌کند کار می‌کند — اما نمی‌تواند یک فراخوانی **blocked** را قطع کند (`Socket.Receive`، `Thread.Sleep(Timeout.Infinite)`). یک `CancellationToken` می‌تواند: هم یک flag را ترکیب می‌کند، *و* هم می‌تواند عملیات‌های در انتظار را بیدار کند (`WaitHandle`، `Task.Delay(ct)`، async I/O). به همین دلیل مکانیزم توصیه‌شده است.

> [!tip] نسخهٔ مدرن
> `async Task` + `CancellationToken` را به `Thread` + flag ترجیح دهید: هیچ threadی در حین انتظار پارک نمی‌شود، لغو از هر فراخوانی awaited عبور می‌کند، و `OperationCanceledException` تنها مسیر خروجی به‌خوبی تعریف‌شده است. ببینید [[17 - Async Await in CSharp]] و [[23 - Thread Sleep vs Task Delay]].

---

**قبلی:** [[13 - Foreground and Background Threads]] · **فهرست:** [[00 - Index]] · **بعدی:** [[15 - Thread Priorities]]

#async/threads
