---
title: Middleware by Request Delegate
chapter: 46
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - middleware
created: 2026-11-14
---

> [!abstract] Chapter 46 — ASP.NET Core
> The **quickest** way to add middleware: a lambda with `HttpContext` and `next`.

# 46 — Middleware by Request Delegate

## What it is

You can do this by calling the **`Use`** method on the `WebApplication` instance and providing a **lambda method with two arguments**:

- The first argument is the **`HttpContext`**
- The second argument is the actual **next request delegate** in the pipeline (`RequestDelegate`)

## Example

```csharp
var app = builder.Build();

app.Use(async (context, next) =>
{
    // 1. before the rest of the pipeline
    var sw = Stopwatch.StartNew();
    context.Response.Headers["X-Correlation-Id"] = context.TraceIdentifier;

    // 2. call the next middleware
    await next(context);

    // 3. after the rest of the pipeline
    sw.Stop();
    Console.WriteLine($"{context.Request.Method} {context.Request.Path} → {sw.ElapsedMilliseconds} ms");
});

app.MapControllers();
app.Run();
```

## Anatomy

```csharp
Func<RequestDelegate, RequestDelegate> middleware =
    next => context =>
    {
        // logic before
        return next(context);
    };
```

| Element | Meaning |
| ------- | ------- |
| `context` | The current `HttpContext` (request + response) |
| `next` | `RequestDelegate` — invokes the **next** component |
| not calling `next` | **Short-circuits** the pipeline |

> [!warning] Two limitations of inline middleware
> 1. It is **registered once at startup**, so it cannot take **scoped** dependencies in its constructor.
> 2. It cannot be unit tested in isolation.
> For anything non-trivial, use [[47 - Middleware by Convention]] or [[48 - Factory Based Middleware]].

> [!tip] Always call `next` inside `try/finally` if you need post-processing
> If a later middleware throws, code after `await next()` is skipped unless the exception is handled upstream.

---

**Prev:** [[45 - Run, Use, Map in Middlewares]] · **Next:** [[47 - Middleware by Convention]]

#rest-api/middleware
