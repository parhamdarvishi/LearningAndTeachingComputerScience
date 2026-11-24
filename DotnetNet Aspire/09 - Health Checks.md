---
title: Health Checks
chapter: 9
section: Smart Defaults
tags:
  - dotnet-aspire
  - smart-defaults
  - health-checks
  - endpoints
created: 2026-11-15
---

> [!abstract] Chapter 09 — Smart Defaults
> The generated **`/health`** and **`/alive`** endpoints, the `"self"` liveness check, and when each endpoint is mapped.

# 09 — Health Checks

## 🟨 AddDefaultHealthChecks

> [!quote] From the deck — `AddDefaultHealthChecks`
> ```csharp
> public static IHostApplicationBuilder AddDefaultHealthChecks(
>     this IHostApplicationBuilder builder)
> {
>     builder.Services.AddHealthChecks()
>         // Add a default liveness check to ensure app is responsive
>         .AddCheck("self", () => HealthCheckResult.Healthy(), ["live"]);
>
>     return builder;
> }
> ```

> [!info] Why an always-healthy check exists
> `"self"` does not test anything — it proves that **the process can answer**. The `"live"` **tag** is the important part: liveness endpoints only run tagged checks, so a slow database never gets your pod restarted.

## 🟨 MapDefaultEndpoints

> [!quote] From the deck — `MapDefaultEndpoints`
> ```csharp
> public static WebApplication MapDefaultEndpoints(this WebApplication app)
> {
>     if (app.Environment.IsDevelopment())
>     {
>         app.MapHealthChecks("/health");
>
>         app.MapHealthChecks("/alive", new HealthCheckOptions
>         {
>             Predicate = r => r.Tags.Contains("live")
>         });
>     }
>
>     return app;
> }
> ```

| Endpoint | Runs | Meaning |
| -------- | ---- | ------- |
| `/health` | **all** registered checks | **readiness** — can this instance serve traffic? |
| `/alive` | only checks tagged **`live`** | **liveness** — is the process still alive? |

```text
/health   ──► every check (dependencies incl.)   ──► 200 Healthy / 503 Unhealthy
/alive    ──► only ["live"] checks ("self")      ──► 200 Healthy / 503 Unhealthy
```

> [!warning] Development-only by default
> `MapDefaultEndpoints` maps these routes **only when `IsDevelopment()`**. In production the AppHost does not need them, and you should expose them deliberately (and protect them) from your platform instead.

> [!tip] Adding a real readiness check
> ```csharp
> builder.Services.AddHealthChecks()
>        .AddNpgSql(connectionString, tags: ["ready"]);
> ```
> Now `/health` also fails when Postgres is unreachable, while `/alive` keeps reporting only on the process itself.

> [!success] Recap of the Smart Defaults miniseries
> `AddServiceDefaults()` = **observability** (ch. 07) + **resiliency** (ch. 08) + **health checks** (ch. 09). That is the whole "Smart Defaults" story before the dashboard chapter.

---

**Prev:** [[08 - Resiliency]] · **Next:** [[10 - Developer Dashboard]]

#dotnet-aspire/health-checks
