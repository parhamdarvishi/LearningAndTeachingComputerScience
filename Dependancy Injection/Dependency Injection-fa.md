---
title: Dependency Injection — متن اصلی
lang: fa
dir: rtl
tags:
  - dependency-injection
  - source
created: 2026-11-15
---

Dependency Injection

**Design Principle:** چند راهنمای سطح‌بالا را فراهم می‌کند.

**Design Pattern:** راه‌حل‌های قابل استفادهٔ مجدد برای مسئله‌ها.

<!-- Start of picture text -->
Inversion of Control (IoC) — Dependency Inversion Principle (DIP) — Principles — Dependency Injection (DI) — Design Pattern — IoC Containers — Framework
<!-- End of picture text -->

<!-- Start of picture text -->
Service
<!-- End of picture text -->

<!-- Start of picture text -->
Constructor Injection — Property Injection — Method Injection
<!-- End of picture text -->

<!-- Start of picture text -->
Inversion of Control (IoC) — MyClass — DependencyA — INVERTED
<!-- End of picture text -->

Tight Coupling — Dependency Injection Design Pattern برای کاهش Tight Coupling بین Software Componentها استفاده می‌شود. Dependency Injection (DI) یک design pattern برای پیاده‌سازی **IoC (Inversion of Control)** است.

- انواع مختلف DI
  - ● **Constructor:** وقتی Injector شیء وابستگی (یعنی Service Object) را از طریق constructor کلاس Client به کلاس Client تزریق می‌کند، به آن Constructor Dependency Injection می‌گویند.
  - ● **Method:** وقتی Injector شیء وابستگی (یعنی Service Object) را از طریق property عمومی کلاس Client به کلاس Client تزریق می‌کند، به آن Property Dependency Injection می‌گویند. به این Setter Injection هم می‌گویند.
  - ● **Property:** وقتی Injector شیء وابستگی (یعنی Service Object) را از طریق یک متد عمومی کلاس Client به کلاس Client تزریق می‌کند، به آن Method Dependency Injection می‌گویند.

### DI در ASP.Net Core

ASP.NET Core از پایه برای پشتیبانی از DI طراحی شده است.

اگر قابلیت‌های بیشتری مثل auto-registration، scanning، interceptor یا decorator می‌خواهید، می‌توانید container داخلی IoC را با یک container ثالث جایگزین کنید.

container داخلی با پیاده‌سازی `IServiceProvider` بازنمایی می‌شود که به‌طور پیش‌فرض از constructor injection پشتیبانی می‌کند.

نوع‌ها (کلاس‌های) مدیریت‌شده توسط container داخلی IoC، service نامیده می‌شوند.

- نوع سرویس در ASP.Net Core — اساساً دو نوع سرویس در ASP.NET Core وجود دارد: **۱. Framework Services:** سرویس‌هایی که بخشی از framework ASP.NET Core هستند، مثل IApplicationBuilder، IHostingEnvironment، ILoggerFactory و غیره.
- **۲. Application Services:** سرویس‌ها (نوع‌ها یا کلاس‌های سفارشی) که شما به‌عنوان برنامه‌نویس برای application خود می‌سازید.

#### Dependency injection

تکنیکی برای رسیدن به Inversion of Control (IoC) بین کلاس‌ها و وابستگی‌هایشان.

<!-- Start of picture text -->
Implements
<!-- End of picture text -->

### DI در ASP.Net Core

ASP.NET Core از پایه برای پشتیبانی از DI طراحی شده است.

اگر قابلیت‌های بیشتری مثل auto-registration، scanning، interceptor یا decorator می‌خواهید، می‌توانید container داخلی IoC را با یک container ثالث جایگزین کنید.

container داخلی با پیاده‌سازی `IServiceProvider` بازنمایی می‌شود که به‌طور پیش‌فرض از constructor injection پشتیبانی می‌کند.

نوع‌ها (کلاس‌های) مدیریت‌شده توسط container داخلی IoC، service نامیده می‌شوند.

- نوع سرویس در ASP.Net Core — اساساً دو نوع سرویس در ASP.NET Core وجود دارد: **۱. Framework Services:** سرویس‌هایی که بخشی از framework ASP.NET Core هستند، مثل IApplicationBuilder، IHostingEnvironment، ILoggerFactory و غیره.
- **۲. Application Services:** سرویس‌ها (نوع‌ها یا کلاس‌های سفارشی) که شما به‌عنوان برنامه‌نویس برای application خود می‌سازید.

## Interface و کلاس‌های مهم

**Interfaceها:**

۱. IServiceProvider:
   - a. IServiceProvider مکانیزمی برای resolve کردن یک سرویس در زمان اجرا تعریف می‌کند.

۲. IServiceCollection:
   - a. interface `IServiceCollection` قراردادی برای ثبت و پیکربندی یک مجموعه از service descriptorها تعریف می‌کند. از `IServiceCollection` یک `IServiceProvider` می‌سازیم.

###### **کلاس‌ها:**

