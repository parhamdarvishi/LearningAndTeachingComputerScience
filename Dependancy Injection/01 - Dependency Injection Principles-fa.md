---
title: اصول Dependency Injection
lang: fa
dir: rtl
chapter: 1
section: مبانی
tags:
  - dependency-injection
  - design-principle
  - design-pattern
  - inversion-of-control
created: 2026-11-15
---

> [!abstract] فصل ۱ — مبانی
> یک **design principle** راهنمای سطح‌بالا می‌دهد؛ یک **design pattern** راه‌حلی قابل استفادهٔ مجدد برای مسئله‌ای تکرارشونده است. Dependency Injection هم‌زمان در سه سطح زندگی می‌کند: یک **principle**، یک **pattern**، و یک **قابلیت framework**.

# ۱ — اصول Dependency Injection

## Principle یا pattern؟

> [!quote] دو تعریف از منبع
> **Design Principle:** چند راهنمای سطح‌بالا را فراهم می‌کند.
> **Design Pattern:** راه‌حل‌های قابل استفادهٔ مجدد برای مسئله‌ها.

| اصطلاح | چیست | ماهیت | مثال در این مطالب |
| ---- | ---------- | ------ | ------------------------ |
| **Design principle** | راهنمایی که هنگام طراحی دنبال می‌کنید | توصیه، مستقل از زبان | *Inversion of Control*، *Dependency Inversion Principle* |
| **Design pattern** | راه‌حل نام‌دار و قابل استفادهٔ مجدد برای یک مسئلهٔ عینی | دستور پختی دارای شکل | *Dependency Injection*، *Service Locator* |
| **Framework** | کدی در حال اجرا که کد شما را صدا می‌زند | ابزار عینی | container داخلی IoC در ASP.NET Core |

> [!info] چرا این تمایز مهم است
> یک **principle** را هرگز نمی‌توان «پیاده‌سازی کرد»؛ فقط می‌توان آن را **رعایت** کرد یا **نقض** کرد. یک **pattern** را می‌توان به روش‌های مختلفی پیاده‌سازی کرد. به همین دلیل DI در این مطالب هم به‌شکل یک *قاعدهٔ طراحی* (DIP) و هم به‌شکل *کد در حال کار* (`builder.Services.AddScoped<T>()`) ظاهر می‌شود.

## همان ایده در سه سطح ظاهر می‌شود

> [!example] نقشهٔ مفهومی کل مطالب
> ```text
>   Inversion of Control (IoC)        ← mechanism   : who creates / calls?
>     └── Dependency Inversion Principle (DIP)  ← principle : depend on abstractions
>           └── Dependency Injection (DI)       ← pattern   : the dependency is pushed in
>                 └── IoC Container             ← framework : IServiceCollection + IServiceProvider
> ```

| سطح | به چه سؤالی پاسخ می‌دهد | کجا پوشش داده شده |
| ----- | ------------------- | ---------- |
| **IoC** | *چه کسی* کنترل جریان را دارد — کلاس من یا framework؟ | [[02 - Inversion of Control and IoC Containers]] |
| **DIP** | کلاس من *به چه چیزی* باید وابسته باشد — یک کلاس concrete یا یک abstraction؟ | [[02 - Inversion of Control and IoC Containers]] |
| **DI** | وابستگی *چطور* می‌رسد — constructor، setter، متد؟ | [[04 - Types of Dependency Injection]] |
| **Container** | نگاشت interface → implementation *کجا* ثبت می‌شود؟ | [[07 - Important Interfaces and Classes]] |

> [!tip] نسخهٔ یک‌جمله‌ای
> **DI یک design pattern برای پیاده‌سازی IoC است**: به‌جای اینکه client بگوید `new SqlLogger()`، injector یک `ILogger` را به آن *تحویل می‌دهد*.

> [!info] بعدی
> مکانیزم پشت این pattern — و اصلی که اجرا می‌کند: [[02 - Inversion of Control and IoC Containers]].

---

**فهرست:** [[00 - Index]] · **بعدی:** [[02 - Inversion of Control and IoC Containers]]

#dependency-injection/foundations
