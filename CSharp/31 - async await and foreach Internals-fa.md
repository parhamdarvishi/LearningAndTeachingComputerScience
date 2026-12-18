---
title: Internalsهای async await و foreach
lang: fa
dir: rtl
chapter: 31
section: LINQ و ناهمگامی
tags:
  - csharp
  - async
  - await
  - foreach
created: 2026-11-14
---

> [!abstract] فصل ۳۱ — LINQ و ناهمگامی
> **`async` / `await`** کجا جواب می‌دهد — و **`foreach`** در زیر پوست واقعاً چطور کار می‌کند.

# ۳۱ — Internalsهای async await و foreach

## فهمیدن async و await

> [!quote] تعریف
> **C# 5** دو کلیدواژه برای کار با نوع **`Task`** معرفی کرد که multithreading آسان را ممکن می‌کند. جفت کلیدواژه به‌ویژه برای این موارد مفید است:

- **پیاده‌سازی multitasking برای یک رابط کاربری گرافیکی (GUI)** — thread UI پاسخ‌گو می‌ماند.
- **بهبود مقیاس‌پذیری applicationهای وب و web serviceها** — threadها در حین انتظار I/O آزاد می‌شوند.
- **جلوگیری از فراخوانی‌های blocking هنگام تعامل با فایل‌سیستم، پایگاه‌های داده و سرویس‌های راه‌دور** — که همه گرایش دارند برای کامل شدن کار وقت زیادی ببرند.

```csharp
public async Task<int> CountWordsAsync(string path, CancellationToken ct)
{
    string text = await File.ReadAllTextAsync(path, ct);   // thread released while waiting
    return text.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
}
```

> [!info] `await` واقعاً چه می‌کند
> `await` یک thread **نمی‌سازد**. متد را **معلق** می‌کند و کنترل را تا کامل شدن `Task` awaited به caller برمی‌گرداند؛ سپس continuation ادامه می‌یابد (روی context گرفته‌شده، یا روی thread pool). به همین دلیل async دربارهٔ **مقیاس‌پذیری** است، نه دربارهٔ «اجرای کد به‌صورت موازی».

> [!warning] سه اشتباه کلاسیک
> - `async void` — قابل await نیست، exceptionها غیرقابل مشاهده‌اند. از `async Task` (یا `async Task<T>`) استفاده کن.
> - `.Result` / `.Wait()` — یک thread را block می‌کند و می‌تواند در contextهای UI / ASP.NET قدیمی **deadlock** بدهد. به‌جایش `await` کن.
> - fire-and-forget بدون logging — یک `Task` رهاشده exceptionش را می‌بلعد.

## فهمیدن اینکه foreach درونی چطور کار می‌کند

> [!quote] تعریف
> سازندهٔ هر نوعی که **آیتم‌های متعدد** را بازنمایی می‌کند — یک آرایه یا یک collection — باید مطمئن شود که برنامه‌نویس می‌تواند از دستور **`foreach`** برای **شمارش (enumerate)** آیتم‌های آن نوع استفاده کند.

از نظر فنی، دستور `foreach` روی هر نوعی که این قواعد را رعایت کند کار می‌کند:

- نوع باید متدی به نام **`GetEnumerator`** داشته باشد که یک object برمی‌گرداند.
- object برگشتی باید یک property به نام **`Current`** و یک متد به نام **`MoveNext`** داشته باشد.
- متد **`MoveNext`** باید **مقدار `Current` را تغییر دهد** و اگر آیتم بیشتری هست **`true`** برگرداند، یا اگر آیتم بیشتری نیست **`false`**.

```csharp
public class Countdown
{
    public IEnumerator<int> GetEnumerator()
    {
        for (int i = 3; i > 0; i--) yield return i;      // the compiler writes MoveNext/Current
    }
}

foreach (var n in new Countdown())   // 3 2 1
{
    Console.WriteLine(n);
}
```

```text
foreach (var item in collection)
{
    // body
}

             ↓ the compiler writes roughly ↓

var e = collection.GetEnumerator();
try
{
    while (e.MoveNext())
    {
        var item = e.Current;
        // body
    }
}
finally { e.Dispose(); }        // if the enumerator is IDisposable
```

> [!info] interfaceهای پشت این قواعد
> interfaceهایی به نام **`IEnumerable`** و **`IEnumerable<T>`** وجود دارند که این قواعد را **رسماً تعریف** می‌کنند — اما از نظر فنی کامپایلر **الزام نمی‌کند** که نوع این interfaceها را پیاده‌سازی کند (*الگو* کافی است). ببینید [[29 - LINQ API Enumerable and Queryable]].

> [!tip] `yield return` = state machine
> یک متد iterator با `yield` به کلاسی کامپایل می‌شود که `IEnumerable<T>` / `IEnumerator<T>` را پیاده‌سازی می‌کند — دقیقاً همان سه عضوی که قواعد می‌خواهند. `foreach` + `yield` به‌صورت lazy ارزیابی می‌شود، و همین چیزی است که streaming در LINQ را ممکن می‌کند. برای `await foreach` ببینید [[41 - Disposable, Volatile and Async Streams]].

---

**قبلی:** [[30 - Query Syntax and Method Syntax]] · **بعدی:** [[32 - Tuples and Records]]

#csharp/async
