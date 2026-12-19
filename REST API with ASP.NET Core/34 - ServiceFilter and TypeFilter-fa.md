---
title: ServiceFilter و TypeFilter
lang: fa
dir: rtl
chapter: 34
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - filters
  - dependency-injection
created: 2026-12-19
---

> [!abstract] فصل ۳۴ — Controllerها
> چطور یک filter که به **وابستگی‌های تزریق‌شده** نیاز دارد را اعمال کنیم.

# ۳۴ — ServiceFilter و TypeFilter

## مسئله

یک attribute توسط runtime با **هیچ آرگومان constructorی** ساخته می‌شود، پس filterی که به `ILogger<T>` یا یک repository نیاز دارد نمی‌تواند ساده به‌صورت attribute نوشته شود.

## دو راه‌حل

| رویکرد | اتریبیوت | Lifetime | نیاز به ثبت |
| -------- | --------- | -------- | --------------------- |
| Resolve از DI | `[ServiceFilter(typeof(MyFilter))]` | **از ثبت DI پیروی می‌کند** | ✅ `AddScoped<MyFilter>()` |
| ساخت با پشتیبانی DI | `[TypeFilter(typeof(MyFilter))]` | **به‌ازای هر استفاده ساخته می‌شود** | ❌ (اما وابستگی‌های constructor resolve می‌شوند) |

## مثال

```csharp
public class LogActionFilter : IActionFilter
{
    private readonly ILogger<LogActionFilter> _logger;

    public LogActionFilter(ILogger<LogActionFilter> logger) => _logger = logger;

    public void OnActionExecuting(ActionExecutingContext context)
        => _logger.LogInformation("Executing {Action}", context.ActionDescriptor.DisplayName);

    public void OnActionExecuted(ActionExecutedContext context) { }
}

// Program.cs
builder.Services.AddScoped<LogActionFilter>();
```

```csharp
[ApiController]
[Route("api/[controller]")]
[ServiceFilter(typeof(LogActionFilter))]
public class ProductsController : ControllerBase { }
```

> [!info] پاس‌دادن آرگومان
> `[TypeFilter(typeof(CacheFilter), Arguments = new object[] { 60 })]` — آرگومان‌ها به constructor آن filter که **با DI resolve نمی‌شود** تطبیق داده می‌شوند.

> [!warning] تطابق lifetimeها
> اگر filter را **Singleton** ثبت کنید و به یک service **Scoped** وابسته باشد، captive dependency می‌گیرید. filter را `Scoped` ثبت کنید مگر این‌که واقعاً stateless باشد.

---

**قبلی:** [[33 - Attributes Recap]] · **بعدی:** [[35 - Middleware]] · **مرتبط:** [[27 - Dependency Injection]]

#rest-api/filters
