---
title: DI in ASP.NET Core
chapter: 5
section: DI in ASP.NET Core
tags:
  - dependency-injection
  - aspnet-core
  - iserviceprovider
  - built-in-container
  - third-party-container
created: 2026-11-15
---

> [!abstract] Chapter 5 — DI in ASP.NET Core
> ASP.NET Core is **designed from scratch to support DI**. The built-in container is the `IServiceProvider` implementation and supports **constructor injection by default**. If you need *auto-registration, scanning, interceptors or decorators*, you may **replace it with a third-party container**.

# 5 — DI in ASP.NET Core

## The four facts

> [!quote] From the source
> - ASP.NET Core is **designed from scratch to support DI**.
> - If you want more features such as **auto-registration, scanning, interceptors, or decorators** then you may **replace the built-in IoC container with a third-party container**.
> - The built-in container is represented by the **`IServiceProvider`** implementation that supports **constructor injection by default**.
> - The **types (classes) managed by the built-in IoC container are called *services***.

> [!info] "Designed from scratch" — what it means in practice
> DI is not bolted on; it is the spine of the runtime. Logging, configuration, options, `DbContext`, authentication, authorization, routing, `IHttpClientFactory`, health checks and hosting are **all** services registered in the same `IServiceCollection`. Your own classes sit next to the framework's classes in exactly the same container.

## The startup shape

> [!example] Program.cs — the composition root
> ```csharp
> var builder = WebApplication.CreateBuilder(args);
>
> // 1. register: framework services are already added by the builder
> builder.Services.AddControllers();
> builder.Services.AddScoped<ICustomerRepository, CustomerRepository>();   // your own
>
> var app = builder.Build();     // 2. build: IServiceCollection → IServiceProvider
>
> app.MapControllers();          // 3. use: the container creates the controllers
> app.Run();
> ```

| Phase | Object | Extension / method | What happens |
| ----- | ------ | ------------------ | ------------ |
| **Register** | `IServiceCollection` | `AddSingleton` / `AddScoped` / `AddTransient` | the mapping `ServiceType → ImplementationType` is recorded in a `ServiceDescriptor` |
| **Build** | `IServiceProvider` | `builder.Build()` | the descriptors are frozen into a provider |
| **Resolve** | `IServiceProvider` | constructor injection, `GetRequiredService<T>()` | instances are created and cached according to the lifetime |

## Built-in container vs third-party container

| Need | Built-in container | Third-party (Autofac, Lamar, Scrutor, DryIoc, …) |
| ---- | ------------------ | ------------------------------------------------ |
| Constructor injection | ✅ default | ✅ |
| Lifetimes (`Singleton` / `Scoped` / `Transient`) | ✅ | ✅ |
| Keyed services | ✅ (.NET 8+) | ✅ |
| **Auto-registration by convention** | ❌ | ✅ *(`AddClasses...AsImplementedInterfaces()`)* |
| **Assembly scanning** | ❌ | ✅ |
| **Interceptors / decorators** | ❌ | ✅ |
| Open-generic registrations | ✅ | ✅ |
| Replaceable in one line | — it *is* the default | `builder.Host.UseServiceProviderFactory(new AutofacServiceProviderFactory())` |

> [!tip] You rarely need to replace the whole container
> Many "third-party features" are available as extensions **on top of** the built-in container — e.g. **Scrutor** adds assembly scanning to `IServiceCollection`. Prefer that over swapping the provider, which changes lifetime validation and adds a dependency to the host.

> [!warning] Common mistakes
> - Resolving a **scoped** service from the **root** provider (`app.Services.GetService<T>()` outside a scope) → *"Cannot resolve scoped service from root provider"*.
> - Capturing a scoped service inside a singleton → the scoped instance silently becomes a singleton — see [[08 - Service Lifecycle]].
> - Registering the **same interface twice** without keys → the *last* registration wins for a single resolve, and `IEnumerable<T>` returns all of them.

> [!info] Next
> The two families of services living in that container: [[06 - Framework Services and Application Services]].

---

**Prev:** [[04 - Types of Dependency Injection]] · **Index:** [[00 - Index]] · **Next:** [[06 - Framework Services and Application Services]]

#dependency-injection/aspnet-core
