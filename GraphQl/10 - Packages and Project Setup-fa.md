---
title: Packageها و راه‌اندازی پروژه
lang: fa
dir: rtl
chapter: 10
section: .NET و Hot Chocolate
tags:
  - graphql
  - hotchocolate
  - dotnet
  - setup
created: 2026-11-15
---

> [!abstract] فصل ۱۰ — .NET و Hot Chocolate
> یک **web project** بسازید، **سه بستهٔ GraphQL** (به‌همراه EF Core) نصب کنید، سپس
> server را ثبت و endpoint را map کنید — همین تمام راه‌اندازی است.

# ۱۰ — Packageها و راه‌اندازی پروژه

## گام‌های منبع

1. **یک web project بسازید**
2. **چند بستهٔ GraphQL نصب کنید**
   - `HotChocolate.AspNetCore`
   - `HotChocolate.Data.EntityFramework`
   - `GraphQL.Server.Ui.Voyager`
3. **بسته‌های EF را نصب کنید**

## با CLI

```powershell
dotnet new web -n GraphQLDemo
cd GraphQLDemo
```

```powershell
# ① the GraphQL server
dotnet add package HotChocolate.AspNetCore

# ② EF Core integration: projection / filtering / sorting over IQueryable
dotnet add package HotChocolate.Data.EntityFramework

# ③ the Voyager schema-visualizer UI
dotnet add package GraphQL.Server.Ui.Voyager

# ④ EF Core itself (provider of your choice)
dotnet add package Microsoft.EntityFrameworkCore.SqlServer
```

> [!info] هر بسته چه می‌کند
> | بسته | چه چیزی می‌دهد |
> | ------- | --------- |
> | `HotChocolate.AspNetCore` | `AddGraphQLServer()`، `MapGraphQL()`، Banana Cake Pop |
> | `HotChocolate.Data.EntityFramework` | `[UseProjection]`، `[UseFiltering]`، `[UseSorting]` |
> | `GraphQL.Server.Ui.Voyager` | صفحهٔ گراف schema در `/graphql-voyager` |
> | `Microsoft.EntityFrameworkCore.*` | `DbContext` و provider |

## ثبت server و map کردن endpoint

```csharp
var builder = WebApplication.CreateBuilder(args);

builder.Services
    .AddGraphQLServer()
    .AddQueryType<Query>();

var app = builder.Build();

app.MapGraphQL();

app.Run();
```

> [!example] هر خط چه می‌کند
> - `AddGraphQLServer()` — **executor** مربوط به GraphQL، سازندهٔ schema و همهٔ سرویس‌های DI را ثبت می‌کند.
> - `.AddQueryType<Query>()` — **`Query`** را به‌عنوان root type *خواندن* اعلام می‌کند؛ متدهای عمومی‌اش به fieldهای schema تبدیل می‌شوند.
> - `MapGraphQL()` — **یک** HTTP endpoint (پیش‌فرض `/graphql`) expose می‌کند که **`POST`** (و `GET` برای queryها در development) را می‌پذیرد.

## نتیجه

```text
GET  /graphql            → Banana Cake Pop (the query IDE, in development)
POST /graphql            → the GraphQL endpoint (queries + mutations)
GET  /graphql-voyager    → the schema graph (if you mapped the Voyager UI)
```

> [!warning] `MapGraphQL()` پیش از `MapControllers()`؟
> ترتیب فقط وقتی مهم است که یک route واقعاً تصادم کند. `MapGraphQL()` از مسیر **خودش** (`/graphql`) استفاده می‌کند، پس بدون ترتیب خاص با controllerها، minimal APIها و فایل‌های static هم‌زیستی دارد.

> [!danger] IDE را در production باز نکنید
> Banana Cake Pop و Voyager **ابزارهای توسعه** هستند. آن‌ها را با `if (app.Environment.IsDevelopment())` محافظت کنید — IDEای که expose شده، **کل schema** شما را به هر کس که URL را پیدا کند لو می‌دهد.

> [!note] بعدی
> اولین type در schema و اولین داده: [[11 - Build a GraphQL Server Type]].

---

**قبلی:** [[09 - Dotnet GraphQL Frameworks]] · **فهرست:** [[00 - Index]] · **بعدی:** [[11 - Build a GraphQL Server Type]]

#graphql/hotchocolate
