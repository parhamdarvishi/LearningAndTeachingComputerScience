---
title: Quartz.NET
lang: fa
dir: rtl
chapter: 69
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - background-services
  - quartz
created: 2026-12-19
---

> [!abstract] فصل ۶۹ — ASP.NET Core
> یک **job scheduler کامل** برای کارهای تکرارشونده به‌سبک cron.

# ۶۹ — Quartz.NET

## چیست

> **Quartz.NET** یک **سیستم زمان‌بندی job (job scheduling)** کامل و متن‌باز است که از کوچک‌ترین اپ‌ها تا سیستم‌های enterprise بزرگ قابل‌استفاده است.

## سه مفهوم اصلی

> Quartz.NET سه مفهوم اصلی دارد:

| مفهوم | معنا |
| ------- | ------- |
| **Job** | task پس‌زمینه‌ای که می‌خواهید اجرا شود |
| **Trigger** | کنترل می‌کند **چه زمانی** یک job اجرا شود — معمولاً بر اساس یک **زمان‌بندی (schedule)** |
| **Scheduler** | مسئول **هماهنگ‌کردن jobها و triggerها**، و اجرای jobها به‌نحوی که triggerها می‌خواهند |

```text
Scheduler
 ├─ Job A  ◄── Trigger (cron: 0 0/5 * * * ?)   → هر ۵ دقیقه
 ├─ Job B  ◄── Trigger (cron: 0 0 2 * * ?)     → روزانه ۰۲:۰۰
 └─ Job C  ◄── Trigger (simple: every 30 s)
```

## نصب

```powershell
dotnet add package Quartz.Extensions.Hosting
```

## یک job

```csharp
public class CleanupJob : IJob
{
    private readonly ILogger<CleanupJob> _logger;
    public CleanupJob(ILogger<CleanupJob> logger) => _logger = logger;

    public Task Execute(IJobExecutionContext context)
    {
        _logger.LogInformation("Running cleanup job at {Time}", DateTimeOffset.UtcNow);
        return Task.CompletedTask;
    }
}
```

## ثبت

```csharp
builder.Services.AddQuartz(q =>
{
    var jobKey = new JobKey(nameof(CleanupJob));

    q.AddJob<CleanupJob>(opts => opts.WithIdentity(jobKey));
    q.AddTrigger(opts => opts
        .ForJob(jobKey)
        .WithIdentity($"{nameof(CleanupJob)}-trigger")
        .WithCronSchedule("0 0 2 * * ?"));   // daily at 02:00 UTC
});

builder.Services.AddQuartzHostedService(q => q.WaitForJobsToComplete = true);
```

> [!tip] فرمت cron
> Quartz از **۶ فیلد** استفاده می‌کند: `second minute hour day-of-month month day-of-week`. آن فیلد مقدم اضافه، تفاوت اصلی با cron پنج‌فیلدی استاندارد است.

> [!warning] داخل یک web request زمان‌بندی نکنید
> jobهایی که در startup ثبت می‌شوند (مثل بالا) از restart جان سالم به در می‌برند و برای هر instance قابل‌مشاهده‌اند. زمان‌بندی از داخل controller به‌ازای هر deployment تکراری می‌سازد.

---

**قبلی:** [[68 - IHostedService vs BackgroundService]] · **بعدی:** [[70 - API Performance]]

#rest-api/background-services
