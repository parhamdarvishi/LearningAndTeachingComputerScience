---
title: Interfaceها و کلاس‌های مهم
lang: fa
dir: rtl
chapter: 36
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - dependency-injection
created: 2026-12-19
---

> [!abstract] فصل ۳۶ — ASP.NET Core
> مجموعهٔ کوچک تایپ‌هایی که container داخلی IoC را می‌سازند.

# ۳۶ — Interfaceها و کلاس‌های مهم

## Interfaceها

### `IServiceProvider`

> `IServiceProvider` یک **مکانیزم برای resolve کردن یک service در runtime** تعریف می‌کند.

```csharp
var service = app.Services.GetRequiredService<IOrderRepository>();
```

### `IServiceCollection`

> interface `IServiceCollection` یک **contract برای ثبت و پیکربندی مجموعه‌ای از service descriptorها** تعریف می‌کند. از `IServiceCollection` یک `IServiceProvider` می‌سازیم.

```csharp
builder.Services.AddScoped<IOrderRepository, SqlOrderRepository>();
```

## کلاس‌ها

| کلاس | نقش |
| ----- | ---- |
| **`ServiceProvider`** | container ساخته‌شده؛ `IServiceProvider` را پیاده می‌کند، نمونه‌ها را resolve و cache می‌کند |
| **`ServiceCollection`** | فهرست mutable ثبت‌ها که در startup استفاده می‌شود |
| **`ServiceDescriptor`** | یک رکورد ثبت: نوع service، پیاده‌سازی، lifetime |
| **`ServiceCollectionServiceExtensions`** | متدهای extension `AddTransient` / `AddScoped` / `AddSingleton` |
| **`ServiceCollectionContainerBuilderExtensions`** | `BuildServiceProvider()` — collection را به provider تبدیل می‌کند |

## جریان

```text
new ServiceCollection()            // ServiceCollection
   │  .AddScoped<A, AImpl>()       // ServiceDescriptor entries
   │  .AddSingleton<B>()           //   via ServiceCollectionServiceExtensions
   ▼
BuildServiceProvider()             // ServiceCollectionContainerBuilderExtensions
   ▼
IServiceProvider / ServiceProvider  // runtime resolution
```

> [!tip] ثبت پس از build تغییرناپذیر است
> در مدل hosting کمینه، `builder.Services` یک `ServiceCollection` است؛ `app.Services` همان `ServiceProvider` **ساخته‌شده** است. نمی‌توانید پس از `builder.Build()` ثبت اضافه کنید.

> [!info] `IHttpContextAccessor`
> برای دسترسی به `HttpContext` فعلی از یک service singleton، `AddHttpContextAccessor()` را ثبت کنید — اما ترجیح بدهید داده را صریحاً پاس بدهید. به [[38 - Injecting Services with Different Lifetimes]] نگاه کنید.

---

**قبلی:** [[27 - Dependency Injection]] · **بعدی:** [[37 - Service Lifecycle]]

#rest-api/dependency-injection
