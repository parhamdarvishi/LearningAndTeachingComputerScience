---
title: Multi-Tenancy در DI
lang: fa
dir: rtl
chapter: 11
section: انتخاب‌های طراحی
tags:
  - dependency-injection
  - multi-tenancy
  - orchard-core
  - scoped
  - tenant
created: 2026-11-15
---

> [!abstract] فصل ۱۱ — انتخاب‌های طراحی
> در یک application **multi-tenant** یک نمونه از application به مشتریان بسیاری (*tenantها*) سرویس می‌دهد. DI همان جایی است که tenantها از هم جدا می‌شوند: سرویس‌های مخصوص tenant **scoped** هستند، و tenant **یک بار به ازای هر request** resolve می‌شود.

# ۱۱ — Multi-Tenancy در DI

## اشارهٔ منبع

> [!quote] از منبع
> **الگوهای توصیه‌شده برای multi-tenancy در DI**
> *Orchard Core یک application framework برای ساخت applicationهای ماژولار و multi-tenant روی ASP.NET Core است. برای اطلاعات بیشتر، **Orchard Core Documentation** را ببینید.*

> [!info] چرا Orchard Core مرجع است
> Orchard Core **یک host، چند tenant** اجرا می‌کند، هر tenant با **pipeline درخواست خودش، تنظیمات خودش و collection سرویس خودش** — همه درون همان process. مدل DI آن نمونهٔ کانونی «سرویس‌های per-tenant» در ASP.NET Core است، پس هنگام نیاز به این pattern، همان خواندن توصیه‌شده است.

## tenant در گراف کجا زندگی می‌کند

```text
   HTTP request  ──►  TenantResolutionMiddleware  ──►  ITenantContext (scoped, per request)
                                                          │
                                    ┌─────────────────────┼─────────────────────┐
                                    ▼                     ▼                     ▼
                            ITenantConnection      ITenantSettings        tenant-aware
                            (scoped, per tenant)   (scoped, cached)       repositories
```

> [!important] قاعدهٔ lifetime
> **tenant به request گره‌خورده (request-scoped) است.** هر چیزی که به tenant وابسته است باید **scoped** (یا transient) باشد، هرگز singleton — وگرنه نخستین tenantی که آن را resolve کند، نمونه را برای همه *به‌دام می‌اندازد*. این دقیقاً همان captive dependency از [[08 - Service Lifecycle]] است، با یک پیامد امنیتی.

| سرویس | lifetime درست | دلیل |
| ------- | ---------------- | ------ |
| `ITenantContext` (tenant جاری) | **Scoped** | یک tenant به ازای هر request |
| `ITenantConnectionFactory` (connection string به ازای tenant) | **Singleton** یا scoped | resolution بدون state؛ خود *connection* scoped است |
| `DbContext` با فیلتر tenant | **Scoped** | الزام EF Core — ببینید *[[04 - DbContext Lifetime]]* |
| cache per-tenant | **Singleton** (dictionary با کلید tenant) | یک cache، پارتیشن‌بندی‌شده با key |
| تنظیمات per-tenant (`IOptions<T>`) | **Singleton** | options immutable هستند — آن‌ها را از طریق یک accessor scoped بخوانید |

## یک پیاده‌سازی کمینه

> [!example] Tenant context + resolution
> ```csharp
> public interface ITenantContext
> {
>     string TenantId { get; }
> }
>
> public sealed class TenantContext : ITenantContext
> {
>     public string TenantId { get; internal set; } = "default";
> }
>
> public sealed class TenantResolutionMiddleware
> {
>     private readonly RequestDelegate _next;
>     public TenantResolutionMiddleware(RequestDelegate next) => _next = next;
>
>     public async Task InvokeAsync(HttpContext context, ITenantContext tenant)
>     {
>         tenant.TenantId = context.Request.Host.Host;  // e.g. acme.example.com
>         await _next(context);
>     }
> }
> ```
> ```csharp
> builder.Services.AddScoped<ITenantContext, TenantContext>();
> builder.Services.AddSingleton<ITenantCache>();
> // …
> app.UseMiddleware<TenantResolutionMiddleware>();
> ```

> [!tip] resolution آگاه از tenant
> وقتی **خود پیاده‌سازی** به tenant وابسته است، آن را درون scope درخواست resolve کنید به‌جای به‌دام‌انداختن آن:
> ```csharp
> var repository = scope.ServiceProvider
>     .GetRequiredKeyedService<IOrderRepository>(tenant.TenantId);
> ```
> keyed serviceها ([[09 - Keyed Services]]) و `IServiceScopeFactory` دو بلوک سازندهٔ این pattern هستند.

> [!danger] tenant را در singleton نگذارید
> یک singleton که `CurrentTenantId` را ذخیره می‌کند، هم‌زمان توسط **همهٔ** tenantها به اشتراک گذاشته می‌شود — زیر بار، tenant A می‌تواند دادهٔ tenant B را بخواند. tenant **state درخواست** است، پس متعلق به یک سرویس scoped است (یا `HttpContext.Items`).

> [!info] بعدی
> سرویس‌هایی که framework برایتان ثبت می‌کند: [[12 - Framework Registered Services]].

---

**قبلی:** [[10 - Singleton Class over Static Class]] · **فهرست:** [[00 - Index]] · **بعدی:** [[12 - Framework Registered Services]]

#dependency-injection/multi-tenancy
