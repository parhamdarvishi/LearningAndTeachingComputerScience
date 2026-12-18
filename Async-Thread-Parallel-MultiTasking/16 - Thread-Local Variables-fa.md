---
title: متغیرهای Thread-Local
lang: fa
dir: rtl
chapter: 16
section: Threadها
tags:
  - async
  - thread
  - thread-local
  - interview
created: 2026-11-15
---

> [!abstract] فصل ۱۶ — Threadها
> thread-local storage با دادن **یک کپی به هر thread** از یک مقدار، کلاسی از race conditionها را حذف می‌کند — از طریق `ThreadLocal<T>`، `[ThreadStatic]` یا `AsyncLocal<T>`.

# ۱۶ — متغیرهای Thread-Local

## سؤال

> [!quote] از منبع
> **متغیرهای thread-local چیست و چطور در .NET استفاده می‌شوند؟**
>
> متغیرهای thread-local داده‌ای را ذخیره می‌کنند که مخصوص هر thread است. در .NET، کلاس `ThreadLocal<T>` برای ساختن متغیرهایی استفاده می‌شود که محلی یک thread هستند، از دسترسی threadهای دیگر جلوگیری می‌کنند و مسائل همگام‌سازی را دور می‌زنند.

## سه گونه

| API | دامنه | توضیح |
| --- | ----- | ----- |
| `ThreadLocal<T>` | یک مقدار برای هر **thread** | wrapper قابل dispose، پشتیبانی lazy init با `new ThreadLocal<T>(() => …)` |
| `[ThreadStatic] static T` | یک مقدار برای هر thread، static field | ساده‌تر؛ initializer **فقط روی اولین thread**ی که به آن دست می‌زند اجرا می‌شود |
| `AsyncLocal<T>` | در سراسر **`await`** در یک جریان async جاری می‌شود | انتخاب درست برای کد async |

```csharp
// per-thread counter — no lock needed, because there is nothing shared
private static readonly ThreadLocal<int> _calls = new(() => 0);

void Work()
{
    _calls.Value++;                  // each thread sees its own number
    Console.WriteLine(_calls.Value);
}
```

```csharp
// [ThreadStatic] — note the trap: the initializer runs once, for one thread only
[ThreadStatic] private static int _counter = 42;   // other threads see 0, not 42
```

> [!danger] تله‌ای که همه را می‌گیرد
> `[ThreadStatic]` آن‌طور که از خواندنِ یک static field عادی انتظار دارید کار **نمی‌کند**. `= 42` روی *اولین* threadی که به field دست می‌زند اجرا می‌شود؛ هر thread دیگر از `default(int)` → `0` شروع می‌کند. با `ThreadLocal<T>` یک factory می‌دهید و مقدار **به‌ازای هر thread** ساخته می‌شود.

> [!warning] thread-local ≠ async-local
> با `async` / `await`، continuation ممکن است روی یک thread **متفاوت** ادامه یابد. پس مقدار `ThreadLocal<T>` / `[ThreadStatic]` در سراسر یک `await` **ناپدید می‌شود**:

```csharp
[ThreadStatic] static int _tid;
static AsyncLocal<int> _flowId = new();

static async Task DemoAsync()
{
    _tid = 1;  _flowId.Value = 1;   // on thread A
    await Task.Delay(100);          // continuation may run on thread B
    Console.WriteLine(_tid);        // 0  ← lost (thread-local)
    Console.WriteLine(_flowId.Value);// 1  ← preserved (async-local)
}
```

> [!tip] چه وقت کدام
> - **درون یک thread کاملاً sync** — مثلاً یک worker با buffer یا RNG خودش: `ThreadLocal<T>`.
> - **در سراسر فراخوانی‌های `async`** — correlation idها، context درخواست، logging scopeها: `AsyncLocal<T>` (همان چیزی که `ILogger` scopeها و `Activity`/`DiagnosticSource` استفاده می‌کنند).
> - **هرگز** به‌جای قفل وقتی مقدار *باید* مشترک باشد — ببینید [[24 - Thread Safety and Race Conditions]].

> [!info] مزیتی که ارزش یادآوری دارد
> thread-local state ارزان‌ترین concurrency ممکن است: بدون قفل، بدون رقابت، بدون false sharing در سطح زبان. به همین دلیل objectهای pooled اغلب cacheهای **per-thread** نگه می‌دارند به‌جای یک dictionary مشترک.

---

**قبلی:** [[15 - Thread Priorities]] · **فهرست:** [[00 - Index]] · **بعدی:** [[17 - Async Await in CSharp]]

#async/threads
