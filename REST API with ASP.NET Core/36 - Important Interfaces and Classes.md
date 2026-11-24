---
title: Important Interfaces and Classes
chapter: 36
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - dependency-injection
created: 2026-11-14
---

> [!abstract] Chapter 36 — ASP.NET Core
> The small set of types that make up the built-in IoC container.

# 36 — Important Interfaces and Classes

## Interfaces

### `IServiceProvider`

> `IServiceProvider` defines a **mechanism for resolving a service at runtime**.

```csharp
var service = app.Services.GetRequiredService<IOrderRepository>();
```

### `IServiceCollection`

> The `IServiceCollection` interface defines a **contract for registering and configuring a collection of service descriptors**. From the `IServiceCollection` we build an `IServiceProvider`.

```csharp
builder.Services.AddScoped<IOrderRepository, SqlOrderRepository>();
```

## Classes

| Class | Role |
| ----- | ---- |
| **`ServiceProvider`** | The built container; implements `IServiceProvider`, resolves and caches instances |
| **`ServiceCollection`** | The mutable list of registrations used during startup |
| **`ServiceDescriptor`** | One registration record: service type, implementation, lifetime |
| **`ServiceCollectionServiceExtensions`** | The `AddTransient` / `AddScoped` / `AddSingleton` extension methods |
| **`ServiceCollectionContainerBuilderExtensions`** | `BuildServiceProvider()` — turns the collection into a provider |

## The flow

```text
new ServiceCollection()            // ServiceCollection
   │  .AddScoped<A, AImpl>()       // ServiceDescriptor entries
   │  .AddSingleton<B>()           //   via ServiceCollectionServiceExtensions
   ▼
BuildServiceProvider()             // ServiceCollectionContainerBuilderExtensions
   ▼
IServiceProvider / ServiceProvider  // runtime resolution
```

> [!tip] Registration is immutable after build
> In the minimal hosting model `builder.Services` is a `ServiceCollection`; `app.Services` is the **built** `ServiceProvider`. You cannot add registrations after `builder.Build()`.

> [!info] `IHttpContextAccessor`
> To reach the current `HttpContext` from a singleton service, register `AddHttpContextAccessor()` — but prefer passing data explicitly. See [[38 - Injecting Services with Different Lifetimes]].

---

**Prev:** [[27 - Dependency Injection]] · **Next:** [[37 - Service Lifecycle]]

#rest-api/dependency-injection
