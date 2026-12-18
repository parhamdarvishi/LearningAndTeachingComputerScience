---
title: LINQ
lang: fa
dir: rtl
chapter: 28
section: LINQ و ناهمگامی
tags:
  - csharp
  - linq
created: 2026-11-14
---

> [!abstract] فصل ۲۸ — LINQ و ناهمگامی
> **Language-Integrated Query**: query روی objectها، SQL، XML و غیره با یک syntax — به‌علاوهٔ تاریخِ اینکه *چرا* وجود دارد.

# ۲۸ — LINQ

## LINQ چیست؟

> [!quote] تعریف
> **Language-Integrated Query (LINQ)** مجموعه‌ای قدرتمند از فناوری‌ها بر پایهٔ **ادغام قابلیت‌های query مستقیماً در زبان C#** است. queryهای LINQ یک **ساختار زبانی درجه‌یک** در C# .NET هستند، مثل کلاس‌ها، متدها و eventها.
>
> این‌ها را فراهم می‌کند: **LINQ to Objects**، **LINQ to SQL**، **LINQ to XML**.
> LINQ یک **syntax یکنواخت query** در C# و VB.NET برای بازیابی داده از **منابع و قالب‌های مختلف** است.

## LINQ providerها

```text
Object collection      ──────► LINQ to Objects
ADO.NET DataSet        ──────► LINQ to DataSet
XML document           ──────► LINQ to XML
Entity Framework       ──────► LINQ to Entities
SQL database           ──────► LINQ to SQL
Other data sources     ──────► by implementing the provider interfaces
```

> [!info] یک query، بسیاری منبع
> developer **یک** syntax می‌نویسد؛ هر provider آن را به زبان query بومی منبع ترجمه می‌کند (SQL، XPath، حلقه‌های درون حافظه…).

## نتیجه‌ها object هستند

> [!quote] از منبع
> queryهای LINQ **نتیجه‌ها را به‌عنوان object برمی‌گردانند**. این به شما اجازه می‌دهد روی مجموعه‌نتیجه یک **رویکرد شی‌گرا** داشته باشید و **نگران تبدیل قالب‌های مختلف نتیجه به object نباشید**.

## تاریخچه — چرا LINQ وجود دارد (ترجمه)

> [!note] سه گام در تحول query کردن
> **۱. پیش از C# 3** — فقط می‌توانستیم آیتم‌های موردنظر را از منبع داده با **حلقه‌ها** و شرط‌ها استخراج کنیم. کار می‌کرد، اما **بهینه و خوانا نبود**.
>
> **۲. C# 2** — قابلیتی به نام **delegate** اضافه شد که به ما اجازه داد آیتم موردنظر را **بدون نیاز به شرط درون حلقه** پیدا کنیم.
>
> **۳. C# 3** — این حس باقی ماند که **راه‌های بهتری** می‌تواند باشد، پس C# 3 قابلیت‌های زیر را برای کلاس‌های `Program` معرفی کرد (کد زیر را ببینید).

```csharp
class Program
{
    static void Main(string[] args)
    {
        Student[] studentArray =
        {
            new Student() { StudentID = 1, StudentName = "John",  age = 18 },
            new Student() { StudentID = 2, StudentName = "Steve", age = 21 },
            new Student() { StudentID = 3, StudentName = "Bill",  age = 25 },
            new Student() { StudentID = 4, StudentName = "Ram",   age = 20 },
            new Student() { StudentID = 5, StudentName = "Ron",   age = 31 },
            new Student() { StudentID = 6, StudentName = "Chris", age = 17 },
            new Student() { StudentID = 7, StudentName = "Rob",   age = 19 },
        };

        // Use LINQ to find teenager students
        Student[] teenAgerStudents = studentArray
            .Where(s => s.age > 12 && s.age < 20)
            .ToArray();

        // Use LINQ to find the first student whose name is Bill
        Student bill = studentArray
            .Where(s => s.StudentName == "Bill")
            .FirstOrDefault();

        // Use LINQ to find the student whose StudentID is 5
        Student student5 = studentArray
            .Where(s => s.StudentID == 5)
            .FirstOrDefault();
    }
}
```

قابلیت‌های C# 3 که این را ممکن کرد:

| قابلیت | نقش |
| ------- | ---- |
| **متد extension** | `.Where(...)` به هر `IEnumerable<T>` *اضافه* می‌شود — ببینید [[24 - Extension Methods]]. |
| **عبارت lambda** | `s => s.age > 12` — شرط به‌عنوان مقدار. |
| **درخت عبارت (expression tree)** | lambda به‌عنوان یک ساختار داده که provider می‌تواند به SQL ترجمه کند. |
| **نوع ناشناس (anonymous type)** | `select new { s.Name, s.Age }` — شکلی که در لحظه تعریف می‌شود. |
| **عبارت query** | syntax `from … where … select`. |

## مزایای LINQ

| مزیت | معنا |
| --------- | ------------- |
| **زبان آشنا** | developerها **مجبور نیستند** برای هر منبع داده یا قالب، یک زبان query جدید یاد بگیرند. |
| **کدنویسی کمتر** | مقدار کد را در مقایسه با رویکرد سنتی کم می‌کند. |
| **کد خوانا** | درک و نگهداشت برای سایر developerها آسان‌تر. |
| **query استاندارد** | **همان syntax LINQ** در چند منبع داده کار می‌کند. |
| **ایمنی زمان compile** | بررسی نوع objectها **در زمان compile**. |
| **پشتیبانی IntelliSense** | تکمیل کامل برای collectionهای generic. |
| **شکل‌دهی به داده** | می‌توانید داده را **در شکل‌های مختلف** بازیابی کنید (`select` / projection). |

> [!tip] LINQ به‌صورت lazy ارزیابی می‌شود
> یک call `Where(...)` یک query می‌سازد؛ داده فقط وقتی خوانده می‌شود که آن را شمارش کنید (`foreach`، `ToList`، `Count`، `First`…). به همین دلیل دو بار صدا زدن `ToList()` دو برابر هزینه دارد.

ادامه با API: [[29 - LINQ API Enumerable and Queryable]] و [[30 - Query Syntax and Method Syntax]].

---

**قبلی:** [[27 - Linked, Queue, Stack and Set Collections]] · **بعدی:** [[29 - LINQ API Enumerable and Queryable]]

#csharp/linq
