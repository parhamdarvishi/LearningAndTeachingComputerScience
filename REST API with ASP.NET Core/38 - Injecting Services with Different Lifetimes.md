---
title: Injecting Services with Different Lifetimes
chapter: 38
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - dependency-injection
created: 2026-11-14
---

> [!abstract] Chapter 38 — ASP.NET Core
> Two rules that prevent **captive dependencies**.

# 38 — Injecting Services with Different Lifetimes

## The two rules

> [!danger] Rule 1
> **Never inject Scoped & Transient services into a Singleton service.**
> *(This effectively converts the transient or scoped service into the singleton.)*

> [!danger] Rule 2
> **Never inject Transient services into a Scoped service.**
> *(This converts the transient service into the scoped one.)*

## Why it is called "captive dependency"

```text
Singleton (lives forever)
   └── captures Scoped service
         └── holds the FIRST request's DbContext ... forever
               └── stale data, memory leaks, cross-request data leaks
```

The longer-lived object "captures" the shorter-lived one and keeps it alive far beyond its intended scope.

## Allowed combinations matrix

| Consumer ↓ / Dependency → | Transient | Scoped | Singleton |
| ------------------------- | :-------: | :----: | :-------: |
| **Transient** | ✅ | ✅ | ✅ |
| **Scoped** | ⚠️ (rule 2) | ✅ | ✅ |
| **Singleton** | ❌ (rule 1) | ❌ (rule 1) | ✅ |

## What to do instead

| Need | Solution |
| ---- | -------- |
| Resolve a scoped service inside a singleton | Inject `IServiceScopeFactory` and `CreateScope()` per operation |
| Current user / context data | Pass it as a parameter, or use `IHttpContextAccessor` |
| A long-lived consumer of a short-lived service | Redesign — make the dependency stateless or shorten the consumer's lifetime |

```csharp
public class ReportWorker : BackgroundService
{
    private readonly IServiceScopeFactory _scopeFactory;
    public ReportWorker(IServiceScopeFactory scopeFactory) => _scopeFactory = scopeFactory;

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var scope = _scopeFactory.CreateScope();
        var repository = scope.ServiceProvider.GetRequiredService<IReportRepository>();
        await repository.BuildAsync(stoppingToken);
    }
}
```

> [!tip] Let the container tell you
> In development, enable **scope validation** (`ValidateScopes = true`, on by default in Development) so captured dependencies throw instead of silently misbehaving.

---

**Prev:** [[37 - Service Lifecycle]] · **Next:** [[61 - Options Pattern]]

#rest-api/dependency-injection
