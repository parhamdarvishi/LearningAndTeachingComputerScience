---
title: اصول SOLID
lang: fa
dir: rtl
chapter: 39
section: تست، Delegateها و SOLID
tags:
  - csharp
  - solid
  - design-principles
created: 2026-11-14
---

> [!abstract] فصل ۳۹ — تست، Delegateها و SOLID
> پنج اصل، هر کدام با مثال حل‌شده‌اش — **SRP**، **OCP**، **LSP**، **ISP** و **DIP**.

# ۳۹ — اصول SOLID

| حرف | اصل | شکل کوتاه |
| :----: | --------- | ---------- |
| **S** | Single Responsibility | یک کار برای هر کلاس |
| **O** | Open / Closed | توسعه بده، تغییر نده |
| **L** | Liskov Substitution | زیرنوع باید قابل جایگزینی باشد |
| **I** | Interface Segregation | interfaceهای کوچک و متمرکز |
| **D** | Dependency Inversion | به abstractionها وابسته باش |

## Single Responsibility Principle (SRP)

> [!quote] تعریف
> یک کلاس باید **فقط یک دلیل برای تغییر** داشته باشد، یعنی باید **فقط یک کار یا مسئولیت** داشته باشد.

> [!example] `ReportGenerator` / `ReportPrinter`
> `ReportGenerator` مسئول **تولید** گزارش است، و `ReportPrinter` مسئول **چاپ** گزارش. این با **جداسازی مسئولیت‌ها** از SRP پیروی می‌کند.

```csharp
// ❌ two reasons to change: report content AND printing
public class ReportGenerator
{
    public string Build() => "...";
    public void Print(string report) => /* printer driver details */;
}

// ✅ each class has exactly one reason to change
public class ReportGenerator { public string Build() => "..."; }
public class ReportPrinter   { public void Print(string report) { /* ... */ } }
```

> [!tip] آزمون
> جمله را تمام کن: *«این کلاس وقتی تغییر می‌کند که …»* — اگر به **«و»** نیاز داری، کلاس مسئولیت‌های زیادی دارد.

## Open/Closed Principle (OCP)

> [!quote] تعریف
> موجودیت‌های نرم‌افزاری (کلاس‌ها، moduleها، تابع‌ها) باید **باز برای توسعه، اما بسته برای تغییر** باشند.

> [!example] `Shape`
> کلاس `Shape` با افزودن شکل‌های جدید (مثل `Circle` و `Rectangle`) **باز برای توسعه** است، اما خود کلاس پایهٔ `Shape` **نیازی به تغییر ندارد**.

```csharp
public abstract class Shape
{
    public abstract double Area();
}

public class Circle    : Shape { public double R { get; init; } public override double Area() => Math.PI * R * R; }
public class Rectangle : Shape { public double W { get; init; } public double H { get; init; } public override double Area() => W * H; }
// adding Triangle later changes NOTHING in Shape or in existing shapes
```

> [!warning] بوی بد `switch`
> `switch (shape.Type) { case "circle": … case "square": … }` باید برای **هر** شکل جدید ویرایش شود. این یک **نقض کلاسیک OCP** است — polymorphism راه‌حل است.

## Liskov Substitution Principle (LSP)

> [!quote] تعریف
> objectهای یک **superclass** باید **قابل جایگزینی با objectهای یک زیرکلاس** باشند بدون تأثیر بر **درستی** برنامه.

> [!example] شترمرغ
> کلاس `Ostrich` **LSP را نقض می‌کند** چون هنگام تلاش برای `Fly()` **exception می‌دهد**. جانشین مناسبی برای کلاس `Bird` **نیست**.

```csharp
public abstract class Bird
{
    public abstract void Fly();          // ← the flawed design
}

public class Ostrich : Bird
{
    public override void Fly() => throw new NotSupportedException();   // LSP broken
}

// ✅ fix: split the hierarchy by capability
public abstract class Bird { }
public interface IFlyingBird { void Fly(); }
public class Ostrich : Bird { }
public class Sparrow : Bird, IFlyingBird { public void Fly() { /* ... */ } }
```

> [!danger] LSP یک قرارداد است، نه یک قاعدهٔ syntax
> کامپایلر با خوشحالی override را می‌پذیرد. درستی **در زمان اجرا** می‌شکند — که نقض LSP را جزو پرهزینه‌ترین باگ‌های طراحی می‌کند.

## Interface Segregation Principle (ISP)

> [!quote] تعریف
> clientها **نباید مجبور شوند به متدهایی که استفاده نمی‌کنند وابسته باشند**. interfaceهای بزرگ را به **کوچک‌تر و خاص‌تر** تقسیم کنید.

> [!example] `IPrinter` و `IScanner`
> `IPrinter` و `IScanner` **interfaceهای جداگانه** هستند. یک چاپگر ساده نیازی به پیاده‌سازی قابلیت اسکن ندارد — و این مطابق ISP است.

```csharp
// ❌ one fat interface
public interface IMultiFunction { void Print(); void Scan(); void Fax(); }

// ✅ small, focused contracts
public interface IPrinter { void Print(); }
public interface IScanner { void Scan(); }

public class SimplePrinter : IPrinter { public void Print() { /* ... */ } }
```

> [!tip] interface چاق = `NotSupportedException`
> هر بار که در پیاده‌سازی یک interface `throw new NotSupportedException()` می‌نویسی، ISP به تو می‌گوید interface بیش از حد بزرگ است.

---

**قبلی:** [[38 - Runtime vs Compile Time]] · **بعدی:** [[40 - Lock, Covariance and Contravariance]]

#csharp/solid
