---
title: Expression-Bodied Memberها و const
lang: fa
dir: rtl
chapter: 20
section: کلاس‌ها و اعضا
tags:
  - csharp
  - syntax
  - const
  - readonly
created: 2026-11-14
---

> [!abstract] فصل ۲۰ — کلاس‌ها و اعضا
> کوتاه‌نویسی `=>`، سپس **`const` در برابر `readonly`** — یکی از پرپرسیده‌ترین سؤال‌های C#.

# ۲۰ — Expression-Bodied Memberها و const

## Expression-bodied memberها

> [!quote] تعریف
> expression-bodied memberها وقتی پیاده‌سازی یک **عبارت واحد** است، **syntax فشرده‌ای** برای متدها، propertyها و اعضای دیگر فراهم می‌کنند. کد را ساده و خوانایی را بهتر می‌کنند.

```csharp
public class Circle
{
    public double Radius { get; init; }

    public double Area => Math.PI * Radius * Radius;          // property
    public double Diameter() => Radius * 2;                   // method
    public void Shrink(double by) => Radius -= by; /* ... */  // works for void too
    public override string ToString() => $"Circle({Radius})"; // override
    public static Circle Unit => new() { Radius = 1 };        // static
}
```

| عضو | فرم expression-bodied |
| ------ | ---------------------- |
| متد | `public int Square(int x) => x * x;` |
| property (فقط get) | `public int Count => _items.Count;` |
| property با accessor | `public int X { get => _x; init => _x = value; }` |
| Constructor | `public Point(int x, int y) => (_x, _y) = (x, y);` |
| Destructor | `~Point() => Console.WriteLine("bye");` |
| Indexer | `public int this[int i] => _items[i];` |

> [!tip] چه وقت از `=>` استفاده **نکن**
> فقط برای یک **عبارت واحد** استفاده کن. بدنه‌های چنددستوری، `try`/`catch`، حلقه‌ها و زنجیره‌های `if`/`else` جایشان بدنهٔ عادی `{ }` است.

## const

> [!quote] تعریف
> **`const`** مقادیر **تغییرناپذیری که در زمان compile معلوم‌اند** و **در طول عمر برنامه تغییر نمی‌کنند** را اعلام می‌کند.

```csharp
const double Pi = 3.14159;
```

### محدودیت‌ها

- **نمی‌توانید** برای **پارامترها** از constant استفاده کنید.
- **نمی‌توانید** برای **مقدار برگشتی** از constant استفاده کنید.
- یک constant **نمی‌تواند به یک object ارجاع دهد** (فقط primitiveها، `string`، `null` و enumهای زمان compile).
- برای constant کردن یک **field**، هنگام استفاده باید نام کلاس اعلان‌کننده را هم بنویسید.

```csharp
Console.WriteLine($"{bob.Name} is a {Person.Species}");   // Person.Species — class name required
```

## const در برابر readonly

> [!question] تفاوت `const` و `readonly` در C# چیست، و چه وقت از کدام استفاده می‌کنید؟
> **`const`** یک **ثابت زمان compile** است: مقدارش ثابت و در زمان compile معلوم است و نمی‌تواند تغییر کند. باید **در زمان اعلان مقداردهی شود**.
> **`readonly`** یک **ثابت زمان اجرا** است که می‌تواند **در زمان اعلان یا درون یک constructor** مقدار بگیرد. `readonly` اجازه می‌دهد مقادیر را **به‌صورت پویا در هنگام ساختن object** مقداردهی کنید اما پس از آن از تغییر جلوگیری می‌کند.

| | `const` | `readonly` |
| --- | ------- | ---------- |
| ارزیابی | زمان compile | زمان اجرا |
| می‌تواند `static` باشد؟ | به‌طور ضمنی static | هر دو (`static readonly` یا instance) |
| نوع‌های مجاز | primitiveها، `string`، `enum`، `null` | **هر** نوعی |
| می‌توان برای مقدارش متد صدا زد | ❌ | ✅ |
| قابل انتساب در constructor | ❌ | ✅ |
| ذخیره به ازای هر instance | خیر | بله (مگر static) |
| تغییرش باعث rebuild callerها می‌شود | ✅ (مقدار در مصرف‌کننده جاسازی می‌شود) | ❌ |

```csharp
public class Report
{
    public const string Title = "Sales";                  // compile-time
    public static readonly DateTime CreatedAt = DateTime.UtcNow;   // runtime
    public readonly Guid Id = Guid.NewGuid();             // per instance

    public Report() { /* Id may be reassigned here */ }
}
```

> [!danger] تلهٔ versioning در `const`
> چون مقادیر `const` در زمان compile **در assembly مصرف‌کننده کپی می‌شوند**، تغییر یک `public const` در یک library روی clientهای از قبل کامپایل‌شده **اثری ندارد** تا وقتی **rebuilt** شوند. برای مقادیر API عمومی، `static readonly` را ترجیح دهید.

---

**قبلی:** [[19 - Properties, Indexers and Accessors]] · **بعدی:** [[21 - The this Keyword and JSON]]

#csharp/syntax
