---
title: Dotnet GraphQL Frameworks
chapter: 9
section: .NET and Hot Chocolate
tags:
  - graphql
  - hotchocolate
  - dotnet
created: 2026-11-15
---

> [!abstract] Chapter 09 — .NET and Hot Chocolate
> Two server frameworks exist for .NET. The material uses **Hot Chocolate**;
> **GraphQL.NET** is listed as *coming soon*.

# 09 — .NET GraphQL Frameworks

## The options from the source

| Framework | Status in the material | Notes |
| --------- | ---------------------- | ----- |
| **Hot Chocolate** | ✅ the one used throughout | by ChilliCream; **code-first** + annotation-based; ships the **Banana Cake Pop** IDE |
| **GraphQL.NET** | ⏳ *coming soon* | the older, lower-level library; schema-first oriented |

## Why the course picks Hot Chocolate

| Reason | Detail |
| ------ | ------ |
| **First-class .NET** | builds on ASP.NET Core DI, middleware, `ILogger`, `IHttpContextAccessor` |
| **Code-first** | your C# classes **are** the schema — no SDL to hand-maintain |
| **Data layer built in** | `HotChocolate.Data.EntityFramework` adds `[UseProjection]`, `[UseFiltering]`, `[UseSorting]` |
| **Tooling** | **Banana Cake Pop** (query IDE), **Voyager** (schema graph), **JSON request batching** |
| **Ecosystem** | `HotChocolate.AspNetCore`, `HotChocolate.Data.EntityFramework`, `GraphQL.Server.Ui.Voyager` |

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

> [!tip] Choosing between them
> - Need **fast iteration, EF Core integration and good tooling** → **Hot Chocolate**.
> - Need **total control over schema construction**, or porting a legacy **schema-first** contract → **GraphQL.NET**.

> [!info] The package list used in this folder
> `HotChocolate.AspNetCore` · `HotChocolate.Data.EntityFramework` · `GraphQL.Server.Ui.Voyager`

> [!note] Next
> Installing them and creating the project: [[10 - Packages and Project Setup]].

---

**Prev:** [[08 - Anatomy of a GraphQL Operation]] · **Index:** [[00 - Index]] · **Next:** [[10 - Packages and Project Setup]]

#graphql/hotchocolate