---
title: Middleware با Convention
lang: fa
dir: rtl
chapter: 47
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - middleware
created: 2026-12-19
---

> [!abstract] فصل ۴۷ — ASP.NET Core
> یک middleware **کلاس-محور** با یک constructor و یک متد `InvokeAsync` — قرارداد کلاسیک.

# ۴۷ — Middleware با Convention

## گام ۱ — ساخت کلاس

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

## گام ۲ — ثبت آن در pipeline

```csharp
app.UseMiddleware<RequestTimingMiddleware>();
```

## قواعد قرارداد

> قراردادی که دنبال می‌کنیم چند قاعده دارد:

1. باید یک **`RequestDelegate`** در constructor تزریق کنیم
2. باید یک **متد `InvokeAsync` با آرگومان `HttpContext`** تعریف کنیم
3. باید **`RequestDelegate` را صدا بزنیم** و نمونهٔ `HttpContext` را به آن پاس دهیم
4. یک چیز دیگر هم لازم است: **به اپلیکیشن بگوییم از این middleware استفاده کند** (`UseMiddleware<T>()`)

## افزودن وابستگی‌های scoped

constructor injection فقط از serviceهای **Singleton** پشتیبانی می‌کند (نمونهٔ middleware یک‌بار ساخته می‌شود). پارامترهای اضافهٔ `InvokeAsync` **به‌ازای هر request** از DI resolve می‌شوند:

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

> [!info] مزیت‌ها نسبت به middleware inline
> - قابل test به‌صورت جداگانه
> - جداسازی روشن، یک مسئولیت به‌ازای هر کلاس
> - می‌تواند serviceهای **scoped** را از طریق پارامترهای `InvokeAsync` بگیرد

> [!tip] کجا بگذاریمش
> یک پوشهٔ `Middleware` با یک کلاس در هر فایل، `Program.cs` را خوانا نگه می‌دارد: `app.UseMiddleware<RequestTimingMiddleware>();` همه‌چیز را می‌گوید.

---

**قبلی:** [[46 - Middleware by Request Delegate]] · **بعدی:** [[48 - Factory Based Middleware]]

#rest-api/middleware
