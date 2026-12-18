---
title: کلاس‌های Partial، Sealed و Static
lang: fa
dir: rtl
chapter: 23
section: انواع کلاس و توسعه‌پذیری
tags:
  - csharp
  - partial
  - sealed
  - static
created: 2026-11-14
---

> [!abstract] فصل ۲۳ — انواع کلاس و توسعه‌پذیری
> سه گونهٔ کلاس: **partial** (بین فایل‌ها تقسیم‌شده)، **sealed** (بسته برای ارث‌بری)، **static** (بدون هیچ instance).

# ۲۳ — کلاس‌های Partial، Sealed و Static

## کلاس Partial

> [!quote] تعریف
> یک **کلاس partial** به شما اجازه می‌دهد **propertyها، متدها و eventهایش را بین چند فایل منبع تقسیم کنید**؛ در **زمان compile** این فایل‌ها **در یک کلاس واحد ترکیب می‌شوند**.

```csharp
// Customer.Properties.cs
public partial class Customer
{
    public required string FirstName { get; init; }
    public required string LastName  { get; init; }
}

// Customer.Methods.cs
public partial class Customer
{
    public string FullName => $"{FirstName} {LastName}";
    public void Save() => /* ... */;
}
```

### نکات کلیدی

- باید در **هر بخش** کلاس از کلیدواژهٔ **`partial`** استفاده کنید.
- **نام همهٔ بخش‌ها** باید یکسان باشد، اما **نام فایل منبع** هر بخش می‌تواند متفاوت باشد.
- همهٔ بخش‌ها باید در **همان namespace** باشند.
- هر بخش باید در **همان assembly / DLL** باشد — نمی‌توانید یک کلاس partial را بین دو پروژهٔ class-library مختلف بسازید.
- هر بخش باید **همان دسترسی (accessibility)** را داشته باشد.
- اگر **ارث‌بری یا یک interface** را روی یک بخش اعمال کنید، **کل کلاس** آن را می‌گیرد (همهٔ بخش‌ها).
- اگر بخشی **`sealed`** باشد، **کل کلاس** sealed می‌شود.
- اگر بخشی **`abstract`** باشد، **کل کلاس** abstract می‌شود.
- *(منبع می‌گوید «ارث‌بری نمی‌تواند روی کلاس‌های partial اعمال شود» — در C#، ارث‌بری **روی نوع به‌عنوان یک کل** اعمال می‌شود، که نکتهٔ بعدی آن را روشن می‌کند.)*

> [!info] خود کامپایلر کجا کلاس partial استفاده می‌کند
> - **فایل‌های designer در WinForms / WPF** (`Form1.Designer.cs`) — کد شما + کد تولیدشده.
> - **Source generatorها** — بخش دومی به کلاس شما اضافه می‌کنند.
> - نوع‌های **`record`** — کامپایلر یک بخش equality تولید می‌کند.

## کلاس Sealed

> [!quote] تعریف
> **کلاس‌های sealed** برای **محدود کردن قابلیت ارث‌بری** در برنامه‌نویسی شی‌گرا استفاده می‌شوند. وقتی کلاسی به‌عنوان **sealed** تعریف شد، **نمی‌تواند ارث‌بری شود**.

### نکات کلیدی

- کلاس sealed با کلیدواژهٔ **`sealed`** ساخته می‌شود.
- **Access modifierها** روی خود کلاس sealed اعمال **نمی‌شوند** *(یعنی `sealed` با دسترسی خود کلاس ترکیب می‌شود — `public sealed class`، هرگز فقط `sealed`)*.
- برای دسترسی به اعضای sealed، باید **objectی** از کلاس بسازید.

```csharp
public sealed class Money          // no class can derive from Money
{
    public decimal Amount { get; init; }
    public string Currency { get; init; } = "USD";
}
```

> [!tip] چرا sealed؟
> sealed کردن **از ارث‌بری ناخواسته جلوگیری می‌کند**، به JIT اجازه می‌دهد فراخوانی‌ها را devirtualise کند، و قصد را مستند می‌کند. یک `sealed override` **از override بیشتر** یک عضو virtual جلوگیری می‌کند — ببینید [[35 - Packages, virtual and override]].

## کلاس Static

> [!quote] تعریف
> یک **کلاس static** **فقط اعضای static** دارد و **نمی‌تواند sample شود**. برای ارائهٔ **متدهای کمکی یا constantهای** قابل دسترسی **بدون ساختن objectی** از کلاس استفاده می‌شود.

```csharp
public static class StringExtensions
{
    public static bool IsNullOrBlank(this string? value)
        => string.IsNullOrWhiteSpace(value);
}
```

| محدودیت | کلاس static |
| ----------- | ------------ |
| ساختن instance | ❌ |
| ارث‌بری از آن | ❌ |
| ارث‌بری از کلاس دیگر | ❌ |
| اعضای instance | ❌ |
| Static constructor | ✅ |
| Interfaceها | ❌ |

> [!info] مرتبط
> [[16 - Static]] · [[45 - Static in Memory]]

---

**قبلی:** [[22 - Classes and Abstract Classes]] · **بعدی:** [[24 - Extension Methods]]

#csharp/class
