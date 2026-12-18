---
title: Interfaceها و کلاس‌های مهم
lang: fa
dir: rtl
chapter: 7
section: DI در ASP.NET Core
tags:
  - dependency-injection
  - iserviceprovider
  - iservicecollection
  - servicedescriptor
  - extension-methods
created: 2026-11-15
---

> [!abstract] فصل ۷ — DI در ASP.NET Core
> container داخلی از **دو interface** (`IServiceProvider`، `IServiceCollection`) و **پنج کلاس** (`ServiceProvider`، `ServiceCollection`، `ServiceDescriptor`، `ServiceCollectionServiceExtensions`، `ServiceCollectionContainerBuilderExtensions`) ساخته شده است.

# ۷ — Interfaceها و کلاس‌های مهم

## فهرست منبع

> [!quote] Interfaceها
> ۱. **`IServiceProvider`** — مکانیزمی برای **resolve کردن یک سرویس در زمان اجرا** تعریف می‌کند.
> ۲. **`IServiceCollection`** — قراردادی برای **ثبت و پیکربندی یک مجموعه از service descriptorها** تعریف می‌کند. **از `IServiceCollection` یک `IServiceProvider` می‌سازیم.**

> [!quote] کلاس‌ها
> ۱. `ServiceProvider`
> ۲. `ServiceCollection`
> ۳. `ServiceDescriptor`
> ۴. `ServiceCollectionServiceExtensions`
> ۵. `ServiceCollectionContainerBuilderExtensions`

## نگاشت interface → کلاس

| Interface | نقش | پیاده‌سازی داخلی | ساخته‌شده توسط / برای |
| --------- | ---- | ----------------------- | ---------------- |
| `IServiceCollection` | **registration** — یک لیست از descriptorها | `ServiceCollection` (یک `List<ServiceDescriptor>`) | پارامتر `ConfigureServices` / `builder.Services` |
| `IServiceProvider` | **resolution** — گرفتن یک نمونه | `ServiceProvider` (provider داخلی) | ساخته‌شده توسط `BuildServiceProvider()` |
| `ServiceDescriptor` | یک **registration**: نوع سرویس، پیاده‌سازی، lifetime | خود کلاس | اضافه‌شده توسط `AddSingleton/AddScoped/AddTransient` |

> [!example] کل pipeline در پنج خط
> ```csharp
> IServiceCollection services = new ServiceCollection();    // registration
>
> services.AddSingleton<IClock, SystemClock>();            // ServiceCollectionServiceExtensions
> services.AddScoped<ICustomerRepository, CustomerRepository>();
>
> // ServiceCollectionContainerBuilderExtensions
> IServiceProvider provider = services.BuildServiceProvider();   // ← build
>
> var repository = provider.GetRequiredService<ICustomerRepository>();   // ← resolve
> ```

## دو کلاس extension method

| کلاس | چه چیزی فراهم می‌کند | الگوی امضا |
| ----- | -------- | ----------------- |
| **`ServiceCollectionServiceExtensions`** | متدهای ثبت lifetime | `AddSingleton<TService, TImplementation>()`، `AddScoped…`، `AddTransient…` — متدهای extension **برای اضافه کردن سرویس‌ها با یک lifetime** |
| **`ServiceCollectionContainerBuilderExtensions`** | پل از collection به provider | `IServiceProvider BuildServiceProvider()` — متد extension **برای گرفتن یک `IServiceProvider` از `ServiceCollection`** |

```text
   IServiceProvider                     IServiceCollection
        ▲                                      │
        │                                      │  IList<ServiceDescriptor>
        │                                      ▼
   ServiceProvider  ◄── BuildServiceProvider ──  ServiceCollection
        │  (ServiceCollectionContainerBuilderExtensions)
        │
        │  + GetService()      ← resolve
        │  + GetRequiredService()
        │  + CreateScope()     ← one scope per HTTP request
        │
        └── built from N × ServiceDescriptor
                                            ▲
                                            │  AddSingleton / AddScoped / AddTransient
                                            │  (ServiceCollectionServiceExtensions)
```

> [!important] اول registration بعد build — هرگز قاطی نکنید
> `IServiceCollection` **فقط هنگام ساخت (building) قابل تغییر است**. پس از `builder.Build()` provider عملاً immutable است؛ اضافه کردن سرویس‌ها بعداً روی گراف ساخته‌شده اثری ندارد.

> [!example] خود descriptor
> ```csharp
> var descriptor = new ServiceDescriptor(
>     serviceType: typeof(IClock),
>     implementationType: typeof(SystemClock),
>     lifetime: ServiceLifetime.Singleton);
>
> builder.Services.Add(descriptor);   // the Add* methods do exactly this
> ```

| property descriptor | معنا |
| ------------------- | ------- |
| `ServiceType` | abstractionی که resolve می‌کنید (معمولاً یک interface) |
| `ImplementationType` *یا* `ImplementationFactory` *یا* `ImplementationInstance` | نوع concrete، یک `Func<IServiceProvider, T>`، یا یک object آماده |
| `Lifetime` | `Singleton` · `Scoped` · `Transient` — ببینید [[08 - Service Lifecycle]] |
| `Key` | key یک سرویس **keyed** — ببینید [[09 - Keyed Services]] |

> [!tip] چرا به‌ندرت این نام‌ها را می‌بینید
> `builder.Services` یک `IServiceCollection` است؛ باقی چیزها پشت متدهای extension پنهان‌اند. معمولاً فقط با `Add…` و `GetRequiredService<T>()` / `CreateScope()` سروکار دارید.

> [!info] بعدی
> مقدار `Lifetime` درون descriptor: [[08 - Service Lifecycle]].

---

**قبلی:** [[06 - Framework Services and Application Services]] · **فهرست:** [[00 - Index]] · **بعدی:** [[08 - Service Lifecycle]]

#dependency-injection/aspnet-core
