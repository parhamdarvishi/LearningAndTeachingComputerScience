---
title: تزریق Serviceها با Lifetimeهای مختلف
lang: fa
dir: rtl
chapter: 38
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - dependency-injection
created: 2026-12-19
---

> [!abstract] فصل ۳۸ — ASP.NET Core
> دو قاعده که جلوی **captive dependency** را می‌گیرند.

# ۳۸ — تزریق Serviceها با Lifetimeهای مختلف

## دو قاعده

> [!danger] قاعدهٔ ۱
> **هرگز serviceهای Scoped و Transient را به یک service Singleton تزریق نکنید.**
> *(این عملاً service transient یا scoped را به singleton تبدیل می‌کند.)*

> [!danger] قاعدهٔ ۲
> **هرگز serviceهای Transient را به یک service Scoped تزریق نکنید.**
> *(این service transient را به scoped تبدیل می‌کند.)*

## چرا «captive dependency» نامیده می‌شود

```text
Singleton (lives forever)
   └── captures Scoped service
         └── holds the FIRST request's DbContext ... forever
               └── stale data, memory leaks, cross-request data leaks
```

شیء با عمر طولانی‌تر، شیء با عمر کوتاه‌تر را «اسیر» می‌کند و آن را بسیار فراتر از scope مقرر زنده نگه می‌دارد.

## ماتریس ترکیب‌های مجاز

| مصرف‌کننده ↓ / وابستگی → | Transient | Scoped | Singleton |
| ------------------------- | :-------: | :----: | :-------: |
| **Transient** | ✅ | ✅ | ✅ |
| **Scoped** | ⚠️ (قاعدهٔ ۲) | ✅ | ✅ |
| **Singleton** | ❌ (قاعدهٔ ۱) | ❌ (قاعدهٔ ۱) | ✅ |

## به‌جایش چه کنیم

| نیاز | راه‌حل |
| ---- | -------- |
| resolve کردن یک service scoped داخل یک singleton | `IServiceScopeFactory` را تزریق کنید و به‌ازای هر عملیات `CreateScope()` |
| دادهٔ کاربر / context فعلی | آن را به‌صورت پارامتر پاس بدهید، یا از `IHttpContextAccessor` استفاده کنید |
| مصرف‌کنندهٔ طولانی یک service کوتاه‌عمر | بازطراحی — وابستگی را stateless کنید یا عمر مصرف‌کننده را کوتاه کنید |

```csharp
public class ReportWorker : BackgroundService
{
    private readonly IServiceScopeFactory _scopeFactory;
    public ReportWorker(IServiceScopeFactory scopeFactory) => _scopeFactory = scopeFactory;

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var scope = _scopeFactory.CreateScope();
        var repository = scope.ServiceProvider.GetRequiredService<IReportRepository>();
        await repository.BuildAsync(stoppingToken);
    }
}
```

> [!tip] بگذارید container به شما بگوید
> در development، **scope validation** را فعال کنید (`ValidateScopes = true`، که در Development به‌طور پیش‌فرض روشن است) تا وابستگی‌های اسیرشده throw کنند به‌جای اینکه بی‌صدا بدرفتاری کنند.

---

**قبلی:** [[37 - Service Lifecycle]] · **بعدی:** [[61 - Options Pattern]]

#rest-api/dependency-injection
