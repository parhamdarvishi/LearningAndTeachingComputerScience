---
title: Custom Health Check
lang: fa
dir: rtl
chapter: 97
section: Observability
tags:
  - rest-api
  - aspnet-core
  - health-checks
created: 2026-12-19
---

> [!abstract] فصل ۹۷ — Observability
> نوشتن **`IHealthCheck`** خودتان، و سفارشی‌سازی کد پاسخ.

# ۹۷ — Custom Health Check

## پیاده‌سازی `IHealthCheck`

```csharp
public class StorageQuotaHealthCheck : IHealthCheck
{
    private readonly IStorageQuotaService _quota;

    public StorageQuotaHealthCheck(IStorageQuotaService quota) => _quota = quota;

    public async Task<HealthCheckResult> CheckHealthAsync(
        HealthCheckContext context,
        CancellationToken cancellationToken = default)
    {
        var usage = await _quota.GetUsagePercentAsync(cancellationToken);

        var data = new Dictionary<string, object> { ["usagePercent"] = usage };

        return usage switch
        {
            < 80 => HealthCheckResult.Healthy("Storage usage is normal.", data),
            < 95 => HealthCheckResult.Degraded("Storage usage is high.", data: data),
            _    => HealthCheckResult.Unhealthy("Storage is almost full.", data: data)
        };
    }
}
```

## ثبت آن

```csharp
builder.Services.AddScoped<IStorageQuotaService, StorageQuotaService>();

builder.Services.AddHealthChecks()
    .AddCheck<StorageQuotaHealthCheck>(
        name: "storage-quota",
        failureStatus: HealthStatus.Degraded,
        tags: new[] { "ready", "storage" });
```

## سفارشی‌سازی کد پاسخ

> **سفارشی‌سازی کد پاسخ در HealthCheck**

```csharp
app.MapHealthChecks("/health", new HealthCheckOptions
{
    ResponseWriter = async (context, report) =>
    {
        context.Response.ContentType = "application/json";

        // mapping سفارشی: Degraded → 200 به‌جای 503 پیش‌فرض
        context.Response.StatusCode = report.Status switch
        {
            HealthStatus.Healthy  => StatusCodes.Status200OK,
            HealthStatus.Degraded => StatusCodes.Status200OK,
            _                     => StatusCodes.Status503ServiceUnavailable
        };

        await context.Response.WriteAsJsonAsync(new
        {
            status = report.Status.ToString(),
            totalDuration = report.TotalDuration.TotalMilliseconds,
            checks = report.Entries.Select(e => new
            {
                name = e.Key,
                status = e.Value.Status.ToString(),
                duration = e.Value.Duration.TotalMilliseconds,
                description = e.Value.Description
            })
        });
    }
});
```

## انتخاب `failureStatus`

| `failureStatus` | چه وقت استفاده کنید |
| --------------- | -------- |
| `Unhealthy` | dependencyی که سرو کردن ترافیک را ناممکن می‌کند |
| `Degraded` | dependency غیرحیاتی — ترافیک می‌تواند ادامه یابد |
| `Healthy` | فقط اطلاعاتی (گزارش بده، هرگز fail نکن) |

> [!tip] به هر check یک tag بدهید
> tagها اجازه می‌دهند یک endpoint `/health` چند مصرف‌کننده را سرو کند: `ready` برای Kubernetes، `db` برای dashboardها، `external` برای runbook on-call.

> [!warning] Health Checkها را ارزان نگه دارید
> endpoint سلامت هر چند ثانیه توسط هر orchestrator و load balancer poll می‌شود. یک check با ۵۰۰ ms به یک مسئلهٔ بار خودساخته تبدیل می‌شود. نتایج گران را cache کنید.

> [!info] قطعهٔ پیاده‌سازی مرجع
> `https://ray.so/t0MSEtj`

---

**قبلی:** [[96 - Health Checks]] · **بعدی:** [[98 - Install EF Core]]

#rest-api/health-checks
