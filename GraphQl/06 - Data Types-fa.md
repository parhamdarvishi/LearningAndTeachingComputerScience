---
title: Data Typeها
lang: fa
dir: rtl
chapter: 6
section: Data Typeها
tags:
  - graphql
  - data-types
  - nullability
  - csharp
created: 2026-11-15
---

> [!abstract] فصل ۰۶ — Data Typeها
> GraphQL فیلدهای **non-nullable** (الزامی) را با `!` علامت می‌زند. C# به‌طور پیش‌فرض
> **برعکس** است — همه چیز non-nullable است مگر اینکه `?` اضافه کنید. این وارونگی منبع شمارهٔ ۱ باگ‌هاست.

# ۰۶ — Data Typeها

## Nullability — دو قرارداد

> از نظر **nullability**، GraphQL فیلدهای *non-nullable* (یا *الزامی*) را با یک **علامت تعجب (`!`)** بعد از type نشان می‌دهد. در مقابل، در **C#**، همهٔ typeها **به‌طور پیش‌فرض non-nullable** هستند. typeهای nullable با **`?`** نشان داده می‌شوند.

| زبان | پیش‌فرض | «می‌تواند null باشد» شبیه | «باید مقدار داشته باشد» شبیه |
| -------- | ------- | ------------------------ | ------------------------------ |
| **GraphQL** | nullable | `String` | `String!` |
| **C#** | non-nullable | `string?` | `string` |

> [!danger] وارونگی
> ```graphql
> name: String          # GraphQL: optional
> name: String!         # GraphQL: required
> ```
> ```csharp
> public string  Name { get; set; }   // C#: required (non-nullable)
> public string? Name { get; set; }   // C#: optional (nullable)
> ```
> همان property را در هر دو زبان بخوانید و **معنا برعکس می‌شود**. همیشه بررسی کنید کدام طرف سیم را می‌خوانید.

## typeهای scalar داخلی

| GraphQL scalar | .NET (Hot Chocolate) | نکته‌ها |
| -------------- | -------------------- | ----- |
| `Int` | `int` | علامت‌دار **۳۲بیتی** — نه ۶۴بیتی |
| `Float` | `double` | IEEE-754 double |
| `String` | `string` | متن UTF-8 |
| `Boolean` | `bool` | `true` / `false` |
| `ID` | `Guid` / `string` | شناسهٔ opaque، به‌شکل string serialize می‌شود |

> [!warning] `Int` ۳۲بیتی است
> یک id از نوع `long` (`9_000_000_000`) در `Int` جا **نمی‌شود**. یا آن را به‌شکل `ID` expose کنید، یا یک `LongType` سفارشی ثبت کنید. سوئیچ بی‌صدا به `Float` دقت بالای 2^53 را از دست می‌دهد.

## خانواده‌های type

| نوع | مثال | هدف |
| ---- | ------- | ------- |
| **Object** | `type Fruit { ... }` | یک چیز با فیلد |
| **Scalar** | `String`، `Int`، `DateTime` | یک مقدار برگ |
| **Enum** | `enum Color { RED }` | مجموعه‌ای ثابت از نام‌ها |
| **Input object** | `input FruitInput { ... }` | شکلی برای **آرگومان‌ها** |
| **Interface** | `interface Node { id: ID! }` | یک قرارداد مشترک |
| **Union** | `union Search = Fruit \| Shop` | یکی از چند object type |
| **List** | `[Fruit!]!` | آرایه‌ای، با nullability خودش |

> [!info] Input در برابر output type
> **object typeها** آن‌هایی هستند که client **می‌گیرد**؛ **input typeها** آن‌هایی هستند که client به‌عنوان آرگومان **می‌فرستد**. نمی‌توان آن‌ها را قاطی کرد — typeهای `input` فقط می‌توانند scallar، enum و typeهای input دیگر داشته باشند.

> [!tip] قاعدهٔ سرانگشتی modelling
> یک field را **non-null (`!`)** فقط وقتی کنید که بتوانید تا ابد *تضمینش کنید*. تبدیل `String` به `String!` بعداً امن است؛ تبدیل `String!` به `String` یک **breaking change** برای هر client سخت‌گیر است.

> [!note] بعدی
> چطور این typeها در listها و ترکیب‌های non-null پیچیده می‌شوند: [[07 - Lists and Non-Null Types]].

---

**قبلی:** [[05 - Schema Definition Language]] · **فهرست:** [[00 - Index]] · **بعدی:** [[07 - Lists and Non-Null Types]]

#graphql/data-types
