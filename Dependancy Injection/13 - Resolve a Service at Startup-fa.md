---
title: Resolve کردن یک سرویس در Startup
lang: fa
dir: rtl
chapter: 13
section: Runtime Resolution
tags:
  - dependency-injection
  - scope
  - created-scope
  - startup
  - seeding
  - hosted-service
created: 2026-11-15
---

> [!abstract] فصل ۱۳ — Runtime Resolution
> برای استفاده از یک سرویس **scoped** پیش از نخستین request — seeding پایگاه داده، گرم‌کردن cache، اجرای یک job پس‌زمینه — با `app.Services.CreateScope()` یک **scope** بسازید و از `ServiceProvider` آن resolve کنید. هرگز سرویس scoped را از provider root resolve نکنید.

# ۱۳ — Resolve کردن یک سرویس در Startup

## الگو

> [!example] نمونهٔ منبع
> ```csharp
> var app = builder.Build();
>
> using (var serviceScope = app.Services.CreateScope())
> {
>     var services = serviceScope.ServiceProvider;
>     var myDependency = services.GetRequiredService<IOperationSingleton>();
>
>     Console.WriteLine($"singleton in create scope service: {myDependency.OperationId}");
> }
> ```

> [!important] چرا scope الزامی است
> - `app.Services` provider **root** است. resolve کردن سرویس **scoped** آنجا وقتی `ValidateScopes` روشن است خطای *«Cannot resolve scoped service … from root provider»* می‌دهد.
> - حتی وقتی خطا نمی‌دهد، یک سرویس scoped که از root resolve شده **برای همیشه** زنده می‌ماند — همان captive dependency در [[08 - Service Lifecycle]].
> - `using` تزئینی نیست: dispose کردن scope همه‌چیز ساخته‌شده درون آن را dispose می‌کند (`DbContext`، اتصال‌ها).

> [!warning] یک singleton که درون scope resolve می‌شود هنوز singleton است
> در نمونه، سرویس resolve‌شده `IOperationSingleton` است — ساختن یک scope به شما نمونهٔ جدیدی از یک singleton **نمی‌دهد**. مقدار `OperationId` چاپ‌شده همان مقدار سراسری application است. scope فقط برای سرویس‌های **scoped** و **transient** اهمیت دارد.

## Resolve کردن سرویس در startup برنامه — کاربردها

> [!quote] کاربردهای منبع
> - **Seeding پایگاه داده**
>   - مثلاً چک کردن enumها، migrationها، …
> - **کارهای warm-up یا jobهای پس‌زمینه**
>   - مثلاً مقداردهی اولیهٔ cacheها، ping کردن سرویس‌های بیرونی.
> - **اجرای دستی یک hosted service**
>   - اگر از `IHostedService` استفاده نمی‌کنید اما رفتار مشابهی می‌خواهید.
> - **انجام registration/منطق یک‌باره**
>   - مثلاً فرستادن یک event به یک سیستم monitoring، چک کردن licenseها و غیره.

| کاربرد | چه چیزی را resolve کنیم | lifetime هدف |
| -------- | --------------- | ---------------------- |
| **Seed پایگاه داده** | `AppDbContext` + یک سرویس seeder | **scoped** — به scope نیاز دارد |
| **اعمال migrationها / چک enumها** | `AppDbContext` (`Database.Migrate()`) | **scoped** |
| **گرم‌کردن cacheها** | سرویس cache | معمولاً **singleton** (scope همچنان توصیه می‌شود) |
| **Ping سرویس‌های بیرونی** | `HttpClient` نوع‌دار از طریق `IHttpClientFactory` | factory singleton، client scoped |
| **اجرای دستی یک hosted service** | `IHostedService` / `IHostedLifecycleService` | **singleton** — اما `.StartAsync` باید awaited شود |
| **registration / منطق یک‌باره** | یک سرویس «startup task» | scoped |
| **چک licenseها / ارسال event monitoring** | client | singleton |

> [!example] امن‌ترین شکل startup
> ```csharp
> var app = builder.Build();
>
> await using (var scope = app.Services.CreateAsyncScope())
> {
>     var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
>     await db.Database.MigrateAsync();
>
>     var seeder = scope.ServiceProvider.GetRequiredService<IDataSeeder>();
>     await seeder.SeedAsync();
> }
>
> app.Run();
> ```

## جایگزین‌هایی که باید اول در نظر بگیرید

| جایگزین | چه وقت بهتر است |
| ----------- | ----------------- |
| **`IHostedService` / `BackgroundService`** | کار طولانی‌مدت است یا نباید startup را مسدود کند — host خودش scope را برایتان می‌سازد |
| **`IStartupFilter` / کلاس `Startup`** | باید چیزی *یک بار* درون pipeline اجرا شود |
| **یک «startup task» scoped** که به‌عنوان `IHostedService` ثبت شود | می‌خواهید seeding بخشی از چرخهٔ حیات host باشد، قابل تست و قابل لغو |
| **eventهای `IHostApplicationLifetime`** | به `ApplicationStarted` / `ApplicationStopping` / `ApplicationStopped` نیاز دارید |

> [!danger] مسدود کردن `app.Run()`
> هر چیزی پیش از `app.Run()` نخستین request سرو‌شده را به تأخیر می‌اندازد. seeding طولانی، health check را مسدود می‌کند و load balancer ممکن است app را مرده بپندارد. برای هر چیزی کندتر از چند ثانیه، یک background service با flag readiness (`/health/ready`) را ترجیح دهید.

> [!tip] آیا اصلاً به scope نیاز دارد؟
> فقط سرویس‌های **scoped** به `CreateScope()` نیاز دارند. یک **singleton** را می‌توان مستقیماً با `app.Services.GetRequiredService<T>()` resolve کرد — اما ساختن scope به‌هرحال کد را یکنواخت و آینده‌نگر نگه می‌دارد.

> [!info] مرتبط
> Scope validation و captive dependencyها: [[08 - Service Lifecycle]] · lifetime `DbContext` در عمل: *[[04 - DbContext Lifetime]]* در یادداشت‌های **[[00 - Index|Entity Framework]]**.

---

**قبلی:** [[12 - Framework Registered Services]] · **فهرست:** [[00 - Index]]

#dependency-injection/startup
