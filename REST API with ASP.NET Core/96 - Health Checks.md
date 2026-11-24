---
title: Health Checks
chapter: 96
section: Observability
tags:
  - rest-api
  - aspnet-core
  - health-checks
created: 2026-11-14
---

> [!abstract] Chapter 96 — Observability
> A standard `/health` endpoint so orchestrators and load balancers know whether the app is alive.

# 96 — Health Checks

## Why probes exist

> **Health probes** can be used by **container orchestrators and load balancers** to check an app's status. For example, a container orchestrator may respond to a failing health check by **halting a rolling deployment** or **restarting a container**. A load balancer might react to an unhealthy app by **routing traffic away from the failing instance to a healthy instance**.

- **Use of memory, disk and other physical server resources** can be monitored for healthy status.
- Health checks can test an app's **dependencies**, such as **databases and external service endpoints**, to confirm availability and normal functioning.

## What health checks verify

> Health checks provide a way to **monitor and verify the health of various components** of an application, including:

- Databases
- APIs
- Caches
- External services

## Install

> Install package: `dotnet add package AspNetCore.HealthChecks.UI`

```powershell
dotnet add package AspNetCore.HealthChecks.UI.Client
dotnet add package AspNetCore.HealthChecks.SqlServer
```

## Registration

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

## Health status values

> **Health Check Values:**

| Value | Meaning | Typical HTTP |
| ----- | ------- | ------------ |
| **`HealthStatus.Healthy`** | Everything works | `200` |
| **`HealthStatus.Degraded`** | Working, but with reduced capability | `200` |
| **`HealthStatus.Unhealthy`** | A critical component failed | `503` |

> [!info] Liveness vs readiness
> - **Liveness** — *"is the process alive?"* Failing it makes the orchestrator **restart** the container. Keep it cheap and dependency-free.
> - **Readiness** — *"can this instance serve traffic?"* Failing it removes the instance from the **load balancer** without restarting it. This is where database checks belong.

> [!danger] Never put a database check in liveness
> A momentary database blip would restart every pod at once, turning a small outage into a full one. See [[97 - Custom Health Check]] for a custom implementation.

---

**Prev:** [[95 - API Versioning]] · **Next:** [[97 - Custom Health Check]]

#rest-api/health-checks
