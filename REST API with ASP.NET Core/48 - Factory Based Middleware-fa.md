---
title: Middleware مبتنی بر Factory
lang: fa
dir: rtl
chapter: 48
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - middleware
  - dependency-injection
created: 2026-12-19
---

> [!abstract] فصل ۴۸ — ASP.NET Core
> `IMiddleware` — گونهٔ middleware که **به‌ازای هر request از DI resolve می‌شود**.

# ۴۸ — Middleware مبتنی بر Factory

## گام ۱ — پیاده‌سازی `IMiddleware`

```csharp
namespace MyApi.Middleware;

public class TenantMiddleware : IMiddleware
{
    private readonly ITenantResolver _resolver;
    private readonly ILogger<TenantMiddleware> _logger;

    public TenantMiddleware(ITenantResolver resolver, ILogger<TenantMiddleware> logger)
    {
        _resolver = resolver;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context, RequestDelegate next)
    {
        context.Items["Tenant"] = _resolver.Resolve(context.Request.Host);
        _logger.LogInformation("Tenant resolved: {Tenant}", context.Items["Tenant"]);

        await next(context);
    }
}
```

## گام ۲ — ثبت آن به‌عنوان service

> کلاس `FactoryMiddleware` در **runtime از dependency injection resolve می‌شود**. به همین دلیل باید آن را **به‌عنوان service ثبت کنیم**.

```csharp
builder.Services.AddScoped<TenantMiddleware>();
```

## گام ۳ — افزودن به pipeline

```csharp
app.UseMiddleware<TenantMiddleware>();
```

## Convention در برابر factory-based

| جنبه | Convention (`class` + `RequestDelegate`) | Factory-based (`IMiddleware`) |
| ------ | --------------------------------------- | ----------------------------- |
| وابستگی‌های constructor | **فقط Singleton** | **هر lifetime** (کاملاً DI-resolved) |
| نمونه‌ها | یکی، در startup ساخته می‌شود | یکی به‌ازای هر request (طبق ثبت) |
| setup اضافه | هیچ | باید در `IServiceCollection` ثبت شود |
| serviceهای scoped | فقط از طریق پارامترهای `InvokeAsync` | مستقیماً از طریق constructor |
| عملکرد | کمی سریع‌تر | تخصیص کمی به‌ازای هر request |

> [!warning] ثبت را فراموش نکنید
> بدون `AddScoped<TenantMiddleware>()` (یا `AddTransient`)، `UseMiddleware<TenantMiddleware>()` در startup throw می‌کند چون تایپ قابل‌ساخت نیست.

> [!tip] انتخاب بین این دو
> - به‌طور پیش‌فرض **convention-based** — بدون نیاز به ثبت.
> - وقتی middleware به چند وابستگی scoped نیاز دارد یا می‌خواهید با scanning در `IServiceCollection` خودکار کشف شود، به **`IMiddleware`** بروید.

---

**قبلی:** [[47 - Middleware by Convention]] · **بعدی:** [[44 - Error Handling]] · **مرتبط:** [[37 - Service Lifecycle]]

#rest-api/middleware
