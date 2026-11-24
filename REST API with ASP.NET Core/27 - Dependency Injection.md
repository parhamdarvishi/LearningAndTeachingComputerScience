---
title: Dependency Injection
chapter: 27
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - dependency-injection
created: 2026-11-14
---

> [!abstract] Chapter 27 — ASP.NET Core
> A technique for achieving **Inversion of Control (IoC)** between classes and their dependencies.

# 27 — Dependency Injection

## Definition

> Dependency injection is a **technique for achieving Inversion of Control (IoC)** between classes and their dependencies.

Instead of a class creating its own dependencies, the dependencies are **provided from outside** — normally through the constructor.

```csharp
// ❌ Tight coupling — the class decides its own dependency
public class OrderService
{
    private readonly SqlOrderRepository _repo = new SqlOrderRepository("Server=...");
}

// ✅ Injected — the class only declares what it needs
public class OrderService
{
    private readonly IOrderRepository _repo;
    public OrderService(IOrderRepository repo) => _repo = repo;
}
```

## DI in ASP.NET Core

> ASP.NET Core is designed **from scratch to support DI**.

- If you want more features such as **auto-registration, scanning, interceptors or decorators**, you may replace the built-in IoC container with a **third-party container** (Autofac, Scrutor for scanning, etc.).
- The built-in container is represented by an `IServiceProvider` implementation that supports **constructor injection by default**.
- The types (classes) managed by the built-in IoC container are called **services**.

## Service types in ASP.NET Core

> There are basically two types of services in ASP.NET Core:

| Type | Definition | Examples |
| ---- | ---------- | -------- |
| **Framework services** | Services that are part of the ASP.NET Core framework | `IApplicationBuilder`, `IHostingEnvironment`, `ILoggerFactory` |
| **Application services** | The services (custom types or classes) that **you** create for your application | `IOrderRepository`, `IEmailSender`, `ProductService` |

## Where to go next

- Interfaces and classes you must know → [[36 - Important Interfaces and Classes]]
- Lifetimes → [[37 - Service Lifecycle]]
- Lifetime pitfalls → [[38 - Injecting Services with Different Lifetimes]]

> [!tip] The three registration questions
> 1. **What** do I register? (`IService → Implementation`)
> 2. **How long** should it live? (`Transient` / `Scoped` / `Singleton`)
> 3. **Who** resolves it? (constructor of a controller, middleware, filter, hosted service)

---

**Prev:** [[35 - Middleware]] · **Next:** [[36 - Important Interfaces and Classes]]

#rest-api/dependency-injection
