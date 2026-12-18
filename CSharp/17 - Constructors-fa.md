---
title: Constructorها
lang: fa
dir: rtl
chapter: 17
section: کلاس‌ها و اعضا
tags:
  - csharp
  - constructor
  - dispose
created: 2026-11-14
---

> [!abstract] فصل ۱۷ — کلاس‌ها و اعضا
> متدی که یک object می‌سازد: قواعدش، چهار نوعش، و `Dispose` در برابر `Finalize`.

# ۱۷ — Constructorها

## Constructor چیست

ترجمه از منبع فارسی:

- متدی است **هم‌نام با کلاس**.
- **نوع برگشتی ندارد** (حتی `void` هم نه).
- وظیفه‌اش **مقداردهی اولیه به propertyهای کلاس** است.
- هنگام ساختن object از کلاس **به‌صورت خودکار فراخوانی می‌شود**.
- می‌توانید **چند** constructor با **امضاهای متفاوت** داشته باشید (overloading، ببینید [[15 - Method Overloading]]).
- یک constructor می‌تواند **constructor دیگری را فراخوانی کند** (constructor chaining).

```csharp
public class Customer
{
    public Customer() : this("", "") { }          // chaining

    public Customer(string firstName, string lastName)
    {
        FirstName = firstName;
        LastName  = lastName;
    }

    public string FirstName { get; }
    public string LastName  { get; }
}
```

## چهار نوع constructor

| # | نوع | توضیح |
| :-: | ---- | ----------- |
| ۱ | **Default constructor** | یک constructor **بدون پارامتر** که **به‌طور خودکار** توسط کامپایلر **اگر هیچ constructor دیگری تعریف نشده باشد** فراهم می‌شود. همهٔ fieldها را به مقادیر پیش‌فرضشان مقداردهی می‌کند (`0`، `null`، `false`). |
| ۲ | **Parameterized constructor** | **یک یا چند پارامتر** می‌گیرد؛ برای مقداردهی object با مقادیر داده‌شده توسط caller استفاده می‌شود. |
| ۳ | **Copy constructor** | **با کپی کردن مقادیر از یک object موجود، object جدیدی می‌سازد** — یک object جدید که با object موجود یکسان است. |
| ۴ | **Static constructor** | یک constructor ویژه که **فقط یک بار**، وقتی کلاس در حافظه بارگذاری می‌شود، فراخوانی می‌شود؛ برای مقداردهی fieldهای **static** استفاده می‌شود. ببینید [[18 - Static Constructors]]. |

```csharp
public class Customer
{
    public Customer() { }                              // 1. default (explicit)
    public Customer(string name) => Name = name;       // 2. parameterized
    public Customer(Customer other)                    // 3. copy
        => Name = other.Name;
    static Customer() { }                              // 4. static
}
```

> [!warning] constructor پیش‌فرض ناپدید می‌شود
> به‌محض اینکه خودتان **هر** constructorی بنویسید، کامپایلر دیگر constructor بدون پارامتر را تولید **نمی‌کند**. اگر هنوز به آن نیاز دارید، صریحاً بنویسیدش.

## `Dispose` در برابر `Finalize`

> [!question] تفاوت `Finalize` و `Dispose` در C# چیست؟
> **`Dispose`** متدی از interface **`IDisposable`** است که برای آزادسازی resourceهای unmanaged **به‌صورت دستی و قطعی** استفاده می‌شود. **`Finalize`** (یک destructor) توسط **garbage collector** برای آزادسازی resourceهای unmanaged هنگام جمع‌آوری object استفاده می‌شود. `Dispose` باید برای مدیریت resource **صریح** استفاده شود، در حالی که `Finalize` یک **تور اطمینان (safety net)** است.

| | `Dispose()` | `Finalize()` (destructor `~Type()`) |
| --- | ----------- | ----------------------------------- |
| چه کسی صدا می‌زند | **شما** (یا `using`) | **GC** |
| چه وقت | قطعی، بلافاصله | غیرقطعی |
| Interface | `IDisposable` | — |
| کاربرد معمول | فایل‌ها، اتصال‌ها، handleها | پاک‌سازی آخرین‌فرصت |
| هزینه | ارزان | گران، جمع‌آوری را به تعویق می‌اندازد |

```csharp
public sealed class FileWriter : IDisposable
{
    private readonly FileStream _stream = File.Create("log.txt");

    public void Dispose() => _stream.Dispose();     // explicit, deterministic
}

using (var writer = new FileWriter())     // Dispose() at the end of the block
{
    // work with writer
}
```

> [!tip] بهترین شیوه
> **`IDisposable`** (و `using`) را به‌عنوان مکانیزم اصلی پیاده‌سازی کنید. finalizer را فقط وقتی اضافه کنید که مستقیماً مالک یک handle **unmanaged** هستید — و آنگاه **dispose pattern کامل** را پیاده‌سازی کنید (ببینید [[41 - Disposable, Volatile and Async Streams]]).

---

**قبلی:** [[16 - Static]] · **بعدی:** [[18 - Static Constructors]]

#csharp/constructor
