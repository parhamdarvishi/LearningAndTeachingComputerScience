---
title: Run, Use, Map in Middlewares
chapter: 45
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - middleware
created: 2026-11-14
---

> [!abstract] Chapter 45 — ASP.NET Core
> Three `IApplicationBuilder` methods that compose the pipeline: **Run**, **Use**, **Map**.

# 45 — Run, Use, Map in Middlewares

## 1. `Run`

> The **`Run`** method is used to **terminate the pipeline and generate a response**. It should be used at the **end** of the middleware pipeline because it stops the pipeline from further processing.

```csharp
app.Run(async context =>
{
    await context.Response.WriteAsync("Pipeline ended here.");
});
```

## 2. `Use`

> The **`Use`** method is used to **add middleware to the pipeline**. It can handle requests and pass them to the next middleware in the pipeline using the **`next`** parameter.

```csharp
app.Use(async (context, next) =>
{
    // before
    await next();
    // after
});
```

## 3. `Map`

> The **`Map`** method is used to **map middleware to specific request paths**. It allows you to **branch** the middleware pipeline based on the request path.

```csharp
app.Map("/admin", adminApp =>
{
    adminApp.Run(async context =>
        await context.Response.WriteAsync("Admin branch"));
});
```

## Comparison

| Method | Call next? | Purpose | Typical position |
| ------ | ---------- | ------- | ---------------- |
| **`Run`** | ❌ Never | Terminal handler | Last |
| **`Use`** | ✅ Optional | Wrap before/after logic | Anywhere |
| **`Map`** | Branches | Path-based branch (`/path`) | Before terminal handlers |
| `MapWhen` | Branches | Predicate-based branch | Before terminal handlers |

## Visual

```text
              ┌────────── /admin ─────────┐──► [admin branch: Run] ──►
Request ──► Use ──► Map ─┤
              └────────── (default) ───────┴──► Use ──► Run (terminal)
```

> [!tip] `UseWhen` vs `Map`
> - **`Map("/path")`** *removes* the matched path segment and always branches.
> - **`UseWhen(predicate)`** branches **and rejoins** the main pipeline afterwards — it is conditional middleware, not a fork.

---

**Prev:** [[35 - Middleware]] · **Next:** [[44 - Error Handling]] · **Related:** [[47 - Middleware by Convention]]

#rest-api/middleware
