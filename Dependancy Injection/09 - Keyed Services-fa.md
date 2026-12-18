---
title: Keyed Serviceها
lang: fa
dir: rtl
chapter: 9
section: DI در ASP.NET Core
tags:
  - dependency-injection
  - keyed-services
  - fromkeyedservices
  - aspnet-core-8
created: 2026-11-15
---

> [!abstract] فصل ۹ — DI در ASP.NET Core
> **Keyed serviceها** مکانیزمی برای **ثبت و بازیابی سرویس‌های DI با استفاده از keyها** هستند. به یک سرویس ثبت‌شده با مشخص کردن key با attribute **`[FromKeyedServices]`** دسترسی می‌یابید.

# ۹ — Keyed Serviceها

## ایده

> [!quote] تعریف
> اصطلاح **keyed services** به مکانیزمی برای **ثبت و بازیابی سرویس‌های Dependency Injection (DI) با استفاده از keyها** اشاره دارد.
> به یک سرویس ثبت‌شده با مشخص کردن key با attribute **`[FromKeyedServices]`** دسترسی یابید.

> [!info] چرا keyها لازم‌اند
> پیش از .NET 8، دو پیاده‌سازی از یک interface فقط با ثبت **نوع‌های interface متفاوت** یا با resolve کردن `IEnumerable<ICache>` و فیلتر دستی می‌توانستند کنار هم وجود داشته باشند. با keyها، abstraction همان می‌ماند و *variant* بخشی از request می‌شود:
> ```csharp
> builder.Services.AddKeyedSingleton<ICache, BigCache>("big");
> builder.Services.AddKeyedSingleton<ICache, SmallCache>("small");
> ```
> این پاسخ سطح-container به سؤال *«کدام پیاده‌سازی؟»* است که containerهای ثالث قبلاً با registrationهای نام‌دار حل می‌کردند.

## ثبت و استفاده

> [!example] نمونهٔ منبع (minimal API)
> ```csharp
> using Microsoft.AspNetCore.Mvc;        // [FromKeyedServices]
> using Microsoft.AspNetCore.SignalR;
>
> var builder = WebApplication.CreateBuilder(args);
>
> builder.Services.AddKeyedSingleton<ICache, BigCache>("big");
> builder.Services.AddKeyedSingleton<ICache, SmallCache>("small");
> builder.Services.AddControllers();
>
> var app = builder.Build();
>
> app.MapGet("/big",   ([FromKeyedServices("big")]   ICache bigCache)   => bigCache.Get("date"));
> app.MapGet("/small", ([FromKeyedServices("small")] ICache smallCache) => smallCache.Get("date"));
>
> app.Run();
> ```

> [!example] همان کار با constructor injection و `GetRequiredKeyedService`
> ```csharp
> public class CacheConsumer
> {
>     private readonly ICache _big;
>     private readonly ICache _small;
>
>     public CacheConsumer(
>         [FromKeyedServices("big")] ICache big,
>         [FromKeyedServices("small")] ICache small)
>     {
>         _big = big;
>         _small = small;
>     }
> }
>
> // imperative equivalent
> var cache = provider.GetRequiredKeyedService<ICache>("small");
> ```

| متد ثبت | resolution |
| ------------------- | ---------- |
| `AddKeyedSingleton<TService, TImpl>(key)` | `[FromKeyedServices(key)]` · `GetRequiredKeyedService<T>(key)` |
| `AddKeyedScoped<TService, TImpl>(key)` | همان، scoped به ازای request |
| `AddKeyedTransient<TService, TImpl>(key)` | همان، به ازای هر resolve |

## قواعدی که ارزش یاد سپردن دارند

> [!important] keyها resolution را تغییر می‌دهند
> - یک registration keyed توسط `GetRequiredService<T>()` یا یک پارامتر constructor ساده (بدون attribute) **بازگردانده نمی‌شود** → *«No service for type … has been registered»*.
> - اگر همان نوع **هم** keyed و **هم** unkeyed ثبت شود، resolve بدون key نسخهٔ **unkeyed** را برمی‌گرداند.
> - `[FromKeyedServices(key)]` روی **پارامترهای action در controller / minimal-API** (method injection) و روی **پارامترهای constructor** کار می‌کند.
> - `FromKeyedServicesAttribute` کلیدهای **`object`** را می‌پذیرد — رشته‌ها، enumها، اعداد صحیح. از یک `const` استفاده کنید تا registration و استفاده از هم دور نشوند.

> [!warning] خروجی OCR منبع به‌هم‌ریخته است
> متن تصویر در یادداشت اصلی چند کاراکتر را از دست داده، مثلاً `AddKeyedSingleton<ICache, SmallCache>( )s` و `app.MapGet ( eg”, ... )`. بلوک بالا نسخهٔ **بازسازی‌شده و قابل کامپایل** است — سینتکس `.NET 8`، با `"big"` / `"small"` به‌عنوان keyها.

> [!tip] Keyed serviceها در برابر چند interface
> وقتی *رفتار* یکسان است و فقط *configuration* فرق دارد (یک cache بزرگ در برابر کوچک، دو HTTP client، دو storage account) keyed serviceها را ترجیح دهید. وقتی قراردادها متفاوت‌اند **interfaceهای جدا** را ترجیح دهید — `IPaymentGateway` و `IRefundGateway` نباید همان interface با دو key باشند.

> [!example] کلیدهای Enum — امن‌تر از رشته
> ```csharp
> public enum CacheKind { Big, Small }
>
> builder.Services.AddKeyedSingleton<ICache, BigCache>(CacheKind.Big);
> builder.Services.AddKeyedSingleton<ICache, SmallCache>(CacheKind.Small);
>
> public HomeController([FromKeyedServices(CacheKind.Small)] ICache cache) { }
> ```

> [!info] بعدی
> یک سؤال طراحی به‌جای سؤال ثبت: [[10 - Singleton Class over Static Class]].

---

**قبلی:** [[08 - Service Lifecycle]] · **فهرست:** [[00 - Index]] · **بعدی:** [[10 - Singleton Class over Static Class]]

#dependency-injection/keyed-services
