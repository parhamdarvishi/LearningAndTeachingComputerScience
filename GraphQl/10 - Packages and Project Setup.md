---
title: Packages and Project Setup
chapter: 10
section: .NET and Hot Chocolate
tags:
  - graphql
  - hotchocolate
  - dotnet
  - setup
created: 2026-11-15
---

> [!abstract] Chapter 10 — .NET and Hot Chocolate
> Create a **web project**, install **three GraphQL packages** (plus EF Core), then
> register the server and map the endpoint — that is the whole setup.

# 10 — Packages and Project Setup

## The steps from the source

1. **Create a web project**
2. **Install some packages for GraphQL**
   - `HotChocolate.AspNetCore`
   - `HotChocolate.Data.EntityFramework`
   - `GraphQL.Server.Ui.Voyager`
3. **Install EF packages**

## By CLI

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

> [!info] Which package does what
> | Package | Gives you |
> | ------- | --------- |
> | `HotChocolate.AspNetCore` | `AddGraphQLServer()`, `MapGraphQL()`, Banana Cake Pop |
> | `HotChocolate.Data.EntityFramework` | `[UseProjection]`, `[UseFiltering]`, `[UseSorting]` |
> | `GraphQL.Server.Ui.Voyager` | the `/graphql-voyager` schema graph page |
> | `Microsoft.EntityFrameworkCore.*` | the `DbContext` and provider |

## Register the server and map the endpoint

```csharp
var builder = WebApplication.CreateBuilder(args);

builder.Services
    .AddGraphQLServer()
    .AddQueryType<Query>();

var app = builder.Build();

app.MapGraphQL();

app.Run();
```

> [!example] What each line does
> - `AddGraphQLServer()` — registers the GraphQL **executor**, the schema builder and all the DI services.
> - `.AddQueryType<Query>()` — declares **`Query`** as the root *read* type; its public methods become schema fields.
> - `MapGraphQL()` — exposes **one** HTTP endpoint (default `/graphql`) that accepts **`POST`** (and `GET` for queries in development).

## Result

```text
GET  /graphql            → Banana Cake Pop (the query IDE, in development)
POST /graphql            → the GraphQL endpoint (queries + mutations)
GET  /graphql-voyager    → the schema graph (if you mapped the Voyager UI)
```

> [!warning] `MapGraphQL()` before `MapControllers()`?
> Order only matters if a route actually collides. `MapGraphQL()` uses its **own** path (`/graphql`), so it coexists with controllers, minimal APIs and static files without special ordering.

> [!danger] Do not open the IDE in production
> Banana Cake Pop and Voyager are **development tools**. Guard them with `if (app.Environment.IsDevelopment())` — an exposed IDE leaks your **entire schema** to anyone who finds the URL.

> [!note] Next
> The first schema type and the first data: [[11 - Build a GraphQL Server Type]].

---

**Prev:** [[09 - Dotnet GraphQL Frameworks]] · **Index:** [[00 - Index]] · **Next:** [[11 - Build a GraphQL Server Type]]

#graphql/hotchocolate