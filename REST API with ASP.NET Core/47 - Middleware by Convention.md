---
title: Middleware by Convention
chapter: 47
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - middleware
created: 2026-11-14
---

> [!abstract] Chapter 47 — ASP.NET Core
> A **class-based** middleware with a constructor and an `InvokeAsync` method — the classic convention.

# 47 — Middleware by Convention

## Step 1 — Create the class

```csharp
namespace MyApi.Middleware;

public class RequestTimingMiddleware
{
    private readonly RequestDelegate _next;

    public RequestTimingMiddleware(RequestDelegate next) => _next = next;

    public async Task InvokeAsync(HttpContext context)
    {
        var sw = Stopwatch.StartNew();

        await _next(context);

        sw.Stop();
        context.Response.Headers["X-Elapsed-Ms"] = sw.ElapsedMilliseconds.ToString();
    }
}
```

## Step 2 — Register it in the pipeline

```csharp
app.UseMiddleware<RequestTimingMiddleware>();
```

## The convention's rules

> The convention we are following has a few rules:

1. We need to **inject a `RequestDelegate`** in the constructor
2. We need to define an **`InvokeAsync` method with an `HttpContext` argument**
3. We need to **invoke the `RequestDelegate`** and pass it the `HttpContext` instance
4. There is one more thing that is required: **tell the application to use this middleware** (`UseMiddleware<T>()`)

## Adding scoped dependencies

Constructor injection only supports **Singleton** services (the middleware instance is created once). Extra `InvokeAsync` parameters are resolved from DI **per request**:

```csharp
public class AuditMiddleware
{
    private readonly RequestDelegate _next;

    public AuditMiddleware(RequestDelegate next) => _next = next;

    // IAuditWriter is resolved per request → may be Scoped
    public async Task InvokeAsync(HttpContext context, IAuditWriter writer)
    {
        await writer.WriteAsync(context.Request.Path);
        await _next(context);
    }
}
```

> [!info] Benefits over inline middleware
> - Testable in isolation
> - Clear separation, one responsibility per class
> - Can receive **scoped** services through `InvokeAsync` parameters

> [!tip] Where to put it
> A `Middleware` folder with one class per file keeps `Program.cs` readable: `app.UseMiddleware<RequestTimingMiddleware>();` says everything.

---

**Prev:** [[46 - Middleware by Request Delegate]] · **Next:** [[48 - Factory Based Middleware]]

#rest-api/middleware
