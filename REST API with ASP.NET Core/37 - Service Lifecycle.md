---
title: Service Lifecycle
chapter: 37
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - dependency-injection
created: 2026-11-14
---

> [!abstract] Chapter 37 — ASP.NET Core
> The three lifetimes — **Transient**, **Scoped**, **Singleton** — and how to choose.

# 37 — Service Lifecycle

## Transient

> **Transient** lifetime services are **created each time they are requested**. This lifetime works best for **lightweight, stateless** services.

```csharp
builder.Services.AddTransient<IEmailSender, SmtpEmailSender>();
```

## Scoped

> **Scoped** lifetime services are **created once per request**.

```csharp
builder.Services.AddScoped<IOrderRepository, SqlOrderRepository>();
```

## Singleton

> **Singleton** lifetime services are created the **first time they are requested** (or when `ConfigureServices` runs if you specify an instance there), and then every subsequent request uses the **same instance**.

```csharp
builder.Services.AddSingleton<IClock, SystemClock>();
```

## Visual comparison

```text
Request 1                Request 2                Request 3
─────────                ─────────                ─────────
T T T  (3 instances)     T T T                     T T T
S      (1 per request)   S                         S
G ────────────────────── same instance ───────────────────── G
```

## Decision table

| Use it when | Lifetime |
| ----------- | -------- |
| Cheap, stateless helper (validators, mappers, formatters) | **Transient** |
| Needs per-request state — DbContext, unit of work, current user | **Scoped** |
| Stateless but expensive to build — configuration cache, `HttpClient` factory, options, memory cache | **Singleton** |
| Thread-unsafe or stateful | **Never Singleton** |

> [!warning] `DbContext` is Scoped
> An EF Core `DbContext` is registered as **Scoped** by default. Never capture it in a singleton; create a scope explicitly with `IServiceScopeFactory` inside background services.

---

**Prev:** [[36 - Important Interfaces and Classes]] · **Next:** [[38 - Injecting Services with Different Lifetimes]]

#rest-api/dependency-injection
