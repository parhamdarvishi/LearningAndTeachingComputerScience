---
title: Frameworkهای GraphQL در .NET
lang: fa
dir: rtl
chapter: 9
section: .NET و Hot Chocolate
tags:
  - graphql
  - hotchocolate
  - dotnet
created: 2026-11-15
---

> [!abstract] فصل ۰۹ — .NET و Hot Chocolate
> دو framework مربوط به server برای .NET وجود دارد. مطالب از **Hot Chocolate** استفاده می‌کند؛
> **GraphQL.NET** به‌عنوان *coming soon* فهرست شده است.

# ۰۹ — Frameworkهای GraphQL در .NET

## گزینه‌های منبع

| Framework | وضعیت در مطالب | نکته‌ها |
| --------- | ---------------------- | ----- |
| **Hot Chocolate** | ✅ همانی که همه‌جا استفاده می‌شود | از ChilliCream؛ **code-first** + مبتنی بر annotation؛ همراه با IDE **Banana Cake Pop** |
| **GraphQL.NET** | ⏳ *coming soon* | کتابخانهٔ قدیمی‌تر و سطح‌پایین‌تر؛ schema-first-گرا |

## چرا دوره Hot Chocolate را انتخاب می‌کند

| دلیل | جزئیات |
| ------ | ------ |
| **درجه‌یک در .NET** | روی ASP.NET Core DI، middleware، `ILogger`، `IHttpContextAccessor` بنا شده |
| **Code-first** | کلاس‌های C# شما **خودِ** schema هستند — بدون SDL برای نگهداری دستی |
| **لایهٔ دادهٔ داخلی** | `HotChocolate.Data.EntityFramework` اضافه می‌کند `[UseProjection]`، `[UseFiltering]`، `[UseSorting]` |
| **Tooling** | **Banana Cake Pop** (IDE query)، **Voyager** (گراف schema)، **JSON request batching** |
| **Ecosystem** | `HotChocolate.AspNetCore`، `HotChocolate.Data.EntityFramework`، `GraphQL.Server.Ui.Voyager` |

```text
        your ASP.NET Core app
        ─────────────────────
   builder.Services.AddGraphQLServer()      ← registers the framework
        .AddQueryType<Query>()              ← your C# classes become the schema
        .AddFiltering().AddSorting()        ← optional data features
                 │
                 ▼
   app.MapGraphQL("/graphql")               ← one endpoint, one verb (POST/GET)
```

> [!tip] انتخاب بین این دو
> - نیاز به **تکرار سریع، یکپارچگی با EF Core و tooling خوب** → **Hot Chocolate**.
> - نیاز به **کنترل کامل بر ساخت schema**، یا پورت کردن یک قرارداد legacy از نوع **schema-first** → **GraphQL.NET**.

> [!info] فهرست بسته‌های استفاده‌شده در این پوشه
> `HotChocolate.AspNetCore` · `HotChocolate.Data.EntityFramework` · `GraphQL.Server.Ui.Voyager`

> [!note] بعدی
> نصب آن‌ها و ساختن پروژه: [[10 - Packages and Project Setup]].

---

**قبلی:** [[08 - Anatomy of a GraphQL Operation]] · **فهرست:** [[00 - Index]] · **بعدی:** [[10 - Packages and Project Setup]]

#graphql/hotchocolate
