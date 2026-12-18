---
title: سرویس‌های ثبت‌شده توسط Framework
lang: fa
dir: rtl
chapter: 12
section: انتخاب‌های طراحی
tags:
  - dependency-injection
  - addcontrollers
  - adddbcontext
  - framework-service
  - registration
created: 2026-11-15
---

> [!abstract] فصل ۱۲ — انتخاب‌های طراحی
> یک فراخوانی `Add…()` روی `IServiceCollection` معمولاً **بسیاری** سرویس ثبت می‌کند. دانستن اینکه framework چه چیزی — و با کدام lifetime — ثبت می‌کند، همان چیزی است که «کار می‌کند» را از «قابل پیش‌بینی کار می‌کند» جدا می‌کند.

# ۱۲ — سرویس‌های ثبت‌شده توسط Framework

## یک فراخوانی `Add…` واقعاً چه می‌کند

> [!quote] از منبع
> **Framework registered service** — *سرویس‌هایی که بخشی از framework ASP.NET Core هستند.*

> [!example] یک خط، descriptorهای بسیار
> ```csharp
> builder.Services.AddControllers();      // MVC core, API explorer, formatters, filters, …
> builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlServer(cs));   // DbContext as Scoped
> builder.Services.AddAuthentication();  // schemes, handlers, IAuthenticationService, …
> builder.Services.AddHttpClient();       // IHttpClientFactory + named client registry
> builder.Services.AddHealthChecks();     // HealthCheckService, registrations
> ```

| فراخوانی | ثبت می‌کند (از جمله) | lifetime مربوطه |
| ---- | ------------------------ | ----------------- |
| `AddControllers()` | controller activator، model binderها، filterها، `IApiExplorer` | عمدتاً **scoped** / **singleton** |
| `AddDbContext<T>()` | `T` **و** `DbContextOptions<T>` | پیش‌فرض **Scoped** |
| `AddHttpClient()` | `IHttpClientFactory`، pooling `HttpMessageHandler` (singleton) | factory **singleton**، handlerها pooled |
| `AddAuthentication()` / `AddAuthorization()` | `IAuthenticationService`، policyها، handlerها | **scoped** / **singleton** |
| `AddLogging()` | `ILoggerFactory`، `ILogger<T>` | **singleton** |
| `AddOptions()` / `Configure<T>()` | `IOptions<T>`، `IOptionsSnapshot<T>`، `IOptionsMonitor<T>` | snapshot **scoped**، monitor **singleton** |
| `AddHealthChecks()` | `HealthCheckService`، checkهای ثبت‌شده | **singleton** |

> [!warning] `IOptions<T>` در برابر `IOptionsSnapshot<T>` در برابر `IOptionsMonitor<T>`
> این‌ها سه **lifetime متفاوت** برای همان configuration هستند: `IOptions` یک **singleton** است (مقدار یک بار حساب می‌شود)، `IOptionsSnapshot` **scoped** است (به ازای هر request دوباره حساب می‌شود)، `IOptionsMonitor` یک **singleton** با **callbackهای** تغییر است. تزریق `IOptions` درون یک singleton که باید reloadها را ببیند یک باگ کلاسیک است.

## چرا برای سرویس‌های خودتان مهم است

> [!tip] ثبت‌ها را بررسی کنید
> ```csharp
> // in Development only — prints every ServiceDescriptor
> foreach (var descriptor in builder.Services)
>     Console.WriteLine($"{descriptor.ServiceType.Name} → {descriptor.Lifetime} ({descriptor.ImplementationType?.Name})");
> ```
> سریع‌ترین راه برای پاسخ به *«آیا `IDataProtectionProvider` ثبت شده؟»* یا *«`AddXyz` کدام lifetime را انتخاب کرد؟»* است — برای شکل descriptor ببینید [[07 - Important Interfaces and Classes]].

> [!important] پیش‌فرض‌های framework از همان قواعدی پیروی می‌کنند که شما
> - هر چیزی per-request **scoped** است — `DbContext`، authentication service، options snapshot.
> - هر چیزی سنگین و stateless **singleton** است — `ILoggerFactory`، `IHttpClientFactory`، cacheها.
> - پس قواعد **captive-dependency** در [[08 - Service Lifecycle]] برای سرویس‌های framework هم اعمال می‌شود: یک singleton شما که `IOptionsSnapshot<T>` یا `AppDbContext` را تزریق می‌کند در scope validation خطا می‌دهد.

> [!example] بازنویسی آگاهانهٔ پیش‌فرض framework
> ```csharp
> // the framework registered IClock as singleton; you want a fixed one in tests
> builder.Services.Replace(ServiceDescriptor.Singleton<IClock>(new FixedClock(date)));
> ```
> `Replace` (از `Microsoft.Extensions.DependencyInjection.Extensions`) جایگزین صریح برای «بعداً ثبت کن و امیدوار باش آخرین ببرد» است.

> [!info] بعدی
> resolution در نخستین لحظهٔ ممکن — پیش از هر request: [[13 - Resolve a Service at Startup]].

---

**قبلی:** [[11 - Multi-Tenancy in DI]] · **فهرست:** [[00 - Index]] · **بعدی:** [[13 - Resolve a Service at Startup]]

#dependency-injection/design-choices
