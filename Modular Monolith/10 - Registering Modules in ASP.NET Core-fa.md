---
title: ثبت ماژول‌ها در ASP.NET Core
lang: fa
dir: rtl
chapter: 10
section: پیاده‌سازی
tags:
  - modular-monolith
  - aspnet-core
  - composition-root
  - dependency-injection
created: 2026-12-19
---

> [!abstract] فصل ۱۰ — پیاده‌سازی
> در یک Modular Monolith با ASP.NET Core، اپلیکیشن اصلی معمولاً نقش **Host** و **Composition Root** را بازی می‌کند. این host اپلیکیشن را **start** می‌کند و **serviceها و endpointهای هر ماژول** را **ثبت (register)** می‌کند.

# ۱۰ — ثبت ماژول‌ها در ASP.NET Core

> [!quote] عیناً
> در یک Modular Monolith با ASP.NET Core، اپلیکیشن اصلی معمولاً نقش **Host** و **Composition Root** را بازی می‌کند.
>
> این اپلیکیشن را start می‌کند و **serviceها و endpointهای exposed شده توسط هر ماژول** را register می‌کند.

## ثبت serviceها

> [!quote] عیناً
> یک ماژول می‌تواند یک **extension method** برای ثبت وابستگی‌هایش بیرون بدهد:
>
> ```csharp
> public static class AppointmentModuleRegistration
> {
>     public static IServiceCollection AddAppointmentModule(
>         this IServiceCollection services,
>         IConfiguration configuration)
>     {
>         services.AddAppointmentApplication();
>         services.AddAppointmentInfrastructure(configuration);
>
>         return services;
>     }
> }
> ```
>
> host متد ثبت را صدا می‌زند:
>
> ```csharp
> builder.Services.AddAppointmentModule(
>     builder.Configuration);
> ```

> [!tip] چه چیزی را ثبت کنیم؟
> `AddAppointmentModule` فقط **چیزهایی را که ماژول به آن‌ها نیاز دارد** ثبت می‌کند: handlerها، queryها، `DbContext`، پیاده‌سازی contractهایش. host **نباید بداند** داخل ماژول چه خبر است.

## ثبت endpointها

> [!quote] عیناً
> یک ماژول می‌تواند یک **متد map کردن endpoint** را هم بیرون بدهد:
>
> ```csharp
> public static IEndpointRouteBuilder MapAppointmentModule(
>     this IEndpointRouteBuilder endpoints)
> {
>     // Map the module's endpoints here.
>     return endpoints;
> }
> ```
>
> host ماژول را map می‌کند:
>
> ```csharp
> app.MapAppointmentModule();
> ```

```text
Program.cs — Host فقط entry pointها را صدا می‌زند
   builder.Services.AddDoctorModule(builder.Configuration);
   builder.Services.AddAppointmentModule(builder.Configuration);
   builder.Services.AddPaymentModule(builder.Configuration);
   ...
   app.MapDoctorModule();
   app.MapAppointmentModule();
   app.MapPaymentModule();
```

> [!quote] عیناً
> نام دقیق متدها و سازمان‌دهی‌شان **انتخاب‌های طراحی** هستند. نکتهٔ مهم این است که host ماژول‌ها را از طریق **entry pointهای عمومیِ موردنظرشان** compose کند، نه اینکه به **کلاس‌های داخلی‌شان** دست بزند.

## چرا از این رویکرد استفاده کنیم؟

> [!quote] عیناً
> - **پیکربندی startup را سازمان‌یافته نگه می‌دارد.**
> - به هر ماژول کنترل ثبت‌های خودش را می‌دهد.
> - **دانشی که host به internals ماژول‌ها نیاز دارد را کم می‌کند.**
> - **ترکیب (composition) ماژول‌ها را صریح می‌کند.**

## این مسیر به کجا می‌رسد

> [!info] بعدی
> ماژول‌ها compose شدند — حالا چطور مطمئن شویم کار می‌کنند؟ → [[11 - Testing a Modular Monolith]].

---

**قبلی:** [[09 - Data Ownership and EF Core]] · **فهرست:** [[00 - Index]] · **بعدی:** [[11 - Testing a Modular Monolith]]

#modular-monolith/implementation
