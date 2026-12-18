---
title: چرخهٔ حیات سرویس (Service Lifecycle)
lang: fa
dir: rtl
chapter: 8
section: DI در ASP.NET Core
tags:
  - dependency-injection
  - lifetime
  - transient
  - scoped
  - singleton
  - captive-dependency
created: 2026-11-15
---

> [!abstract] فصل ۸ — DI در ASP.NET Core
> سه lifetime: **`AddTransient`** — هر بار که درخواست می‌شود یک نمونهٔ جدید؛ **`AddScoped`** — یک نمونه به ازای هر **HTTP request**؛ **`AddSingleton`** — یک نمونه برای کل **عمر application**.

# ۸ — Service Lifecycle

## سه lifetime

> [!quote] از منبع
> - **`AddTransient`** — سرویس‌های با lifetime transient **هر بار که درخواست می‌شوند ساخته می‌شوند**. این lifetime برای سرویس‌های **سبک و بی‌حالت (stateless)** بهترین است.
> - **`AddScoped`** — سرویس‌های با lifetime scoped **یک بار به ازای هر request** ساخته می‌شوند.
> - **`AddSingleton`** — سرویس‌های با lifetime singleton **نخستین بار که درخواست می‌شوند** (یا اگر آنجا نمونه‌ای مشخص کنید، هنگام اجرای `ConfigureServices`) ساخته می‌شوند، و سپس **هر درخواست بعدی از همان نمونه استفاده می‌کند**.

> [!example] ثبت
> ```csharp
> builder.Services.AddTransient<IEmailSender, EmailSender>();
> builder.Services.AddScoped<ICustomerRepository, CustomerRepository>();
> builder.Services.AddSingleton<IClock, SystemClock>();
> ```

## ماتریس

> [!quote] جدول منبع
> | نوع سرویس | در محدودهٔ یک HTTP request داده‌شده | در HTTP requestهای مختلف |
> | ------------ | ------------------------------------ | ------------------------------ |
> | **Transient** | نمونهٔ جدید | نمونهٔ جدید |
> | **Scoped** | همان نمونه | نمونهٔ جدید |
> | **Singleton** | همان نمونه | همان نمونه |

```text
   Application lifetime
   ├── Singleton instance ................................ (one, forever)
   │
   ├── HTTP Request 1                          ├── HTTP Request 2
   │   ├── Scoped instance                     │   ├── Scoped instance  (different)
   │   │    ├── Controller  (injection)        │   │    ├── Controller
   │   │    └── Service     (injection)        │   │    └── Service
   │   └── Transient × N (a new one per resolve)│   └── Transient × N
   │
   └── Scoped instances are disposed at the end of each request
```

| Lifetime | ساخته می‌شود | dispose می‌شود | خوب برای | بد برای |
| -------- | ------- | -------- | -------- | ------- |
| **Transient** | هر resolve | در پایان scope مالک | کمک‌کننده‌های سبک، stateless | objectهای سنگین، cacheهای stateful |
| **Scoped** | یک بار به ازای هر request / scope | پایان scope | `DbContext`، state هر request، unit of work | cacheهای بین‌request |
| **Singleton** | نخستین resolve (یا در registration با یک instance) | پایان application | configuration، cacheها، سرویس‌های stateless | هر چیزی که state scoped یا `IHttpContextAccessor.Value` نگه دارد |

> [!tip] انتخاب lifetime
> برای هر چیزی که به دادهٔ مختص request دست می‌زند با **scoped** شروع کنید، **singleton** فقط برای سرویس‌هایی که واقعاً stateless یا thread-safe هستند، و **transient** فقط برای objectهای ارزان. `DbContext` باید **scoped** باشد — ببینید *[[04 - DbContext Lifetime]]*.

## هرگز lifetimeها را در جهت اشتباه قاطی نکنید

> [!danger] دو قاعدهٔ سخت منبع
> - **هرگز سرویس‌های Scoped و Transient را به یک سرویس Singleton تزریق نکنید.** *(این عملاً سرویس transient یا scoped را به singleton تبدیل می‌کند.)*
> - **هرگز سرویس‌های Transient را به یک سرویس Scoped تزریق نکنید.** *(این سرویس transient را به scoped تبدیل می‌کند.)*

> [!warning] Captive dependency
> یک **singleton** که سرویس **scoped** می‌گیرد، آن نمونه را **برای همیشه** به‌دام می‌اندازد — هرگز آزاد نمی‌شود، و در یک web app یعنی `DbContext` یک کاربر (و داده‌های tracked آن) با هر کاربر دیگر به اشتراک گذاشته می‌شود. **scope validation** در container هنگام startup در محیط **Development** خطای *«Cannot consume scoped service … from singleton …»* را می‌دهد؛ در Production چک خاموش است، پس باگ بی‌صدا ارسال می‌شود.
> ```csharp
> builder.Host.UseDefaultServiceProvider(options =>
> {
>     options.ValidateScopes = true;      // on by default only in Development
>     options.ValidateOnBuild = true;     // walks the whole graph at startup
> });
> ```

| مصرف‌کننده → وابستگی | Singleton | Scoped | Transient |
| --------------------- | :-------: | :----: | :-------: |
| **Singleton** | ✅ | ❌ **captive** | ❌ **captive** |
| **Scoped** | ✅ | ✅ | ❌ *becomes scoped* |
| **Transient** | ✅ | ✅ | ✅ |

> [!info] یک استثنای مشروع رایج
> یک **singleton** می‌تواند به `IServiceScopeFactory` (که خودش هم singleton است) وابسته باشد و *به ازای هر عملیات* یک scope بسازد — به این ترتیب background serviceها می‌توانند با خیال راحت از یک `DbContext` scoped استفاده کنند.

## جدول منبع در descriptor زندگی می‌کند

> [!example] lifetime فقط یک property است
> ```csharp
> new ServiceDescriptor(typeof(ICustomerRepository), typeof(CustomerRepository), ServiceLifetime.Scoped);
> //                                                                     ^^^^^^^^^^^^^^^^^^^
> //                        which is exactly what AddScoped does
> ```

> [!info] بعدی
> بُعد چهارمی که در .NET 8 اضافه شد — **key**: [[09 - Keyed Services]].

---

**قبلی:** [[07 - Important Interfaces and Classes]] · **فهرست:** [[00 - Index]] · **بعدی:** [[09 - Keyed Services]]

#dependency-injection/lifetime
