---
title: Multi-Tenancy in DI
chapter: 11
section: Design Choices
tags:
  - dependency-injection
  - multi-tenancy
  - orchard-core
  - scoped
  - tenant
created: 2026-11-15
---

> [!abstract] Chapter 11 — Design Choices
> In a **multi-tenant** application one instance of the application serves many customers (*tenants*). DI is where tenants are separated: the tenant-specific services are **scoped**, and the tenant is resolved **once per request**.

# 11 — Multi-Tenancy in DI

## The source's pointer

> [!quote] From the source
> **Recommended patterns for multi-tenancy in DI**
> *Orchard Core is an application framework for building modular, multitenant applications on ASP.NET Core. For more information, see the **Orchard Core Documentation**.*

> [!info] Why Orchard Core is the reference
> Orchard Core runs **one host, many tenants**, each tenant with its **own request pipeline, its own settings and its own service collection**, all inside the same process. Its DI model is the canonical example of "per-tenant services" in ASP.NET Core, so it is the recommended reading when you need this pattern.

## Where the tenant lives in the graph

```text
   HTTP request  ──►  TenantResolutionMiddleware  ──►  ITenantContext (scoped, per request)
                                                          │
                                    ┌─────────────────────┼─────────────────────┐
                                    ▼                     ▼                     ▼
                            ITenantConnection      ITenantSettings        tenant-aware
                            (scoped, per tenant)   (scoped, cached)       repositories
```

> [!important] The lifetime rule
> **The tenant is request-scoped.** Anything that depends on the tenant must be **scoped** (or transient), never singleton — otherwise the first tenant that resolves it *captures* the instance for everybody. This is exactly the captive dependency from [[08 - Service Lifecycle]], with a security consequence.

| Service | Correct lifetime | Reason |
| ------- | ---------------- | ------ |
| `ITenantContext` (current tenant) | **Scoped** | one tenant per request |
| `ITenantConnectionFactory` (connection string per tenant) | **Singleton** or scoped | stateless resolution; the *connection* is scoped |
| `DbContext` with tenant filter | **Scoped** | EF Core requirement — see *[[04 - DbContext Lifetime]]* |
| Per-tenant cache | **Singleton** (dictionary keyed by tenant) | one cache, partitioned by key |
| Per-tenant settings (`IOptions<T>`) | **Singleton** | options are immutable — read them through a scoped accessor |

## A minimal implementation

> [!example] Tenant context + resolution
> ```csharp
> public interface ITenantContext
> {
>     string TenantId { get; }
> }
>
> public sealed class TenantContext : ITenantContext
> {
>     public string TenantId { get; internal set; } = "default";
> }
>
> public sealed class TenantResolutionMiddleware
> {
>     private readonly RequestDelegate _next;
>     public TenantResolutionMiddleware(RequestDelegate next) => _next = next;
>
>     public async Task InvokeAsync(HttpContext context, ITenantContext tenant)
>     {
>         tenant.TenantId = context.Request.Host.Host;  // e.g. acme.example.com
>         await _next(context);
>     }
> }
> ```
> ```csharp
> builder.Services.AddScoped<ITenantContext, TenantContext>();
> builder.Services.AddSingleton<ITenantCache>();
> // …
> app.UseMiddleware<TenantResolutionMiddleware>();
> ```

> [!tip] Tenant-aware resolution
> When the **implementation itself** depends on the tenant, resolve it inside the request scope instead of capturing it:
> ```csharp
> var repository = scope.ServiceProvider
>     .GetRequiredKeyedService<IOrderRepository>(tenant.TenantId);
> ```
> Keyed services ([[09 - Keyed Services]]) and `IServiceScopeFactory` are the two building blocks of this pattern.

> [!danger] Don't put the tenant in a singleton
> A singleton that stores `CurrentTenantId` is shared by **all** tenants at once — under load, tenant A can read tenant B's data. The tenant is **request state**, so it belongs to a scoped service (or to `HttpContext.Items`).

> [!info] Next
> Services the framework registers for you: [[12 - Framework Registered Services]].

---

**Prev:** [[10 - Singleton Class over Static Class]] · **Index:** [[00 - Index]] · **Next:** [[12 - Framework Registered Services]]

#dependency-injection/multi-tenancy
