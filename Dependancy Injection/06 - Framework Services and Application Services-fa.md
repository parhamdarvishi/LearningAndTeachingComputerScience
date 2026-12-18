---
title: Framework Serviceها و Application Serviceها
lang: fa
dir: rtl
chapter: 6
section: DI در ASP.NET Core
tags:
  - dependency-injection
  - framework-services
  - application-services
  - service-types
created: 2026-11-15
---

> [!abstract] فصل ۶ — DI در ASP.NET Core
> اساساً **دو نوع سرویس** در ASP.NET Core وجود دارد: **framework serviceها** (بخشی از framework) و **application serviceها** (نوع‌های سفارشی که *شما* می‌سازید).

# ۶ — Framework Serviceها و Application Serviceها

## دو خانواده

> [!quote] از منبع
> اساساً دو نوع سرویس در ASP.NET Core وجود دارد:
> **۱. Framework Services:** سرویس‌هایی که بخشی از framework ASP.NET Core هستند، مثل `IApplicationBuilder`، `IHostingEnvironment`، `ILoggerFactory` و غیره.
> **۲. Application Services:** سرویس‌ها (نوع‌ها یا کلاس‌های سفارشی) که **شما به‌عنوان برنامه‌نویس** برای application خود می‌سازید.

| | Framework serviceها | Application serviceها |
| --- | --- | --- |
| چه کسی نوشته | Microsoft (framework) | شما |
| چه کسی ثبت می‌کند | `WebApplication.CreateBuilder()` / `AddControllers()` / `AddDbContext()` | خطوط `builder.Services.Add…` خودتان |
| مثال‌های معمول | `IApplicationBuilder`، `IHostingEnvironment`، `ILoggerFactory`، `IConfiguration`، `IOptions<T>`، `IHttpClientFactory` | `ICustomerRepository`، `OrderService`، `IEmailSender`، `IPaymentGateway` |
| lifetime توسط چه کسی تعیین می‌شود | framework | شما |
| کجا مستند شده | مستندات رسمی ASP.NET Core | composition root خودتان |
| آیا می‌توانید جایگزین کنید | معمولاً — با ثبت نمونهٔ خودتان *بعد از* framework | همیشه |

> [!info] برای container یکی هستند
> container **آن‌ها را از هم تشخیص نمی‌دهد**: هر دو به `ServiceDescriptor` در همان `IServiceCollection` تبدیل می‌شوند. این تمایز **سازمانی** است — به شما می‌گوید چه کسی مالک lifetime است و وقتی یک resolution شکست می‌خورد از چه کسی بپرسید.

```text
   IServiceCollection
   ├── framework slice   : IConfiguration, ILoggerFactory, IHttpContextAccessor, …
   └── application slice : ICustomerRepository, OrderService, IEmailSender, …
              │
              ▼  builder.Build()
        IServiceProvider  ──►  one graph, same conventions
```

## کجا به هم می‌رسند

> [!example] یک controller که هر دو را مصرف می‌کند
> ```csharp
> public class CustomersController : ControllerBase
> {
>     private readonly ICustomerRepository _repository;      // application service
>     private readonly ILogger<CustomersController> _logger; // framework service
>
>     public CustomersController(
>         ICustomerRepository repository,
>         ILogger<CustomersController> logger)
>     {
>         _repository = repository;
>         _logger = logger;
>     }
> }
> ```

## بازنویسی (override) یک framework service

> [!tip] ثبت آخر برنده است
> چون registration یک لیست ساده است، ثبت **بعد از** framework آن را override می‌کند:
> ```csharp
> builder.Services.AddSingleton<IClock>(new FixedClock(new DateTime(2026, 1, 1)));
> ```
> به این ترتیب ثبت کنید: *پیش‌فرض‌های framework → overrideهای شما → سرویس‌های خودتان*، تا قصد خوانا بماند.

> [!warning] `IApplicationBuilder` از container resolve نمی‌شود
> در hosting مینیمال مدرن، `IApplicationBuilder` متعلق به **pipeline application** است (`app.Use…`) و توسط host ساخته می‌شود — در منبع به‌عنوان framework service فهرست شده، اما آن را به‌شکل object `app` می‌گیرید، نه با constructor injection به کلاس‌هایتان.

> [!info] مرتبط
> خود objectهای سمت container: [[07 - Important Interfaces and Classes]]. هر نوع چقدر می‌ماند: [[08 - Service Lifecycle]].

---

**قبلی:** [[05 - DI in ASP.NET Core]] · **فهرست:** [[00 - Index]] · **بعدی:** [[07 - Important Interfaces and Classes]]

#dependency-injection/aspnet-core
