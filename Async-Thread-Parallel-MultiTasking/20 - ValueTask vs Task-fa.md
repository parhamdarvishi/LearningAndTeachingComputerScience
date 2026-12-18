---
title: ValueTask در برابر Task
lang: fa
dir: rtl
chapter: 20
section: ناهمگامی در C#
tags:
  - async
  - task
  - valuetask
  - performance
created: 2026-11-15
---

> [!abstract] فصل ۲۰ — ناهمگامی در C#
> `ValueTask` نسخهٔ **struct**ی `Task` است که وقتی نتیجه از قبل موجود است از تخصیص heap پرهیز می‌کند — ابزاری برای performance با قواعد استفادهٔ سخت‌گیرانه.

# ۲۰ — ValueTask در برابر Task

## سرعنوان در منبع

> [!quote] از منبع
> منبع سرعنوان **`ValueTask<T>` در برابر `Task<T>`** را دارد؛ این یادداشت صریحاً پاسخش می‌دهد.

## سؤال

> [!quote] از منبع
> **هدف `ValueTask` در برنامه‌نویسی ناهمگام چیست، و کِی باید به‌جای `Task` استفاده شود؟**
>
> `ValueTask` یک جایگزین struct-محور برای `Task` است که وقتی نتیجه **به‌صورت sync** موجود است می‌تواند performance را بهبود دهد. باید وقتی استفاده شود که عملیات **اکثر اوقات به‌صورت sync** کامل می‌شود، چون از تخصیص‌های heap مرتبط با `Task` پرهیز می‌کند.

## مقایسه

| | **`Task<T>`** | **`ValueTask<T>`** |
| --- | ------------- | ------------------ |
| نوع | **class** (reference type) | **struct** (value type) |
| تخصیص وقتی sync کامل می‌شود | **یک تخصیص** + state machine | **صفر** (نتیجه inline ذخیره می‌شود) |
| می‌توان دوبار await کرد؟ | **بله** | **نه** — فقط **یک بار** await |
| می‌توان ذخیره / cache / به اشتراک گذاشت؟ | بله | **نه** — ممکن است یک منبع pooled را wrap کند |
| ترکیب با `Task.WhenAll`؟ | بله | **نه** — ابتدا با `.AsTask()` تبدیل کنید |
| پیش‌فرض امن | ✅ | ⚠️ فقط در hot pathها |

```csharp
// Task<T>: allocates even when the value is already there
public Task<int> GetCachedAsync(string key) =>
    _cache.TryGetValue(key, out var v)
        ? Task.FromResult(v)          // ← heap allocation for every hit
        : LoadFromDatabaseAsync(key);

// ValueTask<T>: no allocation on the synchronous path
public ValueTask<int> GetCachedAsyncFast(string key) =>
    _cache.TryGetValue(key, out var v)
        ? new ValueTask<int>(v)       // ← inline, zero allocation
        : new ValueTask<int>(LoadFromDatabaseAsync(key));
```

> [!danger] قواعد `ValueTask`
> ۱. **دقیقاً یک بار** awaitش کنید. یک await دوم ممکن است بافر بازیافت‌شده را ببیند یا throw کند.
> ۲. آن را در یک field ذخیره نکنید، cache نکنید، و همان نمونه را به دو caller برنگردانید.
> ۳. روی آن `.Result` / `.GetAwaiter().GetResult()` صدا نزنید مگر اینکه بدانید کامل شده است.
> ۴. به هر یک از موارد بالا نیاز دارید؟ **`.AsTask()`** را صدا بزنید و از آن به بعد `Task` را استفاده کنید.

> [!info] چرا تخصیص اصلاً مهم است
> روی یک hot path که هزاران بار در ثانیه به cache می‌خورد، `Task.FromResult` **هزاران object در ثانیه** تولید می‌کند که GC باید جمع کند. `ValueTask` آن زباله را حذف می‌کند. روی یک cold path — یک فراخوانی در هر request — تخصیص نویز است و قواعد اضافه ریسک محض‌اند. **پیش‌فرض `Task` باشد.**

> [!tip] BCL کجا از آن استفاده می‌کند
> `Channel<T>.ReadAsync`، `IAsyncEnumerator<T>.MoveNextAsync`، overloadهای `Socket.ReceiveAsync` و `Stream.ReadAsync` در بعضی پیاده‌سازی‌ها `ValueTask`/`ValueTask<int>` برمی‌گردانند — دقیقاً چون اغلب به‌صورت sync کامل می‌شوند.

> [!warning] همان `.ConfigureAwait(false)` نیست
> مردم اغلب برای «سریع‌تر کردن async» به سراغ `ValueTask` می‌روند. مگر اینکه تخصیص‌ها را **اندازه‌گیری** کرده باشید، سود ناچیز و ریسک واقعی است. اول پروفایل بگیرید (`dotnet-counters`، `dotnet-trace`).

---

**قبلی:** [[19 - Async Task and Async Task of T]] · **فهرست:** [[00 - Index]] · **بعدی:** [[21 - Multithreading in .NET and the Task Class]]

#async/async-await
