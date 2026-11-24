---
title: Framework Services and Application Services
chapter: 6
section: DI in ASP.NET Core
tags:
  - dependency-injection
  - framework-services
  - application-services
  - service-types
created: 2026-11-15
---

> [!abstract] Chapter 6 — DI in ASP.NET Core
> There are basically **two types of services** in ASP.NET Core: **framework services** (part of the framework) and **application services** (the custom types *you* create).

# 6 — Framework Services and Application Services

## The two families

> [!quote] From the source
> There are basically two types of services in ASP.NET Core:
> **1. Framework Services:** services which are a part of the ASP.NET Core framework, such as `IApplicationBuilder`, `IHostingEnvironment`, `ILoggerFactory`, etc.
> **2. Application Services:** the services (custom types or classes) which **you as a programmer create** for your application.

| | Framework services | Application services |
| --- | --- | --- |
| Who wrote them | Microsoft (the framework) | you |
| Who registers them | `WebApplication.CreateBuilder()` / `AddControllers()` / `AddDbContext()` | your own `builder.Services.Add…` lines |
| Typical examples | `IApplicationBuilder`, `IHostingEnvironment`, `ILoggerFactory`, `IConfiguration`, `IOptions<T>`, `IHttpClientFactory` | `ICustomerRepository`, `OrderService`, `IEmailSender`, `IPaymentGateway` |
| Lifetime decided by | the framework | you |
| Where they are documented | official ASP.NET Core docs | your own composition root |
| Can you replace them | usually — by registering your own instance *after* the framework | always |

> [!info] They are the same thing to the container
> The container does **not** distinguish them: both end up as `ServiceDescriptor`s in the same `IServiceCollection`. The distinction is **organisational** — it tells you who owns the lifetime and who to ask when a resolution fails.

```text
   IServiceCollection
   ├── framework slice   : IConfiguration, ILoggerFactory, IHttpContextAccessor, …
   └── application slice : ICustomerRepository, OrderService, IEmailSender, …
              │
              ▼  builder.Build()
        IServiceProvider  ──►  one graph, same conventions
```

## Where they meet

> [!example] A controller consuming both
> ```csharp
> public class CustomersController : ControllerBase
> {
>     private readonly ICustomerRepository _repository;      // application service
>     private readonly ILogger<CustomersController> _logger; // framework service
>
>     public CustomersController(
>         ICustomerRepository repository,
>         ILogger<CustomersController> logger)
>     {
>         _repository = repository;
>         _logger = logger;
>     }
> }
> ```

## Overriding a framework service

> [!tip] Last-wins registration
> Because registration is a plain list, registering **after** the framework override it:
> ```csharp
> builder.Services.AddSingleton<IClock>(new FixedClock(new DateTime(2026, 1, 1)));
> ```
> Register in the order *framework defaults → your overrides → your services*, so the intent stays readable.

> [!warning] `IApplicationBuilder` is not resolved from the container
> In modern minimal hosting, `IApplicationBuilder` belongs to the **application pipeline** (`app.Use…`) and is created by the host — it is listed in the source as a framework service, but you get it as the `app` object, not by constructor injection into your classes.

> [!info] Related
> The container-side objects themselves: [[07 - Important Interfaces and Classes]]. How long each kind lives: [[08 - Service Lifecycle]].

---

**Prev:** [[05 - DI in ASP.NET Core]] · **Index:** [[00 - Index]] · **Next:** [[07 - Important Interfaces and Classes]]

#dependency-injection/aspnet-core