۱. ServiceProvider
۲. ServiceCollection
۳. ServiceDescription
۴. ServiceCollectionServiceExtensions
۵. ServiceCollectionContainerBuilderExtensions

<!-- Start of picture text -->
IServiceProvider — IList<ServiceDescriptor> — Parameter in Configure() — ServiceProvider — IServiceCollection — ServiceDescriptor — Internal ServiceProvider () — ServiceCollection — ServiceCollectionContainerBuilderExtensions + IServiceProvider BuildServiceProvider() (Extension method to get IServiceProvider instance from ServiceCollection) — ServiceCollectionServiceExtensions + AddSingleton() + AddTransient() + AddScoped() (Extension methods to add services with lifetime)
<!-- End of picture text -->

<!-- Start of picture text -->
built-in IoC Container
<!-- End of picture text -->

ServiceDescriptor — IServiceCollection — instance — instance — instance

<!-- Start of picture text -->
Service Type — In the scope of a given HTTP request — Across different HTTP requests
Transient — New Instance — New Instance
Scoped — Same Instance — New Instance
Singleton — Same Instance — Same Instance
Application Lifetime — Singleton Instance
HTTP Request 1 — HTTP Request 2
Scoped Instance — Scoped Instance
Controller — Service — Controller — Service
Injection — Injection — Injection — Injection
Transient Instance — Transient Instance — Transient Instance — Transient Instance
<!-- End of picture text -->

# Service LifeCycle

**AddTransient** — سرویس‌های با lifetime transient هر بار که درخواست می‌شوند ساخته می‌شوند. این lifetime برای سرویس‌های سبک و stateless بهترین است.
**AddScoped** — سرویس‌های با lifetime scoped یک بار به ازای هر request ساخته می‌شوند.
**AddSingleton** — سرویس‌های با lifetime singleton نخستین بار که درخواست می‌شوند (یا اگر آنجا نمونه‌ای مشخص کنید، هنگام اجرای ConfigureServices) ساخته می‌شوند، و سپس هر درخواست بعدی از همان نمونه استفاده می‌کند.

تزریق سرویس با lifetime متفاوت به دیگری:
**هرگز سرویس‌های Scoped و Transient را به یک سرویس Singleton تزریق نکنید.** (این عملاً سرویس transient یا scoped را به singleton تبدیل می‌کند.)

**هرگز سرویس‌های Transient را به یک سرویس scoped تزریق نکنید.** (این سرویس transient را به scoped تبدیل می‌کند.)

##### **Keyed services**

اصطلاح *keyed services* به مکانیزمی برای ثبت و بازیابی سرویس‌های Dependency Injection (DI) با استفاده از keyها اشاره دارد.

به یک سرویس ثبت‌شده با مشخص کردن key با attribute `[FromKeyedServices]` دسترسی یابید.

<!-- Start of picture text -->
Microsoft.AspNetCore.Mvc;
Microsoft.AspNetCore.SignalR;
builder = WebApplication.CreateBuilder(args);
builder.Services.AddKeyedSingleton<ICache, BigCache>();
builder.Services.AddKeyedSingleton<ICache, SmallCache>();
builder.Services.AddControllers();
app = builder.Build();
app.MapGet("/big", ([FromKeyedServices("big")] ICache bigCache) => bigCache.Get("date"));
app.MapGet("/small", ([FromKeyedServices("small")] ICache smallCache) => smallCache.Get("date"));
<!-- End of picture text -->

### کلاس Singleton در برابر کلاس Static

Logger static است و state سراسری (LogFilePath) دارد. اگر چند بخش از application `LogFilePath` را تغییر دهند، می‌توانند با هم تداخل کنند. تست‌کردنش سخت است، و بدون مراقبت اضافه thread-safe نیست.

الگوهای توصیه‌شده برای multi-tenancy در DI — Orchard Core یک application framework برای ساخت applicationهای ماژولار و multi-tenant روی ASP.NET Core است. برای اطلاعات بیشتر، Orchard Core Documentation را ببینید.

سرویس ثبت‌شده توسط framework

<!-- Start of picture text -->
var app = builder.Build();
using (var serviceScope = app.Services.CreateScope())
{
    var services = serviceScope.ServiceProvider;
    var myDependency = services.GetRequiredService<IOperationSingleton>();
    Console.WriteLine($"singleton in create scope service: {myDependency.OperationId}");
}
<!-- End of picture text -->

Resolve کردن یک سرویس در startup برنامه

Resolve کردن یک سرویس در startup برنامه — کاربردها

- Seed کردن پایگاه داده
   - مثلاً چک کردن enumها، migrationها، ..
- کارهای warm-up یا jobهای پس‌زمینه
   - مثلاً مقداردهی اولیهٔ cacheها، ping کردن سرویس‌های بیرونی.
- اجرای دستی یک hosted service
   - اگر از IHostedService استفاده نمی‌کنید اما رفتار مشابهی می‌خواهید.
- انجام registration/منطق یک‌باره
   - مثلاً فرستادن یک event به یک سیستم monitoring، چک کردن licenseها و غیره.
