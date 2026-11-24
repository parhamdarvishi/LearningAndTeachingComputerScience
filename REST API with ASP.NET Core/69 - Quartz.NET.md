---
title: Quartz.NET
chapter: 69
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - background-services
  - quartz
created: 2026-11-14
---

> [!abstract] Chapter 69 — ASP.NET Core
> A **full-featured job scheduler** for cron-style recurring work.

# 69 — Quartz.NET

## What it is

> **Quartz.NET** is a full-featured, open-source **job scheduling system** that can be used from the smallest apps to large-scale enterprise systems.

## Three main concepts

> Quartz.NET has three main concepts:

| Concept | Meaning |
| ------- | ------- |
| **A job** | The background task you want to run |
| **A trigger** | Controls **when** a job runs — typically firing on some sort of **schedule** |
| **A scheduler** | Responsible for **coordinating the jobs and triggers**, executing the jobs as required by the triggers |

```text
Scheduler
 ├─ Job A  ◄── Trigger (cron: 0 0/5 * * * ?)   → every 5 minutes
 ├─ Job B  ◄── Trigger (cron: 0 0 2 * * ?)     → daily at 02:00
 └─ Job C  ◄── Trigger (simple: every 30 s)
```

## Install

```powershell
dotnet add package Quartz.Extensions.Hosting
```

## A job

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

## Registration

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

> [!tip] Cron format
> Quartz uses **6 fields**: `second minute hour day-of-month month day-of-week`. That extra leading field is the main difference from standard 5-field cron.

> [!warning] Do not schedule inside a web request
> Jobs registered at startup (as above) survive restarts and are visible to every instance. Scheduling from a controller creates duplicates on every deployment.

---

**Prev:** [[68 - IHostedService vs BackgroundService]] · **Next:** [[70 - API Performance]]

#rest-api/background-services
