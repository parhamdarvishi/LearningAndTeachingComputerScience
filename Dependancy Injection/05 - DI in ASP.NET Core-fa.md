---
title: DI در ASP.NET Core
lang: fa
dir: rtl
chapter: 5
section: DI در ASP.NET Core
tags:
  - dependency-injection
  - aspnet-core
  - iserviceprovider
  - built-in-container
  - third-party-container
created: 2026-11-15
---

> [!abstract] فصل ۵ — DI در ASP.NET Core
> ASP.NET Core **از پایه برای پشتیبانی از DI طراحی شده است**. container داخلی همان پیاده‌سازی `IServiceProvider` است و **به‌طور پیش‌فرض از constructor injection پشتیبانی می‌کند**. اگر به *auto-registration، scanning، interceptor یا decorator* نیاز دارید، می‌توانید **آن را با یک container ثالث جایگزین کنید**.

# ۵ — DI در ASP.NET Core

## چهار واقعیت

> [!quote] از منبع
> - ASP.NET Core **از پایه برای پشتیبانی از DI طراحی شده است**.
> - اگر قابلیت‌های بیشتری مثل **auto-registration، scanning، interceptor یا decorator** می‌خواهید، می‌توانید **container داخلی IoC را با یک container ثالث جایگزین کنید**.
> - container داخلی با پیاده‌سازی **`IServiceProvider`** بازنمایی می‌شود که **به‌طور پیش‌فرض از constructor injection پشتیبانی می‌کند**.
> - **نوع‌ها (کلاس‌های) مدیریت‌شده توسط container داخلی IoC *service* نامیده می‌شوند**.

> [!info] «از پایه طراحی شده» — در عمل یعنی چه
> DI بعداً پیچ نشده؛ ستون فقرات runtime است. logging، configuration، options، `DbContext`، authentication، authorization، routing، `IHttpClientFactory`، health check و hosting **همه** سرویس‌هایی هستند که در همان `IServiceCollection` ثبت می‌شوند. کلاس‌های خود شما دقیقاً کنار کلاس‌های framework در همان container می‌نشینند.

## شکل startup

> [!example] Program.cs — composition root
> ```csharp
> var builder = WebApplication.CreateBuilder(args);
>
> // 1. register: framework services are already added by the builder
> builder.Services.AddControllers();
> builder.Services.AddScoped<ICustomerRepository, CustomerRepository>();   // your own
>
> var app = builder.Build();     // 2. build: IServiceCollection → IServiceProvider
>
> app.MapControllers();          // 3. use: the container creates the controllers
> app.Run();
> ```

| فاز | object | Extension / متد | چه می‌شود |
| ----- | ------ | ------------------ | ------------ |
| **Register** | `IServiceCollection` | `AddSingleton` / `AddScoped` / `AddTransient` | نگاشت `ServiceType → ImplementationType` در یک `ServiceDescriptor` ثبت می‌شود |
| **Build** | `IServiceProvider` | `builder.Build()` | descriptorها در یک provider منجمد می‌شوند |
| **Resolve** | `IServiceProvider` | constructor injection، `GetRequiredService<T>()` | نمونه‌ها بر اساس lifetime ساخته و cache می‌شوند |

## container داخلی در برابر container ثالث

| نیاز | container داخلی | ثالث (Autofac، Lamar، Scrutor، DryIoc، …) |
| ---- | ------------------ | ------------------------------------------------ |
| Constructor injection | ✅ پیش‌فرض | ✅ |
| Lifetimeها (`Singleton` / `Scoped` / `Transient`) | ✅ | ✅ |
| Keyed services | ✅ (.NET 8+) | ✅ |
| **Auto-registration بر اساس convention** | ❌ | ✅ *(`AddClasses...AsImplementedInterfaces()`)* |
| **Assembly scanning** | ❌ | ✅ |
| **Interceptorها / decoratorها** | ❌ | ✅ |
| ثبت open-generic | ✅ | ✅ |
| قابل جایگزینی در یک خط | — خودش پیش‌فرض است | `builder.Host.UseServiceProviderFactory(new AutofacServiceProviderFactory())` |

> [!tip] به‌ندرت لازم است کل container را جایگزین کنید
> بسیاری از «قابلیت‌های ثالث» به‌شکل extension **روی** container داخلی در دسترس‌اند — مثلاً **Scrutor** assembly scanning را به `IServiceCollection` اضافه می‌کند. آن را به‌جای عوض کردن provider ترجیح دهید، چون جایگزینی، اعتبارسنجی lifetime را عوض می‌کند و یک وابستگی به host اضافه می‌کند.

> [!warning] اشتباهات رایج
> - resolve کردن یک سرویس **scoped** از provider **root** (`app.Services.GetService<T>()` بیرون از یک scope) → *«Cannot resolve scoped service from root provider»*.
> - به‌دام انداختن یک سرویس scoped درون یک singleton → نمونهٔ scoped بی‌صدا تبدیل به singleton می‌شود — ببینید [[08 - Service Lifecycle]].
> - ثبت **همان interface دو بار** بدون key → برای یک resolve، ثبت *آخر* برنده می‌شود و `IEnumerable<T>` همهٔ آن‌ها را برمی‌گرداند.

> [!info] بعدی
> دو خانوادهٔ سرویس‌هایی که در آن container زندگی می‌کنند: [[06 - Framework Services and Application Services]].

---

**قبلی:** [[04 - Types of Dependency Injection]] · **فهرست:** [[00 - Index]] · **بعدی:** [[06 - Framework Services and Application Services]]

#dependency-injection/aspnet-core
