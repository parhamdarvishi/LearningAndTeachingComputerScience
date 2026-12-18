---
title: Async Task و Async Task of T
lang: fa
dir: rtl
chapter: 19
section: ناهمگامی در C#
tags:
  - async
  - task
  - csharp
created: 2026-11-15
---

> [!abstract] فصل ۱۹ — ناهمگامی در C#
> قواعد **نوع برگشتی** یک متد `async`: `Task`، `Task<TResult>`، `void` (فقط event handlerها) — و `await` واقعاً چه کاری به شما اجازه می‌دهد.

# ۱۹ — Async Task و Async Task of T

## انواع برگشتی

> [!quote] از منبع — ترجمه از فارسی
> **نوع برگشتی** یک متد `async` باید **`Task`**، **`Task<TResult>`** — برگرداندن مقداری از نوع `TResult` — یا **`void`** باشد.

> [!quote] از منبع — ترجمه از فارسی
> کلمهٔ کلیدی `void` معمولاً برای **event handlerها** استفاده می‌شود.
>
> `async` به ما امکان می‌دهد کلمهٔ کلیدی **`await`** را درون بدنهٔ متد استفاده کنیم، تا بتوانیم **منتظر تکمیل متدهای ناهمگام دیگر** باشیم که نتیجهٔ متد ما به آن‌ها وابسته است.

## جدول

| نوع برگشتی | چه وقت استفاده کنید | caller می‌تواند `await` کند؟ | exceptionها قابل مشاهده‌اند؟ |
| ----------- | ----------- | ------------------- | ---------------------- |
| **`Task`** | کار async **بدون نتیجه** | ✅ | ✅ |
| **`Task<TResult>`** | کار async که **`TResult` برمی‌گرداند** | ✅ — `TResult` را به شما می‌دهد | ✅ |
| **`void`** | **فقط** event handlerها (`button.Click += …`) | ❌ | ❌ (روی بیشتر poolها process را کرش می‌کند) |
| **`ValueTask` / `ValueTask<T>`** | hot pathهایی که معمولاً **sync** کامل می‌شوند | ✅ | ✅ — ببینید [[20 - ValueTask vs Task]] |

```csharp
// no result → Task
public async Task SaveAsync(Order order, CancellationToken ct)
{
    await _db.SaveChangesAsync(ct);
}

// a result → Task<TResult>
public async Task<decimal> GetTotalAsync(int orderId, CancellationToken ct)
{
    var order = await _db.Orders.FindAsync(new object[] { orderId }, ct);
    return order.Total;
}
```

## `await` چه چیزی را ممکن می‌کند

```text
  async Task<int> LongProcess()
  {
      Console.WriteLine("LongProcess Started");
      await Task.Delay(4000);          // ← only possible because the method is async
      Console.WriteLine("LongProcess Completed");
      return 10;
  }

  // 3 lines after await run only when the awaited Task completes,
  // but the THREAD was free in the meantime.
```

> [!warning] `void` «فقط یک Task بدون مقدار» نیست
> `async void` قابل await نیست، پس caller **هیچ نظری ندارد** کِی تمام شده — و یک exception مدیریت‌نشده درون آن روی یک thread pool thread raise می‌شود که **process را پایان می‌دهد** (یا در contextهای قدیمی‌تر ASP.NET بی‌صدا بلعیده می‌شود). از `async Task` استفاده کنید تا کامپایلر دیگر فریاد نزند.

> [!tip] قواعد نام‌گذاری و شکل
> - پسوند `Async` را به متد بدهید: `GetTotalAsync`.
> - همیشه یک `CancellationToken` بگیرید و آن را پایین‌تر پاس دهید.
> - هرگز برای `Task` مقدار `null` برنگردانید؛ `Task.CompletedTask` / `Task.FromResult(...)` را برگردانید.
> - هرگز یک `Task` را از داخل `try { … } catch { … }` بدون `await` `return` نکنید — exception از `catch` فرار می‌کند.

> [!info] بعدی
> گزینهٔ مدرن وقتی فشار تخصیص حافظه مهم است: [[20 - ValueTask vs Task]].

---

**قبلی:** [[18 - Asynchronous Program Example]] · **فهرست:** [[00 - Index]] · **بعدی:** [[20 - ValueTask vs Task]]

#async/async-await
