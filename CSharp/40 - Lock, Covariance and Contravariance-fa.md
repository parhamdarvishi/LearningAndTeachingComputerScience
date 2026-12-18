---
title: Lock، Covariance و Contravariance
lang: fa
dir: rtl
chapter: 40
section: تست، Delegateها و SOLID
tags:
  - csharp
  - concurrency
  - lock
  - variance
created: 2026-11-14
---

> [!abstract] فصل ۴۰ — تست، Delegateها و SOLID
> دستور **`lock`** برای exclusion متقابل — و **covariance / contravariance** در genericها.

# ۴۰ — Lock، Covariance و Contravariance

## کلیدواژهٔ Lock

> [!quote] تعریف
> دستور **`lock`** در C# برای تضمین این استفاده می‌شود که یک بلوک کد **فقط توسط یک thread در هر لحظه اجرا شود**. با تضمین اینکه فقط یک thread می‌تواند به بخش قفل‌شدهٔ کد دسترسی داشته باشد، به جلوگیری از **race conditionها** کمک می‌کند. `lock` معمولاً در سناریوهایی استفاده می‌شود که **resourceهای مشترک** باید توسط **چند thread هم‌زمان** دسترسی پیدا کنند.

```csharp
private readonly object _gate = new();
private int _counter;

public void Increment()
{
    lock (_gate)          // only one thread at a time
    {
        _counter++;       // read + write must be atomic as a unit
    }
}
```

> [!warning] قواعد `lock`
> - **هرگز روی `this`، `typeof(T)` یا یک `string` قفل نکن** — آن‌ها می‌توانند بیرون از کلاس شما به اشتراک گذاشته شوند، که deadlock دعوت می‌کند.
> - روی یک field اختصاصی **`private readonly object`** قفل کن.
> - `lock` برای همان thread **re-entrant** است، اما قفل را برای **کل بلوک** نگه می‌دارد — بلوک را کوتاه نگه دار و هرگز داخلش await/I/O نکن.
> - `lock` (Monitor) **فقط درون‌process** کار می‌کند — بین ماشین‌ها یا processها هماهنگی نمی‌کند.

> [!tip] building blockهای lock-free را ترجیح بده
> `Interlocked.Increment(ref _counter)`، `ConcurrentDictionary`، `ImmutableXxx`، و نوع‌های immutable ([[33 - Immutable Types]]) در بسیاری از طراحی‌ها نیاز به قفل را کاملاً حذف می‌کنند.

## Covariance و contravariance

> [!question] covariance و contravariance در C# چیستند، و چطور روی genericها اعمال می‌شوند؟
> **Covariance** به یک متد اجازه می‌دهد نوعی **مشتق‌تر** از آنچه ابتدا مشخص شده برگرداند، در حالی که **contravariance** به یک متد اجازه می‌دهد پارامترهایی **کم‌مشتق‌تر** از آنچه ابتدا مشخص شده بپذیرد. در C#، covariance و contravariance با **genericها، delegateها و interfaceها** استفاده می‌شوند. آن‌ها به شما اجازه می‌دهند **نوع‌ها را در سلسله‌مراتب ارث‌بری به‌طور ضمنی تبدیل کنید**.

| | **Covariance** | **Contravariance** |
| --- | -------------- | ------------------ |
| جهت | **باریک‌کردن** خروجی (مشتق‌تر) | **پهن‌کردن** ورودی (کم‌مشتق‌تر) |
| کلیدواژه | **`out`** | **`in`** |
| اجازه می‌دهد | `IEnumerable<Derived>` → `IEnumerable<Base>` | `Action<Base>` → `Action<Derived>` |
| مثل | «تولید می‌کند» | «مصرف می‌کند» |

```csharp
IEnumerable<string> strings = new List<string>();
IEnumerable<object> objects = strings;          // ✅ covariance (IEnumerable<out T>)

Action<object>  handleObject  = o => Console.WriteLine(o);
Action<string>  handleString  = handleObject;   // ✅ contravariance (Action<in T>)

Func<string>  makeString = () => "x";
Func<object>  makeObject = makeString;          // ✅ covariance (Func<out TResult>)
```

> [!info] کلیدواژه‌های variance کجا در BCL ظاهر می‌شوند
> | اعلان | Variance |
> | ----------- | -------- |
> | `IEnumerable<out T>` | covariant |
> | `Func<in T, …, out TResult>` | ورودی contravariant، خروجی covariant |
> | `Action<in T>` | contravariant |
> | `IComparer<in T>` | contravariant |
> | `IList<T>` | **invariant** (خواندن **و** نوشتن → نمی‌تواند امن باشد) |

> [!warning] Invariance یک باگ نیست
> containerی که می‌توانید **در آن بنویسید** نمی‌تواند variant باشد — وگرنه `IList<object>` به شما اجازه می‌داد یک `int` را در یک `IList<string>` بگذارید.

---

**قبلی:** [[39 - SOLID Principles]] · **بعدی:** [[41 - Disposable, Volatile and Async Streams]]

#csharp/concurrency
