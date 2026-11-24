---
title: Framework Registered Services
chapter: 12
section: Design Choices
tags:
  - dependency-injection
  - addcontrollers
  - adddbcontext
  - framework-service
  - registration
created: 2026-11-15
---

> [!abstract] Chapter 12 — Design Choices
> A single `Add…()` call on `IServiceCollection` usually registers **many** services. Knowing what the framework registers — and with which lifetime — is what separates "it works" from "it works predictably".

# 12 — Framework Registered Services

## What one `Add…` call really does

> [!quote] From the source
> **Framework registered service** — *services which are a part of the ASP.NET Core framework.*

> [!example] One line, many descriptors
> ```csharp
> builder.Services.AddControllers();      // MVC core, API explorer, formatters, filters, …
> builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlServer(cs));   // DbContext as Scoped
> builder.Services.AddAuthentication();  // schemes, handlers, IAuthenticationService, …
> builder.Services.AddHttpClient();       // IHttpClientFactory + named client registry
> builder.Services.AddHealthChecks();     // HealthCheckService, registrations
> ```

| Call | Registers (among others) | Relevant lifetime |
| ---- | ------------------------ | ----------------- |
| `AddControllers()` | controller activator, model binders, filters, `IApiExplorer` | mostly **scoped** / **singleton** |
| `AddDbContext<T>()` | `T` **and** `DbContextOptions<T>` | **Scoped** by default |
| `AddHttpClient()` | `IHttpClientFactory`, `HttpMessageHandler` pooling (singleton) | factory **singleton**, handlers pooled |
| `AddAuthentication()` / `AddAuthorization()` | `IAuthenticationService`, policies, handlers | **scoped** / **singleton** |
| `AddLogging()` | `ILoggerFactory`, `ILogger<T>` | **singleton** |
| `AddOptions()` / `Configure<T>()` | `IOptions<T>`, `IOptionsSnapshot<T>`, `IOptionsMonitor<T>` | snapshot **scoped**, monitor **singleton** |
| `AddHealthChecks()` | `HealthCheckService`, registered checks | **singleton** |

> [!warning] `IOptions<T>` vs `IOptionsSnapshot<T>` vs `IOptionsMonitor<T>`
> These are three **different lifetimes** for the same configuration: `IOptions` is a **singleton** (value computed once), `IOptionsSnapshot` is **scoped** (recomputed per request), `IOptionsMonitor` is a **singleton** with change **callbacks**. Injecting `IOptions` into a singleton that should see reloads is a classic bug.

## Why it matters for your own services

> [!tip] Inspect the registrations
> ```csharp
> // in Development only — prints every ServiceDescriptor
> foreach (var descriptor in builder.Services)
>     Console.WriteLine($"{descriptor.ServiceType.Name} → {descriptor.Lifetime} ({descriptor.ImplementationType?.Name})");
> ```
> This is the fastest way to answer *"is `IDataProtectionProvider` registered?"* or *"which lifetime did `AddXyz` choose?"* — see [[07 - Important Interfaces and Classes]] for the descriptor's shape.

> [!important] Framework defaults follow the same rules you do
> - Anything per-request is **scoped** — `DbContext`, authentication service, options snapshot.
> - Anything expensive and stateless is **singleton** — `ILoggerFactory`, `IHttpClientFactory`, caches.
> - So the **captive-dependency** rules of [[08 - Service Lifecycle]] apply to framework services too: a singleton of yours that injects `IOptionsSnapshot<T>` or `AppDbContext` will throw at scope validation.

> [!example] Overriding a framework default deliberately
> ```csharp
> // the framework registered IClock as singleton; you want a fixed one in tests
> builder.Services.Replace(ServiceDescriptor.Singleton<IClock>(new FixedClock(date)));
> ```
> `Replace` (from `Microsoft.Extensions.DependencyInjection.Extensions`) is the explicit alternative to "register later and hope the last one wins".

> [!info] Next
> Resolution at the earliest possible moment — before any request: [[13 - Resolve a Service at Startup]].

---

**Prev:** [[11 - Multi-Tenancy in DI]] · **Index:** [[00 - Index]] · **Next:** [[13 - Resolve a Service at Startup]]

#dependency-injection/design-choices
