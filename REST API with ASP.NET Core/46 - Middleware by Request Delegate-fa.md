---
title: Middleware با Request Delegate
lang: fa
dir: rtl
chapter: 46
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - middleware
created: 2026-12-19
---

> [!abstract] فصل ۴۶ — ASP.NET Core
> **سریع‌ترین** راه افزودن middleware: یک lambda با `HttpContext` و `next`.

# ۴۶ — Middleware با Request Delegate

## چیست

می‌توانید این کار را با صدا زدن متد **`Use`** روی نمونهٔ `WebApplication` و دادن یک **متد lambda با دو آرگومان** انجام دهید:

- آرگومان اول **`HttpContext`** است
- آرگومان دوم همان **next request delegate** در pipeline (`RequestDelegate`) است

## مثال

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

## آناتومی

```csharp
Func<RequestDelegate, RequestDelegate> middleware =
    next => context =>
    {
        // logic before
        return next(context);
    };
```

| عنصر | معنا |
| ------- | ------- |
| `context` | `HttpContext` فعلی (request + response) |
| `next` | `RequestDelegate` — مؤلفهٔ **بعدی** را صدا می‌زند |
| صدا نزند `next` | pipeline را **short-circuit** می‌کند |

> [!warning] دو محدودیت middleware inline
> 1. **یک‌بار در startup ثبت می‌شود**، پس نمی‌تواند وابستگی‌های **scoped** را در constructorش بگیرد.
> 2. نمی‌تواند به‌صورت جداگانه unit test شود.
> برای هر چیز غیرساده از [[47 - Middleware by Convention]] یا [[48 - Factory Based Middleware]] استفاده کنید.

> [!tip] اگر به post-processing نیاز دارید همیشه `next` را داخل `try/finally` صدا بزنید
> اگر middleware بعدی throw کند، کد پس از `await next()` رد می‌شود مگر اینکه exception بالادست هندل شود.

---

**قبلی:** [[45 - Run, Use, Map in Middlewares]] · **بعدی:** [[47 - Middleware by Convention]]

#rest-api/middleware
