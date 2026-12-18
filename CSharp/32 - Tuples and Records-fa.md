---
title: Tupleها و Recordها
lang: fa
dir: rtl
chapter: 32
section: انواع داده و پارامترها
tags:
  - csharp
  - tuple
  - record
created: 2026-11-14
---

> [!abstract] فصل ۳۲ — انواع داده و پارامترها
> برگرداندن بیش از یک مقدار — و نوع **`record`** برای مدل‌های داده، با عبارت `with`.

# ۳۲ — Tupleها و Recordها

## Tuple در C#

> [!quote] تعریف
> یک **tuple** در C# یک ساختار داده است که **راهی آسان برای نمایش یک مجموعهٔ دادهٔ واحد** فراهم می‌کند. کلاس `System.Tuple` متدهای static برای ساختن objectهای tuple فراهم می‌کند.

> [!info] چرا tupleها وجود دارند
> اگر در C# بخواهید **چند مقدار را از یک متد برگردانید**، **سه راه** برای این کار **بدون tuple** وجود دارد:
> ۱. استفاده از **پارامترهای `out`**.
> ۲. استفاده از یک نوع **class، struct یا record**.
> ۳. **نوع‌های ناشناس (anonymous type)** که از طریق نوع برگشتی **`dynamic`** برگردانده می‌شوند.

> [!quote] Value tupleها (C# 7)
> tupleها در C# یک **ساختار دادهٔ سبک** برای **گروه‌بندی چند مقدار** هستند. **C# 7.0** **value tuple**ها را معرفی کرد که **قابل تغییر (mutable)** هستند و **نام‌گذاری فیلدها** را ممکن می‌کنند.

```csharp
public (int, string) GetPerson()
{
    return (1, "John Doe");
}

var person = GetPerson();
Console.WriteLine($"ID: {person.Item1}, Name: {person.Item2}");
```

نسخهٔ نام‌دار — در محل call بسیار خواناتر:

```csharp
public (int Id, string Name) GetPerson() => (1, "John Doe");

var person = GetPerson();
Console.WriteLine($"ID: {person.Id}, Name: {person.Name}");
```

## tupleها به ما چه اجازه می‌دهند

- **ساختن، دسترسی و دستکاری یک مجموعهٔ داده.**
- **برگرداندن یک مجموعهٔ داده از یک متد بدون استفاده از پارامتر `out`.**
- **پاس دادن چند مقدار به یک متد از طریق یک پارامتر واحد.**

| | بدون tuple | با tuple |
| --- | ------------- | ---------- |
| برگرداندن دو مقدار | پارامترهای `out` یا کلاس جدید | `(int Id, string Name)` |
| فهرست پارامتر | `void F(int id, string name)` | `void F((int Id, string Name) p)` |
| نوع | باید اعلام شود | داخلی، `ValueTuple` |

> [!warning] tupleها مقدارند، نه مدل
> یک tuple **نام، مستندسازی و رفتار ندارد**. آن را برای ترکیب‌های **خصوصی، محلی و کوتاه‌عمر** استفاده کنید. برای هر چیزی که از مرز API عبور می‌کند، یک **`record`** تعریف کنید.

## Record

> [!quote] تعریف
> در C#، نوع **`record`** وقتی استفاده می‌شود که بخواهید **نوع‌های مرجع immutable** بسازید که به‌ویژه برای این‌ها مناسب‌اند:
> - **مدل‌های داده**
> - **برابری بر اساس مقدار (value-based equality)**
> - **تطبیق الگو (pattern matching)**
> - **syntax فشرده**

```csharp
public record Customer(int Id, string FirstName, string LastName);
// compiler generates: constructor, init-only properties, Equals, GetHashCode, ToString, Deconstruct

var a = new Customer(1, "Frodo", "Baggins");
var b = new Customer(1, "Frodo", "Baggins");

Console.WriteLine(a == b);   // True — VALUE-based equality, not reference
```

## عبارت `with`

> [!quote] تعریف
> عبارت **`with`** در **C# 9.0** به شما اجازه می‌دهد **نمونهٔ جدیدی از یک record بسازید** در حالی که **مقادیر را از یک record موجود کپی می‌کنید** و **فقط propertyهای مشخصی را تغییر می‌دهید**. این برای **حفظ immutability** در حین **تغییر مقادیر انتخاب‌شده** مفید است.

```csharp
var frodo = new Customer(1, "Frodo", "Baggins");
var sam   = frodo with { FirstName = "Sam" };    // new object, Id & LastName copied
```

## چه وقت به‌جای class یا struct از record استفاده کنیم

> [!question] از منبع
> در سناریوهای زیر استفاده از **record** به‌جای **class** یا **struct** را در نظر بگیرید:
> - می‌خواهید یک **مدل داده که به برابری مقداری وابسته است** تعریف کنید.
> - می‌خواهید نوعی تعریف کنید که **objectهای آن immutable هستند**.

| | `class` | `struct` | `record` |
| --- | ------- | -------- | -------- |
| نوع | reference type | value type | reference type (یا `record struct`) |
| برابری | reference | value (اگر override شود) | **value** |
| `ToString()` | نام نوع | نام نوع | **اعضا را چاپ می‌کند** |
| عبارت `with` | ❌ | ❌ | ✅ |
| تغییرپذیری | پیش‌فرض قابل تغییر | پیش‌فرض قابل تغییر | **پیش‌فرض init-only** |
| کاربرد معمول | رفتار | مقدار کوچک | **داده / DTO / پیام** |

> [!tip] قاعدهٔ سرانگشتی `record`
> **«آیا این یک مقدار است که با داده‌اش توصیف می‌شود؟»** → record. **«آیا این یک object با هویت و رفتار است؟»** → class. برای immutability مبتنی بر مقدار ببینید [[33 - Immutable Types]].

---

**قبلی:** [[31 - async await and foreach Internals]] · **بعدی:** [[33 - Immutable Types]]

#csharp/records
