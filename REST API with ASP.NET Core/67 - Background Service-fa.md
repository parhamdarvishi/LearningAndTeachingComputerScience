---
title: Background Service
lang: fa
dir: rtl
chapter: 67
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - background-services
created: 2026-12-19
---

> [!abstract] فصل ۶۷ — ASP.NET Core
> کار طولانی‌مدت که کنار request pipeline زندگی می‌کند.

# ۶۷ — Background Service

## دو راه

> **۲ راه** وجود دارد:
> - **`IHostedService`**
> - **`BackgroundService`**

## چرا — عملیات‌های طولانی‌مدت مثل

> **چرا → عملیات‌های طولانی‌مدت، مثل:**

- Taskهای زمان‌بندی‌شده
- پردازش پس‌زمینه
- کارهای نگهداری دوره‌ای

## سطح انتزاع (abstraction)

> **سطح انتزاع:**
> - **`IHostedService`**: نیازمند **پیاده‌سازی دستی** منطق start و stop است.
> - **`BackgroundService`**: پیاده‌سازی را ساده می‌کند با فراهم کردن یک **کلاس پایه با یک متد برای override**.

| جنبه | `IHostedService` | `BackgroundService` |
| ------ | ---------------- | ------------------- |
| متدهایی برای پیاده‌سازی | `StartAsync` **و** `StopAsync` | فقط `ExecuteAsync` |
| Boilerplate | بیشتر | کمتر |
| کنترل روی startup | ریزدانه | توسط کلاس پایه هندل می‌شود |
| کاربرد معمول | نیازهای چرخهٔ عمر پیچیده | حلقه‌های سادهٔ طولانی‌مدت |

## چطور ثبت می‌شود؟

```csharp
builder.Services.AddHostedService<OutboxPublisher>();
```

> [!warning] background serviceها **singleton** هستند
> یک hosted service از root provider resolve می‌شود، پس **نمی‌تواند** serviceهای scoped مثل `DbContext` را مستقیم تزریق کند. `IServiceScopeFactory` را تزریق کنید و به‌ازای هر واحد کار یک scope بسازید — به [[38 - Injecting Services with Different Lifetimes]] نگاه کنید.

---

**قبلی:** [[66 - Serilog]] · **بعدی:** [[68 - IHostedService vs BackgroundService]]

#rest-api/background-services
