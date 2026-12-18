---
title: params، in و Copy Semantics
lang: fa
dir: rtl
chapter: 42
section: Runtime، حافظه و مصاحبه
tags:
  - csharp
  - params
  - in
  - copy
created: 2026-11-14
---

> [!abstract] فصل ۴۲ — Runtime، حافظه و مصاحبه
> کلیدواژهٔ **`params`**، modifier **`in`**، و تفاوت بین کپی **سطحی (shallow)** و **عمیق (deep)**.

# ۴۲ — params، in و Copy Semantics

## params

> [!quote] تعریف
> کلیدواژهٔ **`params`** به شما اجازه می‌دهد **تعداد متغیری از آرگومان‌ها** را به یک متد پاس دهید. متد **پارامتر `params` را به‌عنوان یک آرایه** در نظر می‌گیرد، اما می‌توانید **آرگومان‌های جداگانه را بدون ساختن صریح آرایه پاس دهید**.

```csharp
public static int Sum(params int[] numbers)
{
    int total = 0;
    foreach (var n in numbers) total += n;
    return total;
}

Sum();                    // 0
Sum(1, 2, 3);             // 6      — no array created by the caller
Sum(new[] { 4, 5, 6 });   // 15     — an array is fine too
```

| قاعده | جزئیات |
| ---- | ------ |
| موقعیت | باید **آخرین** پارامتر باشد |
| نوع | باید یک **آرایهٔ تک‌بعدی** باشد (یا `ReadOnlySpan<T>` / `IEnumerable<T>` در نسخه‌های جدیدتر) |
| تعداد | فقط **یک** `params` در هر متد |
| Overloadها | یک overload معمولی بدون `params` وقتی مطابقت دارد **ترجیح داده می‌شود** |

> [!tip] چه وقت از آن استفاده **نکن**
> `params` وقتی caller مقادیر را پاس می‌دهد یک آرایه تخصیص می‌دهد. در hot pathها یک overload صریح `ReadOnlySpan<T>` یا خانوادهٔ ثابتی از overloadها را ترجیح بده.

## modifier پارامتر in

> [!question] modifier پارامتر `in` چطور روی value typeها در C# اثر می‌گذارد؟
> کلیدواژهٔ **`in`** برای پاس دادن **value typeها با ارجاع اما جلوگیری از تغییر** استفاده می‌شود. به‌ویژه برای پاس دادن **structهای بزرگ بدون کپی کردنشان** مفید است در حالی که تضمین می‌کند **callee نمی‌تواند مقدار را تغییر دهد**.

```csharp
public readonly struct Matrix4x4 { /* 16 doubles = 128 bytes */ }

public static double Trace(in Matrix4x4 m)     // no 128-byte copy, read-only
{
    // m[0,0] = 0;  ❌ compile error — in-parameters are read-only
    return m[0, 0] + m[1, 1] + m[2, 2] + m[3, 3];
}
```

| Modifier | مقدار را کپی می‌کند؟ | callee می‌تواند تغییر دهد؟ |
| -------- | ----------------- | ------------------ |
| *(هیچ)* | ✅ بله | روی کپی خودش |
| `ref` | ❌ خیر | ✅ بله |
| `out` | ❌ خیر | ✅ بله (باید مقدار بدهد) |
| **`in`** | ❌ خیر | ❌ خیر |

## کپی سطحی در برابر کپی عمیق

> [!question] تفاوت‌های کلیدی کپی سطحی و عمیق در C# چیستند؟
> یک **کپی سطحی** object **سطح بالا** را تکرار می‌کند، اما هر **ارجاع درون آن object همچنان به objectهای اصلی اشاره می‌کند**. یک **کپی عمیق** object **و همهٔ objectهایی که به آن‌ها ارجاع می‌دهد** را تکرار می‌کند، یک **کپی کاملاً مستقل** می‌سازد.

```csharp
public class Order
{
    public string Number { get; set; } = "";
    public List<string> Items { get; set; } = new();
    public Address ShipTo { get; set; } = new();

    // SHALLOW — Items and ShipTo are shared with the original!
    public Order ShallowCopy() => (Order)MemberwiseClone();

    // DEEP — new nested objects
    public Order DeepCopy() => new()
    {
        Number = Number,
        Items = new List<string>(Items),
        ShipTo = new Address { City = ShipTo.City, Street = ShipTo.Street }
    };
}
```

```text
original ──► Order{ Items ──► [list] , ShipTo ──► Address }
shallow  ──► Order{ Items ──┘ , ShipTo ──┘ }          ← shared references ⚠️
deep     ──► Order{ Items ──► [copy] , ShipTo ──► Address(copy) }   ← independent ✅
```

| | **Shallow** | **Deep** |
| --- | ----------- | -------- |
| کپی می‌کند | فقط سطح بالا | کل گراف object |
| ارجاع‌های تودرتو | **مشترک** | تکرارشده |
| هزینه | سریع | کند، سنگین از حافظه |
| ریسک | تغییرها بین کپی‌ها نشت می‌کنند | چرخه‌ها نیاز به مراقبت دارند (`ReferenceEqualityComparer`) |
| در C# | `MemberwiseClone()`، `with` روی record *(سطحی)* | کپی دستی، serialize/deserialize، کتابخانهٔ deep-clone |

> [!danger] `with` روی record یک کپی **سطحی** است
> ```csharp
> var a = new Order { Items = new List<string> { "x" } };
> var b = a with { };          // b.Items IS a.Items — same list!
> b.Items.Add("y");            // a.Items now has "y" too
> ```

> [!info] مرتبط
> معنای پارامتر: [[34 - Parameter Passing]] · دادهٔ تودرتوی immutable: [[33 - Immutable Types]]

---

**قبلی:** [[41 - Disposable, Volatile and Async Streams]] · **بعدی:** [[43 - Garbage Collector and Performance]]

#csharp/parameters
