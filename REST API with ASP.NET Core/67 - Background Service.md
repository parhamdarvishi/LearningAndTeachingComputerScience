---
title: Background Service
chapter: 67
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - background-services
created: 2026-11-14
---

> [!abstract] Chapter 67 — ASP.NET Core
> Long-running work that lives alongside the request pipeline.

# 67 — Background Service

## Two ways

> There are **2 ways**:
> - **`IHostedService`**
> - **`BackgroundService`**

## Why — long-running operations such as

> **Why → long-running operations, such as:**

- Scheduled tasks
- Background processing
- Periodic maintenance tasks

## Level of abstraction

> **Level of Abstraction:**
> - **`IHostedService`**: requires **manual implementation** of starting and stopping logic.
> - **`BackgroundService`**: simplifies the implementation by providing a **base class with a single method to override**.

| Aspect | `IHostedService` | `BackgroundService` |
| ------ | ---------------- | ------------------- |
| Methods to implement | `StartAsync` **and** `StopAsync` | `ExecuteAsync` only |
| Boilerplate | More | Less |
| Control over startup | Fine-grained | Handled by the base class |
| Typical use | Complex lifecycle needs | Simple long-running loops |

## Registered how?

```csharp
builder.Services.AddHostedService<OutboxPublisher>();
```

> [!warning] Background services are **singletons**
> A hosted service is resolved from the root provider, so it **cannot** inject scoped services like `DbContext` directly. Inject `IServiceScopeFactory` and create a scope per unit of work — see [[38 - Injecting Services with Different Lifetimes]].

---

**Prev:** [[66 - Serilog]] · **Next:** [[68 - IHostedService vs BackgroundService]]

#rest-api/background-services
