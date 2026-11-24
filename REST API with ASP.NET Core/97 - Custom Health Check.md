---
title: Custom Health Check
chapter: 97
section: Observability
tags:
  - rest-api
  - aspnet-core
  - health-checks
created: 2026-11-14
---

> [!abstract] Chapter 97 — Observability
> Writing your own **`IHealthCheck`**, and customizing the response code.

# 97 — Custom Health Check

## Implement `IHealthCheck`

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

## Register it

```csharp
builder.Services.AddScoped<IStorageQuotaService, StorageQuotaService>();

builder.Services.AddHealthChecks()
    .AddCheck<StorageQuotaHealthCheck>(
        name: "storage-quota",
        failureStatus: HealthStatus.Degraded,
        tags: new[] { "ready", "storage" });
```

## Customizing the response code

> **Customize Response code in HealthCheck**

```csharp
app.MapHealthChecks("/health", new HealthCheckOptions
{
    ResponseWriter = async (context, report) =>
    {
        context.Response.ContentType = "application/json";

        // custom mapping: Degraded → 200 instead of the default 503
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

## Choosing `failureStatus`

| `failureStatus` | Use when |
| --------------- | -------- |
| `Unhealthy` | A dependency that makes serving traffic impossible |
| `Degraded` | A non-critical dependency — traffic can continue |
| `Healthy` | Informational only (report, never fail) |

> [!tip] Give every check a tag
> Tags let one `/health` endpoint serve several consumers: `ready` for Kubernetes, `db` for dashboards, `external` for the on-call runbook.

> [!warning] Keep health checks cheap
> A health endpoint is polled every few seconds by every orchestrator and load balancer. A 500 ms check becomes a self-inflicted load problem. Cache expensive results.

> [!info] Reference implementation snippet
> `https://ray.so/t0MSEtj`

---

**Prev:** [[96 - Health Checks]] · **Next:** [[98 - Install EF Core]]

#rest-api/health-checks
