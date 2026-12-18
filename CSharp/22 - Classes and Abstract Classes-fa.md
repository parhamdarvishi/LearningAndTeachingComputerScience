---
title: کلاس‌ها و کلاس‌های Abstract
lang: fa
dir: rtl
chapter: 22
section: انواع کلاس و توسعه‌پذیری
tags:
  - csharp
  - class
  - abstract
created: 2026-11-14
---

> [!abstract] فصل ۲۲ — انواع کلاس و توسعه‌پذیری
> یک کلاس در C# **چیست**، نکات کلیدی که باید بدانید، و چه وقت **`abstract`** را به interface ترجیح دهید.

# ۲۲ — کلاس‌ها و کلاس‌های Abstract

## کلاس

> [!quote] تعریف
> کلاس‌ها **نوع‌های دادهٔ تعریف‌شده توسط کاربر** هستند که **state** و **رفتار** یک object را بازنمایی می‌کنند. **State** با **propertyها** بازنمایی می‌شود، و **رفتار** همان **عملی** است که objectها می‌توانند انجام دهند.

### Access modifierها

`public` · `private` · `protected` · `internal` · `protected internal` — ببینید [[14 - Access Modifiers]].

### نکات کلیدی دربارهٔ کلاس‌ها

- کلاس‌ها **نوع مرجع (reference type)** هستند که object ساخته‌شده را **به‌صورت پویا در heap** نگه می‌دارند.
- همهٔ کلاس‌ها نوع پایه‌شان **`System.Object`** است.
- پیش‌فرض access modifier برای **کلاس** برابر **`internal`** است.
- پیش‌فرض access modifier برای **متدها و متغیرها** برابر **`private`** است.
- مستقیماً داخل namespaceها، اعلان **کلاس‌های private مجاز نیست**.

## انواع کلاس

| نوع | ویژگی کلیدی |
| ---- | ----------------- |
| **Concrete class** | قابل نمونه‌سازی است |
| **Abstract class** | قابل نمونه‌سازی نیست؛ یک blueprint |
| **Partial class** | بین فایل‌ها تقسیم می‌شود → [[23 - Partial, Sealed and Static Classes]] |
| **Sealed class** | قابل ارث‌بری نیست → [[23 - Partial, Sealed and Static Classes]] |
| **Static class** | قابل نمونه‌سازی یا ارث‌بری نیست → [[23 - Partial, Sealed and Static Classes]] |

## کلاس Abstract

> [!quote] تعریف
> یک **کلاس abstract** نوعی ویژه از کلاس است که **نمی‌تواند sample شود** و به‌عنوان **کلاس پایه** برای کلاس‌های دیگر عمل می‌کند. یک **تعریف مشترک** به زیرکلاس‌ها می‌دهد؛ objectش هرگز ساخته نمی‌شود — ما از آن به‌عنوان **blueprint** برای کلاس‌های دیگر استفاده می‌کنیم.

### چند نکتهٔ کلیدی کلاس‌های abstract

- کلاس‌های abstract با کلیدواژهٔ **`abstract`** اعلام می‌شوند.
- **نمی‌توانیم objectی** از کلاس abstract بسازیم.
- برای استفاده، **باید در یک زیرکلاس ارث‌بری شود**.
- یک کلاس abstract هم **متدهای abstract و هم غیر-abstract** دارد.
- متدهای درون یک کلاس abstract می‌توانند پیاده‌سازی داشته باشند یا **نداشته باشند**.
- **دو کلاس abstract می‌توانند در یک زنجیره ارث‌بری شوند**؛ پیاده‌سازی متد پایه آنگاه برای کلاس میانی اختیاری است.
- *(یادداشت منبع می‌گوید «یک کلاس abstract فقط یک زیرکلاس دارد» — این در C# غلط است: **بسیاری** از کلاس‌ها می‌توانند از همان کلاس abstract مشتق شوند، اما یک کلاس فقط می‌تواند **یک** کلاس پایه داشته باشد.)*
- متدهای درون یک کلاس abstract **نمی‌توانند `private` باشند** اگر abstract باشند — باید برای نوع‌های مشتق قابل دسترسی باشند.
- اگر **دست‌کم یک متد abstract** وجود دارد، کلاس **باید abstract باشد**.

```csharp
public abstract class Discount
{
    public abstract decimal Apply(decimal price);      // must be overridden

    public string Describe() => $"Discount: {GetType().Name}";   // shared
}

public class PercentageDiscount : Discount
{
    public decimal Percent { get; init; }
    public override decimal Apply(decimal price) => price * (1 - Percent / 100);
}
```

## کلاس Abstract در برابر Interface

> [!question] تفاوت کلاس‌های `abstract` و `interfaceها` در C# چیست، و چه وقت از کدام استفاده می‌کنید؟
> یک کلاس **`abstract`** می‌تواند هم **پیاده‌سازی و هم اعضای abstract** (متدها یا propertyهای بدون پیاده‌سازی) داشته باشد، در حالی که یک **`interface`** فقط می‌تواند **امضای متد** را تعریف کند (از C# 8.0، interfaceها می‌توانند **پیاده‌سازی پیش‌فرض** هم داشته باشند).
> **از کلاس abstract استفاده کن** وقتی کلاس‌ها **رفتار مشترک** دارند اما می‌خواهی آن‌ها را **مجبور کنی** متدهایی را پیاده‌سازی کنند.
> **از interface استفاده کن** وقتی می‌خواهی یک **قرارداد برای رفتار** تعریف کنی بدون تجویز هیچ پیاده‌سازی خاصی.

| | کلاس abstract | Interface |
| --- | -------------- | --------- |
| قابل نمونه‌سازی | ❌ | ❌ |
| State (fieldها) | ✅ | ❌ (تا C# 11) |
| Constructorها | ✅ | ❌ |
| پیاده‌سازی مشترک | ✅ | ✅ (اعضای پیش‌فرض، C# 8+) |
| چند تا | **۱** کلاس پایه | **بسیاری** interface |
| Access modifier روی اعضا | ✅ | عمدتاً `public` |
| چه وقت | رفتار مشترک **+ is-a** | قرارداد محض **+ can-do** |

> [!tip] قاعدهٔ سرانگشتی
> **«is a» + استفادهٔ مجدد از کد → کلاس abstract.** **«can do» / قابلیت → interface.** وقتی شک داری، با interface شروع کن — همیشه می‌توانی بعداً یک پایهٔ abstract اضافه کنی.

> [!info] مرتبط
> [[08 - Abstraction]] · [[13 - Interfaces and Required Members]]

---

**قبلی:** [[21 - The this Keyword and JSON]] · **بعدی:** [[23 - Partial, Sealed and Static Classes]]

#csharp/class
