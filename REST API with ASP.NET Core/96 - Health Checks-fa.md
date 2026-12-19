---
title: Health Checkها
lang: fa
dir: rtl
chapter: 96
section: Observability
tags:
  - rest-api
  - aspnet-core
  - health-checks
created: 2026-12-19
---

> [!abstract] فصل ۹۶ — Observability
> یک endpoint استاندارد `/health` تا orchestratorها و load balancerها بدانند اپ زنده است یا نه.

# ۹۶ — Health Checks

## چرا probeها وجود دارند

> **Health probeها** می‌توانند توسط **container orchestratorها و load balancerها** برای بررسی وضعیت اپ استفاده شوند. مثلاً یک container orchestrator ممکن است به یک health check شکست‌خورده با **توقف یک rolling deployment** یا **restart کردن یک container** پاسخ دهد. یک load balancer ممکن است به یک اپ ناسالم با **هدایت ترافیک به دور از نمونهٔ مشکل‌دار به یک نمونهٔ سالم** واکنش دهد.

- **استفاده از حافظه، دیسک و دیگر منابع فیزیکی سرور** می‌تواند برای سلامت monitor شود.
- Health checkها می‌توانند **dependencyهای** اپ مثل **databaseها و endpointهای سرویس بیرونی** را تست کنند تا availability و عملکرد عادی را تأیید کنند.

## Health Checkها چه چیزی را بررسی می‌کنند

> Health checkها راهی برای **monitor و تأیید سلامت مؤلفه‌های مختلف** یک اپلیکیشن فراهم می‌کنند، شامل:

- Databaseها
- APIها
- Cacheها
- سرویس‌های بیرونی

## نصب

> نصب پکیج: `dotnet add package AspNetCore.HealthChecks.UI`

```powershell
dotnet add package AspNetCore.HealthChecks.UI.Client
dotnet add package AspNetCore.HealthChecks.SqlServer
```

## ثبت

```csharp
builder.Services.AddHealthChecks()
    .AddSqlServer(builder.Configuration.GetConnectionString("Default")!,
                  name: "sql", tags: new[] { "db", "ready" })
    .AddUrlGroup(new Uri("https://api.partner.example.com/ping"),
                 name: "partner-api", tags: new[] { "external" });

var app = builder.Build();

app.MapHealthChecks("/health/live");                        // liveness
app.MapHealthChecks("/health/ready", new HealthCheckOptions  // readiness
{
    Predicate = r => r.Tags.Contains("ready"),
    ResponseWriter = UIResponseWriter.WriteHealthCheckUIResponse
});
```

## مقادیر وضعیت سلامت

> **مقادیر Health Check:**

| مقدار | معنا | HTTP معمول |
| ----- | ------- | ------------ |
| **`HealthStatus.Healthy`** | همه‌چیز کار می‌کند | `200` |
| **`HealthStatus.Degraded`** | کار می‌کند، اما با قابلیت کاهش‌یافته | `200` |
| **`HealthStatus.Unhealthy`** | یک مؤلفهٔ حیاتی شکست خورد | `503` |

> [!info] Liveness در برابر readiness
> - **Liveness** — *«آیا process زنده است؟»* شکست آن باعث **restart** container توسط orchestrator می‌شود. آن را ارزان و بدون dependency نگه دارید.
> - **Readiness** — *«آیا این نمونه می‌تواند ترافیک سرو کند؟»* شکست آن نمونه را از **load balancer** خارج می‌کند بدون restart کردن آن. این‌جاست که بررسی‌های database جا دارند.

> [!danger] هرگز بررسی database را در liveness نگذارید
> یک لحظه اختلال database همهٔ podها را هم‌زمان restart می‌کند، و یک خرابی کوچک را به خرابی کامل تبدیل می‌کند. برای پیاده‌سازی سفارشی به [[97 - Custom Health Check]] نگاه کنید.

---

**قبلی:** [[95 - API Versioning]] · **بعدی:** [[97 - Custom Health Check]]

#rest-api/health-checks
