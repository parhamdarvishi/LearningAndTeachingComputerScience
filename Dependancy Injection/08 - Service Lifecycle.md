---
title: Service Lifecycle
chapter: 8
section: DI in ASP.NET Core
tags:
  - dependency-injection
  - lifetime
  - transient
  - scoped
  - singleton
  - captive-dependency
created: 2026-11-15
---

> [!abstract] Chapter 8 — DI in ASP.NET Core
> Three lifetimes: **`AddTransient`** — a new instance every time it is requested; **`AddScoped`** — one instance per **HTTP request**; **`AddSingleton`** — one instance for the whole **application lifetime**.

# 8 — Service Lifecycle

## The three lifetimes

> [!quote] From the source
> - **`AddTransient`** — transient lifetime services are **created each time they are requested**. This lifetime works best for **lightweight, stateless** services.
> - **`AddScoped`** — scoped lifetime services are created **once per request**.
> - **`AddSingleton`** — singleton lifetime services are created **the first time they are requested** (or when `ConfigureServices` is run, if you specify an instance there), and then **every subsequent request uses the same instance**.

> [!example] Registration
> ```csharp
> builder.Services.AddTransient<IEmailSender, EmailSender>();
> builder.Services.AddScoped<ICustomerRepository, CustomerRepository>();
> builder.Services.AddSingleton<IClock, SystemClock>();
> ```

## The matrix

> [!quote] The source's table
> | Service type | In the scope of a given HTTP request | Across different HTTP requests |
> | ------------ | ------------------------------------ | ------------------------------ |
> | **Transient** | New instance | New instance |
> | **Scoped** | Same instance | New instance |
> | **Singleton** | Same instance | Same instance |

```text
   Application lifetime
   ├── Singleton instance ................................ (one, forever)
   │
   ├── HTTP Request 1                          ├── HTTP Request 2
   │   ├── Scoped instance                     │   ├── Scoped instance  (different)
   │   │    ├── Controller  (injection)        │   │    ├── Controller
   │   │    └── Service     (injection)        │   │    └── Service
   │   └── Transient × N (a new one per resolve)│   └── Transient × N
   │
   └── Scoped instances are disposed at the end of each request
```

| Lifetime | Created | Disposed | Good for | Bad for |
| -------- | ------- | -------- | -------- | ------- |
| **Transient** | every resolve | at the end of the owning scope | lightweight, stateless helpers | heavy objects, stateful caches |
| **Scoped** | once per request / scope | end of the scope | `DbContext`, per-request state, unit of work | cross-request caches |
| **Singleton** | first resolve (or at registration with an instance) | end of the application | configuration, caches, stateless services | anything holding scoped state or `IHttpContextAccessor.Value` |

> [!tip] Choosing a lifetime
> Start **scoped** for anything touching per-request data, **singleton** only for genuinely stateless or thread-safe services, and **transient** only for cheap objects. `DbContext` must be **scoped** — see *[[04 - DbContext Lifetime]]*.

## Never mix lifetimes in the wrong direction

> [!danger] The source's two hard rules
> - **Never inject Scoped & Transient services into a Singleton service.** *(This effectively converts the transient or scoped service into the singleton.)*
> - **Never inject Transient services into a Scoped service.** *(This converts the transient service into the scoped.)*

> [!warning] Captive dependency
> A **singleton** that receives a **scoped** service captures that instance **forever** — it is never released, and in a web app it means one user's `DbContext` (and its tracked data) is shared with every other user. The container's **scope validation** throws *"Cannot consume scoped service … from singleton …"* at startup in the **Development** environment; in Production the check is off, so the bug ships silently.
> ```csharp
> builder.Host.UseDefaultServiceProvider(options =>
> {
>     options.ValidateScopes = true;      // on by default only in Development
>     options.ValidateOnBuild = true;     // walks the whole graph at startup
> });
> ```

| Consumer → dependency | Singleton | Scoped | Transient |
| --------------------- | :-------: | :----: | :-------: |
| **Singleton** | ✅ | ❌ **captive** | ❌ **captive** |
| **Scoped** | ✅ | ✅ | ❌ *becomes scoped* |
| **Transient** | ✅ | ✅ | ✅ |

> [!info] A common legitimate exception
> A **singleton** may depend on `IServiceScopeFactory` (also a singleton) and create a scope *per operation* — that is how background services use a scoped `DbContext` safely.

## The source's table lives in the descriptor

> [!example] The lifetime is just a property
> ```csharp
> new ServiceDescriptor(typeof(ICustomerRepository), typeof(CustomerRepository), ServiceLifetime.Scoped);
> //                                                                     ^^^^^^^^^^^^^^^^^^^
> //                        which is exactly what AddScoped does
> ```

> [!info] Next
> A fourth dimension added in .NET 8 — the **key**: [[09 - Keyed Services]].

---

**Prev:** [[07 - Important Interfaces and Classes]] · **Index:** [[00 - Index]] · **Next:** [[09 - Keyed Services]]

#dependency-injection/lifetime
