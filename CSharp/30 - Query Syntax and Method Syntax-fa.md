---
title: Query Syntax و Method Syntax
lang: fa
dir: rtl
chapter: 30
section: LINQ و ناهمگامی
tags:
  - csharp
  - linq
  - lambda
created: 2026-11-14
---

> [!abstract] فصل ۳۰ — LINQ و ناهمگامی
> دو راه نوشتن یک query LINQ — و این حقیقت که **کامپایلر یکی را به دیگری تبدیل می‌کند**.

# ۳۰ — Query Syntax و Method Syntax

## دو راه

> [!quote] از منبع
> **دو راه اساسی** برای نوشتن یک query LINQ روی collection `IEnumerable` یا منبع داده `IQueryable` وجود دارد:
> ۱. **Query Syntax** (یا *Query Expression Syntax*)
> ۲. **Method Syntax** (یا *Method Extension Syntax* یا *Fluent*)

## Query Syntax

> [!quote] تعریف
> query syntax **شبیه SQL** (Structured Query Language) است و **درون کد C# یا VB** تعریف می‌شود.

```csharp
var teenagers =
    from s in students
    where s.Age is > 12 and < 20
    orderby s.Age
    select new { s.StudentId, s.StudentName, s.Age };
```

| Clause | معادل SQL |
| ------ | -------------- |
| `from` | `FROM` |
| `where` | `WHERE` |
| `orderby [ascending / descending]` | `ORDER BY` |
| `group … by … into` | `GROUP BY` |
| `join … on … equals …` | `JOIN` / `ON` |
| `select` / `select new { … }` | `SELECT` (projection) |
| `let` | یک متغیر موقت در query |

## Method syntax در LINQ

> [!quote] تعریف
> **Method syntax** (که **fluent syntax** هم نامیده می‌شود) از **متدهای extension** موجود در کلاس static **`Enumerable`** یا **`Queryable`** استفاده می‌کند — شبیه نحوهٔ صدا زدن متد extension هر کلاس.

> [!important] کامپایلر در زمان compile، query syntax را به method syntax تبدیل می‌کند.
> ```csharp
> // query syntax
> var result = from s in stringList where s.Contains("Tutorials") select s;
>
> // method syntax — what the compiler actually emits
> var result = stringList.Where(s => s.Contains("Tutorials"));
> ```

## ساختار یک query با method syntax

```csharp
var result = stringList.Where(s => s.Contains("Tutorials"));
//           ──────────  ───── ─────────────────────────
//           collection  extension method   lambda expression
```

```text
  source collection  →  extension method  →  lambda expression  →  result (lazy)
     stringList            .Where                s => s.Contains(…)
```

## عبارت Lambda

> [!quote] تعریف
> **C# 3.0 (.NET 3.5)** عبارت **lambda** را همراه با LINQ معرفی کرد. عبارت lambda روشی **کوتاه‌تر برای نمایش یک متد ناشناس (anonymous method)** با syntax ویژه است.

```csharp
Func<int, int> square = x => x * x;              // expression lambda
Func<int, int, int> add = (a, b) => a + b;       // two parameters
Action<string> print = s => Console.WriteLine(s);// no return value
Func<int, string> describe = n =>                // statement lambda
{
    return n > 0 ? "positive" : "not positive";
};
```

| Syntax | معنا |
| ------ | ------- |
| `x => x * 2` | ورودی `x`، خروجی عبارت |
| `(a, b) => a + b` | دو ورودی |
| `() => 42` | بدون ورودی |
| `(int x) => x` | نوع صریح پارامتر |
| `s => { … }` | بدنهٔ statement، نیاز به `return` |

> [!tip] query syntax یا method syntax؟
> - **Query syntax** برای **joinها، `let` و چند `from`** برنده است — آنجا بسیار خوانا‌تر است.
> - **Method syntax** برای **بقیهٔ چیزها** برنده است — بیشتر operatorها (`First`، `Any`، `GroupBy`، `SelectMany`…) فقط آنجا وجود دارند.
> - آن‌ها **معادل‌اند**؛ آزادانه درون همان متد ترکیبشان کنید.

> [!info] مرتبط
> [[28 - LINQ]] · [[37 - Delegates, Func and Action]]

---

**قبلی:** [[29 - LINQ API Enumerable and Queryable]] · **بعدی:** [[31 - async await and foreach Internals]]

#csharp/linq
