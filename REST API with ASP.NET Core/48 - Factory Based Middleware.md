---
title: Factory Based Middleware
chapter: 48
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - middleware
  - dependency-injection
created: 2026-11-14
---

> [!abstract] Chapter 48 — ASP.NET Core
> `IMiddleware` — the middleware flavour that is **resolved from DI per request**.

# 48 — Factory Based Middleware

## Step 1 — Implement `IMiddleware`

```csharp
namespace MyApi.Middleware;

public class TenantMiddleware : IMiddleware
{
    private readonly ITenantResolver _resolver;
    private readonly ILogger<TenantMiddleware> _logger;

    public TenantMiddleware(ITenantResolver resolver, ILogger<TenantMiddleware> logger)
    {
        _resolver = resolver;
        _logger = logger;
    }

    public async Task InvokeAsync(HttpContext context, RequestDelegate next)
    {
        context.Items["Tenant"] = _resolver.Resolve(context.Request.Host);
        _logger.LogInformation("Tenant resolved: {Tenant}", context.Items["Tenant"]);

        await next(context);
    }
}
```

## Step 2 — Register it as a service

> The `FactoryMiddleware` class will be **resolved at runtime from dependency injection**. Because of this, we need to **register it as a service**.

```csharp
builder.Services.AddScoped<TenantMiddleware>();
```

## Step 3 — Add it to the pipeline

```csharp
app.UseMiddleware<TenantMiddleware>();
```

## Convention vs factory-based

| Aspect | Convention (`class` + `RequestDelegate`) | Factory-based (`IMiddleware`) |
| ------ | --------------------------------------- | ----------------------------- |
| Constructor dependencies | **Singleton only** | **Any lifetime** (fully DI-resolved) |
| Instances | One, created at startup | One per request (as registered) |
| Extra setup | None | Must be registered in `IServiceCollection` |
| Scoped services | Only via `InvokeAsync` parameters | Directly through the constructor |
| Performance | Slightly faster | Slight per-request allocation |

> [!warning] Do not forget the registration
> Without `AddScoped<TenantMiddleware>()` (or `AddTransient`), `UseMiddleware<TenantMiddleware>()` throws at startup because the type cannot be constructed.

> [!tip] Choosing between the two
> - Default to **convention-based** — no registration needed.
> - Switch to **`IMiddleware`** when the middleware needs multiple scoped dependencies or when you want it auto-discovered via `IServiceCollection` scanning.

---

**Prev:** [[47 - Middleware by Convention]] · **Next:** [[44 - Error Handling]] · **Related:** [[37 - Service Lifecycle]]

#rest-api/middleware
