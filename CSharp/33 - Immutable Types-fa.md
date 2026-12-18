---
title: نوع‌های Immutable
lang: fa
dir: rtl
chapter: 33
section: انواع داده و پارامترها
tags:
  - csharp
  - immutable
  - record
created: 2026-11-14
---

> [!abstract] فصل ۳۳ — انواع داده و پارامترها
> **mutable** و **immutable** چه معنایی دارند، و چرا objectهای immutable استدلال دربارهٔ کد را امن‌تر و سریع‌تر می‌کنند.

# ۳۳ — نوع‌های Immutable

## Mutable در برابر immutable

> [!quote] تعریف
> **Mutable** و **immutable** واژه‌های انگلیسی به معنای **«می‌تواند تغییر کند»** و **«نمی‌تواند تغییر کند»** هستند. معنا در C# هم همین است: نوع‌های **mutable** آن‌هایی هستند که اعضای داده‌شان **پس از ساختن نمونه می‌توانند تغییر کنند**، در حالی که نوع‌های **immutable** آن‌هایی هستند که اعضای داده‌شان **پس از ساختن نمونه نمی‌توانند تغییر کنند**.

ترجمه از منبع فارسی:

> [!info] immutable به زبان ساده
> **Immutable** یعنی **«تغییرناپذیر»**. وقتی یک object (نمونه) ساخته شد، **نمی‌توانیم مقادیر داخلش را تغییر دهیم**.

## immutability کجا کمک می‌کند

| مزیت | چرا |
| ------- | --- |
| **امنیت بیشتر** | داده پس از ساخت تغییر نمی‌کند، پس هیچ‌کس نمی‌تواند بعداً خرابش کند. |
| **debug آسان‌تر** | مطمئنی object تغییر نمی‌کند — مقدارش *همان* state آن است، همیشه. |
| **بهتر برای کد چندریسمانی** | وقتی داده هرگز تغییر نمی‌کند، تضاد بین threadها بسیار کمتر است — برای خواندن قفلی لازم نیست. |

```csharp
public record Money(decimal Amount, string Currency);      // immutable by default
var price = new Money(100m, "USD");

var discounted = price with { Amount = 90m };              // a NEW object
// price is still 100 USD — nothing was mutated
```

## چطور در C# یک نوع immutable بنویسیم

```csharp
public sealed class Temperature
{
    public double Celsius { get; }

    public Temperature(double celsius) => Celsius = celsius;

    public Temperature ToFahrenheit() =>
        new Temperature(Celsius * 9 / 5 + 32);
}
```

| تکنیک | اثر |
| --------- | ------ |
| propertyهای فقط `get` / فقط `init` | بدون setter پس از ساخت |
| fieldهای `readonly` | فقط در constructor قابل انتساب |
| `readonly struct` | تضمین عدم تغییر، همیشه |
| `record` (positional) | propertyهای init-only + برابری مقداری |
| collectionهایی که `IReadOnlyList<T>` برمی‌گردانند | caller نمی‌تواند add/remove کند |

> [!warning] immutability به‌طور پیش‌فرض سطحی است
> یک object immutable می‌تواند هنوز **ارجاع به یک object mutable** نگه دارد. یک field از نوع `readonly List<Customer>` جلوی *جایگزین کردن* لیست را می‌گیرد، اما `list.Add(...)` هنوز کار می‌کند. برای immutability واقعی از `ImmutableList<T>` / `ImmutableDictionary<TKey,TValue>` در `System.Collections.Immutable` استفاده کنید، یا `IReadOnlyList<T>` را expose کنید.

| Mutable | معادل immutable |
| ------- | --------------------- |
| `List<T>` | `ImmutableList<T>` / `IReadOnlyList<T>` |
| `Dictionary<TKey,TValue>` | `ImmutableDictionary<TKey,TValue>` |
| `HashSet<T>` | `ImmutableHashSet<T>` |
| کلاس با setter | `record` با `init` |
| `string` — از قبل immutable ✅ | — |

> [!tip] گردش‌کار `record` + `with`
> به همین دلیل `with` وجود دارد: به‌جای تغییر دادن یک object، یک **کپی اصلاح‌شده** تولید می‌کنید. `record` تولیدشده توسط کامپایلر این را مجانی به شما می‌دهد — ببینید [[32 - Tuples and Records]].

> [!info] همچنین بخوانید
> [[13 - Interfaces and Required Members]] برای `init` و `required`، و [[40 - Lock, Covariance and Contravariance]] برای اینکه چرا immutability نیاز به `lock` را کم می‌کند.

---

**قبلی:** [[32 - Tuples and Records]] · **بعدی:** [[34 - Parameter Passing]]

#csharp/immutability
