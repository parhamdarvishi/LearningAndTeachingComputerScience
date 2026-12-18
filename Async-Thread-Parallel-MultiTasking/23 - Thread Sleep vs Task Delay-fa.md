---
title: Thread.Sleep در برابر Task.Delay
lang: fa
dir: rtl
chapter: 23
section: Multitasking با Task
tags:
  - async
  - thread
  - task-delay
  - interview
created: 2026-11-15
---

> [!abstract] فصل ۲۳ — Multitasking با Task
> روشن‌ترین خلاصهٔ یک‌سؤالیِ کل این پوشه: **`Thread.Sleep` یک thread را block می‌کند**، **`Task.Delay` آن را آزاد می‌کند**.

# ۲۳ — Thread.Sleep در برابر Task.Delay

## سؤال

> [!quote] از منبع
> **تفاوت بین `Thread.Sleep` و `Task.Delay` در C# چیست؟**
>
> `Thread.Sleep` thread جاری را برای مدت مشخصی block می‌کند و **اجرای thread را منجمد** می‌کند. `Task.Delay` به‌صورت **ناهمگام** برای مدت مشخصی **بدون block کردن thread جاری** منتظر می‌ماند و به taskهای دیگر اجازه می‌دهد در این فاصله اجرا شوند. `Task.Delay` در برنامه‌نویسی ناهمگام ترجیح داده می‌شود تا از block کردن resourceها پرهیز شود.

## کنار هم

| | **`Thread.Sleep(ms)`** | **`await Task.Delay(ms)`** |
| --- | ---------------------- | -------------------------- |
| thread در حین انتظار | **مسدود** — غیرقابل استفاده | **آزاد** به pool |
| امضا | `void`، sync | `Task`، قابل await |
| قابل لغو | ❌ (فقط با بیدار کردنش) | ✅ `Task.Delay(ms, ct)` |
| از کجا صدا زده می‌شود | هر جا | یک متد **`async`** |
| thread GUI / request | **منجمد** می‌کند | پاسخ‌گو می‌ماند |
| هزینه در مقیاس | یک thread برای هر انتظار | بدون thread برای هر انتظار |

```csharp
// ❌ blocks a pool thread for 2 seconds
public void Retry()
{
    Thread.Sleep(2000);
    Call();
}

// ✅ releases the thread, and can be cancelled
public async Task RetryAsync(CancellationToken ct)
{
    await Task.Delay(2000, ct);
    await CallAsync(ct);
}
```

```text
  Thread.Sleep(2000)                 await Task.Delay(2000)
  ─────────────────────              ─────────────────────
  T1 ████░░░░░░░░░░░░████             T1 ████────────────████  ← T1 serves others
        blocked 2 s                          free for 2 s
```

> [!info] نکتهٔ دقت
> `Thread.Sleep` **دست‌کم** زمان داده‌شده را تضمین می‌کند (به‌خاطر تفکیک‌پذیری timer سیستم‌عامل ممکن است بیشتر بخوابد). `Task.Delay` یک **تایمر** است؛ آن هم *نه زودتر از* تأخیر fire می‌شود، و دقتش به همان تفکیک‌پذیری timer محدود است. هیچ‌کدام برای scheduling سختِ real-time مناسب نیستند.

> [!warning] دو تله
> - **`Task.Delay(...).Wait()`** یا **`Task.Delay(...).Result`** — این بدترین حالت هر دو است: یک تایمر می‌سازد *و* thread را block می‌کند.
> - **`Thread.Sleep` داخل یک متد `async`** — C# معتبر است، اما threadی که state machine اکنون روی آن اجرا می‌شود را block می‌کند، پس کل بهرهٔ `async` را از دست می‌دهید.

> [!tip] قاعده
> **در کد async: همیشه `Task.Delay`. در یک thread worker اختصاصی که کار دیگری ندارد (`new Thread(...)`): `Thread.Sleep` اشکالی ندارد.** باقی چیزها در این پوشه از همین یک تمایز پیروی می‌کند — ببینید [[08 - IO Bound vs CPU Bound]] و [[22 - Task Run Advantages and Disadvantages]].

---

**قبلی:** [[22 - Task Run Advantages and Disadvantages]] · **فهرست:** [[00 - Index]] · **بعدی:** [[24 - Thread Safety and Race Conditions]]

#async/tasks
