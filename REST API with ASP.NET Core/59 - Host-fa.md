---
title: Host
lang: fa
dir: rtl
chapter: 59
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - host
created: 2026-12-19
---

> [!abstract] فصل ۵۹ — ASP.NET Core
> در startup، یک اپ ASP.NET Core یک **host** می‌سازد — ظرفی برای هر منبعی که اپ نیاز دارد.

# ۵۹ — Host

## تعریف

> در startup، یک اپ ASP.NET Core **یک host می‌سازد**. host **همهٔ منابع اپ** را کپسوله می‌کند، مثل:

- یک **پیاده‌سازی HTTP server**
- **مؤلفه‌های middleware**
- **Logging**
- **serviceهای dependency injection (DI)**
- **Configuration**

## سه host

> سه host مختلف وجود دارد که می‌توانند یک اپ ASP.NET Core را اجرا کنند:

| Host | با نام دیگر | چه وقت استفاده کنید |
| ---- | ------------- | ----------- |
| **`WebApplication`** | Minimal Host | اپ‌های مدرن (.NET 6+) — پیش‌فرض |
| **.NET Generic Host + `ConfigureWebHostDefaults`** | Generic Host با web defaultها | سناریوهای ترکیبی worker + web |
| **ASP.NET Core `WebHost`** | host قدیمی | فقط کدبیس‌های قدیمی (پیش از 3.0) |

## Minimal host

```csharp
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
var app = builder.Build();
app.MapControllers();
app.Run();
```

## Generic host

```csharp
Host.CreateDefaultBuilder(args)
    .ConfigureWebHostDefaults(webBuilder =>
    {
        webBuilder.UseStartup<Startup>();
    })
    .Build()
    .Run();
```

## host چه چیزی را مالک است

```text
Host
 ├─ IHostApplicationLifetime  (start / stop notifications)
 ├─ IConfiguration
 ├─ ILoggerFactory
 ├─ IServiceProvider          (the DI container)
 ├─ IServer (Kestrel / IIS / HTTP.sys)
 └─ IHostedService instances  (background services)
```

> [!info] رابطه با background serviceها
> هر `IHostedService` — شامل `BackgroundService` و scheduler مربوط به Quartz — **توسط host شروع و متوقف می‌شود**. به [[67 - Background Service]] نگاه کنید.

> [!tip] Graceful shutdown
> `IHostApplicationLifetime.ApplicationStopping` پیش از dispose کردن serviceها توسط host فعال می‌شود. از آن (یا `stoppingToken`) استفاده کنید تا کار در جریان تمام شود به‌جای اینکه وسط کار کشته شود.

---

**قبلی:** [[85 - Anemic vs Rich Domain Model]] · **بعدی:** [[60 - Configuration]]

#rest-api/aspnet-core
