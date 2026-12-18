---
title: مقایسهٔ Threading Primitiveها
lang: fa
dir: rtl
chapter: 25
section: همگام‌سازی و ایمنی
tags:
  - async
  - lock
  - monitor
  - semaphore
  - interview
created: 2026-11-15
---

> [!abstract] فصل ۲۵ — همگام‌سازی و ایمنی
> یک جدول مقایسه برای کل خانواده: **`lock`**، **`Monitor`**، **`Mutex`**، **`Semaphore`**، **`SemaphoreSlim`** — و الگوی async-lock که `lock` را در کد `async` جایگزین می‌کند.

# ۲۵ — مقایسهٔ Threading Primitiveها

## `lock` در برابر `Monitor`

> [!quote] از منبع
> **تفاوت دستور `lock` و کلاس `Monitor` در .NET چیست؟**
>
> دستور `lock` در C# یک **کوتاه‌نویسی** برای کلاس `Monitor` است. هر دو برای همگام‌سازی thread استفاده می‌شوند، اما `Monitor` کنترل بیشتری می‌دهد، مثل تلاش برای ورود به یک قفل **بدون block کردن** (`Monitor.TryEnter`) و signaling با `Pulse` یا `PulseAll`.

```csharp
lock (_gate) { /* body */ }               // is exactly:

Monitor.Enter(_gate);
try { /* body */ }
finally { Monitor.Exit(_gate); }

// Monitor-only features:
if (Monitor.TryEnter(_gate, TimeSpan.FromMilliseconds(100))) { try { … } finally { Monitor.Exit(_gate); } }
Monitor.Wait(_gate);   Monitor.Pulse(_gate);   Monitor.PulseAll(_gate);
```

## یکی‌یکی

| Primitive | دامنه | Re-entrant | Async-safe | توضیح |
| --------- | ----- | ---------- | ---------- | ----- |
| **`lock`** | درون‌process | ✅ | ❌ | کوتاه‌نویسی `Monitor`؛ انتخاب پیش‌فرض |
| **`Monitor`** | درون‌process | ✅ | ❌ | `TryEnter`، `Wait` / `Pulse` / `PulseAll` را اضافه می‌کند |
| **`Mutex`** | **در سراسر process** | ✅ | ❌ | mutex نام‌دار؛ کندتر؛ OS handle |
| **`Semaphore`** | **در سراسر process** | — | ❌ | N مجوز؛ semaphore نام‌دار |
| **`SemaphoreSlim`** | درون‌process | — | ✅ | N مجوز، **`WaitAsync`** — همان async lock |
| **`ReaderWriterLockSlim`** | درون‌process | ✅ | ❌ | خواننده‌های بسیار **یا** یک نویسنده |

## `lock` در برابر `Mutex`

> [!quote] از منبع
> **تفاوت دستور `lock` و `Mutex` در .NET چیست؟**
>
> دستور `lock` کوتاه‌نویسی `Monitor.Enter/Exit` است و فقط **درون یک process** کار می‌کند. یک `Mutex`، از طرف دیگر، می‌تواند برای همگام‌سازی دسترسی **در سراسر چند process** استفاده شود، نه فقط threadهای درون یک application.

## `Semaphore` در برابر `SemaphoreSlim`

> [!quote] از منبع
> **تفاوت `Semaphore` و `SemaphoreSlim` در .NET چیست؟**
>
> `Semaphore` می‌تواند برای همگام‌سازی **در سراسر process** استفاده شود، در حالی که `SemaphoreSlim` برای استفادهٔ **درون‌process** بهینه شده و **performance بهتری** ارائه می‌دهد. وقتی نیازی به همگام‌سازی در سراسر process ندارید، باید `SemaphoreSlim` را ترجیح دهید.

## Async lockها با `SemaphoreSlim`

> [!quote] از منبع
> **async lockها چیست و چطور می‌توانید آن‌ها را با `SemaphoreSlim` در .NET پیاده‌سازی کنید؟**
>
> async lockها به متدهای ناهمگام اجازه می‌دهند به resourceهای مشترک به‌صورت امن دسترسی پیدا کنند. `SemaphoreSlim` معمولاً برای async locking استفاده می‌شود و اجازه می‌دهد فقط **تعداد مشخصی thread** در هر لحظه به یک resource دسترسی داشته باشند.

```csharp
private static readonly SemaphoreSlim _gate = new(initialCount: 1, maxCount: 1);

public async Task<int> GetAsync()
{
    await _gate.WaitAsync();
    try
    {
        return await _cache.LoadOrComputeAsync();   // ← await is legal here
    }
    finally
    {
        _gate.Release();                            // ← always release
    }
}
```

> [!warning] `SemaphoreSlim` یک `lock` با `await` نیست
> - **Re-entrant نیست**: گرفتن آن دو بار در یک جریان، deadlock می‌دهد.
> - **همیشه** `Release()` را در `finally` بگذارید.
> - اگر می‌توانید، اصلاً در سراسر I/O قفل نکنید — قفلی که در حین یک فراخوانی شبکه نگه داشته می‌شود هر caller را سریالایز می‌کند. `ConcurrentDictionary.GetOrAdd`، `Lazy<T>`، یا طراحی producer/consumer با `Channel<T>` را ترجیح دهید.

> [!tip] `Interlocked` و `Volatile`
> برای یک field واحد، سبک‌ترین primitiveها `Interlocked.Increment / CompareExchange` (خواندن-تغییر-نوشتن اتمیک) و کلیدواژهٔ `volatile` (یک **memory barrier** acquire/release، نه اتمیته) هستند. آن‌ها بلوک‌های سازندهٔ هر primitive دیگری در جدول‌اند.

> [!info] بعدی
> وقتی primitiveها به ترتیب اشتباه استفاده شوند چه می‌شود: [[26 - Deadlocks and SpinLock]].

---

**قبلی:** [[24 - Thread Safety and Race Conditions]] · **فهرست:** [[00 - Index]] · **بعدی:** [[26 - Deadlocks and SpinLock]]

#async/synchronization
