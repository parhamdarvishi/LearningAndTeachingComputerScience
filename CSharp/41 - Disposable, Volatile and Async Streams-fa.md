---
title: Disposable، Volatile و Async Streamها
lang: fa
dir: rtl
chapter: 41
section: Runtime، حافظه و مصاحبه
tags:
  - csharp
  - disposable
  - threads
  - async-streams
created: 2026-11-14
---

> [!abstract] فصل ۴۱ — Runtime، حافظه و مصاحبه
> سه ابزار سطح runtime: **`Task` در برابر `Thread`**، **`IDisposable` + `using`**، **`volatile`** — و **`await foreach`**.

# ۴۱ — Disposable، Volatile و Async Streamها

## Task در برابر Thread

> [!question] تفاوت `Task` و `Thread` در C# چیست؟
> یک **`Task`** نمایندهٔ یک **عملیات ناهمگام** است و بخشی از **Task Parallel Library (TPL)** است. Taskها **abstractionهای سطح‌بالاتر روی threadها** هستند و **کنترل بهتری** روی اجرای کد ناهمگام فراهم می‌کنند. یک **`Thread`** نمایندهٔ یک **thread اجرای منفرد** است. Taskها برای **کار پس‌زمینه ترجیح داده می‌شوند**، چون **کارآمدترند** و امکانات بیشتری مثل **cancellation و continuation** دارند.

| | `Task` | `Thread` |
| --- | ------ | -------- |
| سطح | abstraction روی thread pool | thread خام در سطح OS |
| هزینه | ساختن تعداد زیاد ارزان | گران؛ یک thread برای هر واحد |
| مقدار برمی‌گرداند | ✅ `Task<T>` | ❌ (نیاز به plumbing دستی) |
| Continuationها | ✅ `ContinueWith` / `await` | ❌ |
| Cancellation | ✅ `CancellationToken` | ❌ (flagهای دستی) |
| Exceptionها | گرفته و در `await` دوباره throw می‌شوند | کرش / مدیریت دستی |
| توصیه‌شده | ✅ برای I/O و کار پس‌زمینه | فقط برای کار اختصاصی طولانی‌مدت (`IsBackground`، `Priority`) |

## IDisposable و دستور using

> [!question] `IDisposable` چیست و هدف دستور `using` در C# چیست؟
> **`IDisposable`** یک interface است که **مکانیزمی برای آزادسازی resourceهای unmanaged** فراهم می‌کند. دستور **`using`** تضمین می‌کند که **`Dispose` روی یک object که `IDisposable` را پیاده‌سازی می‌کند فراخوانی شود**، معمولاً برای **آزادسازی handleهای فایل، اتصال‌های پایگاه داده یا resourceهای شبکه**. بلوک `using` **در انتهای بلوک به‌طور خودکار `Dispose` را صدا می‌زند**.

```csharp
using var stream = File.OpenRead("data.bin");     // C# 8 using declaration
// Dispose() runs at the end of the enclosing scope — even if an exception is thrown

using (var reader = new StreamReader("data.csv"))  // classic form
{
    while (reader.ReadLine() is { } line)
        Console.WriteLine(line);
}   // reader.Dispose() here
```

> [!info] dispose pattern کامل
> وقتی مالک یک **handle native** هستید، `IDisposable` **و** یک finaliser پیاده‌سازی کنید:
> ```csharp
> public sealed class Handle : IDisposable
> {
>     private IntPtr _native = /* ... */;
>     private bool _disposed;
>
>     public void Dispose()
>     {
>         if (_disposed) return;
>         /* release managed + unmanaged */
>         _disposed = true;
>         GC.SuppressFinalize(this);
>     }
>
>     ~Handle() => Dispose();       // safety net only
> }
> ```
> `Dispose` **قطعی**، `Finalize` **غیرقطعی** — ببینید [[17 - Constructors#Dispose vs Finalize|Dispose vs Finalize]].

## کلیدواژهٔ volatile

> [!question] کلیدواژهٔ `volatile` در C# چیست، و چه وقت از آن استفاده می‌کنید؟
> کلیدواژهٔ **`volatile`** روی **fieldهایی** استفاده می‌شود که **توسط چند thread دسترسی می‌یابند**. تضمین می‌کند که **به‌روزترین مقدار** متغیر **همیشه توسط threadها خوانده شود**، از بهینه‌سازی‌هایی که ممکن است باعث استفاده از **مقادیر کهنه (stale)** شوند جلوگیری می‌کند.

```csharp
private volatile bool _stop;

public void Run()
{
    while (!_stop)     // always re-reads the field, never caches it in a register
    {
        // work
    }
}

public void Stop() => _stop = true;
```

> [!warning] `volatile` ضعیف‌تر از `lock` است
> `volatile` فقط **قابلیت مشاهده (visibility)** خواندن/نوشتن را تضمین می‌کند — عملیات ترکیبی را atomic **نمی‌کند** (`_counter++` هنوز یک race است) و از invariantهای چند-fieldی محافظت نمی‌کند. بر این اساس از `lock`، `Interlocked` یا `Volatile.Read/Write` استفاده کنید.

## Streamهای ناهمگام

> [!question] streamهای ناهمگام در C# چیستند و چطور کار می‌کنند؟
> **streamهای ناهمگام**، که در **C# 8.0** معرفی شدند، به شما اجازه می‌دهند **روی منبع‌های دادهٔ ناهمگام با `await foreach` پیمایش کنید**. وقتی مفیدند که داده **به‌صورت ناهمگام بازیابی یا تولید می‌شود** و می‌خواهید **آیتم‌ها را همان‌طور که در دسترس می‌شوند پردازش کنید**.

```csharp
public async IAsyncEnumerable<int> FetchPagesAsync(
    [EnumeratorCancellation] CancellationToken ct = default)
{
    for (int page = 0; page < 10; page++)
    {
        await Task.Delay(500, ct);          // asynchronous work per item
        yield return page;
    }
}

await foreach (var page in FetchPagesAsync().WithCancellation(ct))
{
    Console.WriteLine(page);                // each item as soon as it exists
}
```

| | `IEnumerable<T>` + `foreach` | `IAsyncEnumerable<T>` + `await foreach` |
| --- | ---------------------------- | --------------------------------------- |
| تولید آیتم | همگام | ناهمگام |
| Interface | `MoveNext()` | `MoveNextAsync()` |
| متد برمی‌گرداند | `Task<IEnumerable<T>>` (همه با هم) | stream **همان‌طور که تولید می‌شود** |
| Cancellation | — | `CancellationToken` + `[EnumeratorCancellation]` |

> [!tip] Streaming بهتر از materialising است
> `Task<List<T>>` منتظر **همه‌چیز** می‌ماند پیش از آنکه caller چیزی ببیند. `IAsyncEnumerable<T>` به مصرف‌کننده اجازه می‌دهد از آیتم ۱ شروع کند در حالی که آیتم ۱۰۰ هنوز در حال بارگذاری است — دقیقاً قرارداد `foreach` در [[31 - async await and foreach Internals]]، با `await` گسترش‌یافته.

---

**قبلی:** [[40 - Lock, Covariance and Contravariance]] · **بعدی:** [[42 - params, in and Copy Semantics]]

#csharp/runtime
