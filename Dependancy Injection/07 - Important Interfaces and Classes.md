---
title: Important Interfaces and Classes
chapter: 7
section: DI in ASP.NET Core
tags:
  - dependency-injection
  - iserviceprovider
  - iservicecollection
  - servicedescriptor
  - extension-methods
created: 2026-11-15
---

> [!abstract] Chapter 7 — DI in ASP.NET Core
> The built-in container is made of **two interfaces** (`IServiceProvider`, `IServiceCollection`) and **five classes** (`ServiceProvider`, `ServiceCollection`, `ServiceDescriptor`, `ServiceCollectionServiceExtensions`, `ServiceCollectionContainerBuilderExtensions`).

# 7 — Important Interfaces and Classes

## The list from the source

> [!quote] Interfaces
> 1. **`IServiceProvider`** — defines a mechanism for **resolving a service at runtime**.
> 2. **`IServiceCollection`** — defines a contract for **registering and configuring a collection of service descriptors**. **From the `IServiceCollection` we build an `IServiceProvider`.**

> [!quote] Classes
> 1. `ServiceProvider`
> 2. `ServiceCollection`
> 3. `ServiceDescriptor`
> 4. `ServiceCollectionServiceExtensions`
> 5. `ServiceCollectionContainerBuilderExtensions`

## Interface → class mapping

| Interface | Role | Built-in implementation | Created by / for |
| --------- | ---- | ----------------------- | ---------------- |
| `IServiceCollection` | **registration** — a list of descriptors | `ServiceCollection` (a `List<ServiceDescriptor>`) | the parameter of `ConfigureServices` / `builder.Services` |
| `IServiceProvider` | **resolution** — get an instance | `ServiceProvider` (internal provider) | built by `BuildServiceProvider()` |
| `ServiceDescriptor` | one **registration**: service type, implementation, lifetime | the class itself | added by `AddSingleton/AddScoped/AddTransient` |

> [!example] The whole pipeline in five lines
> ```csharp
> IServiceCollection services = new ServiceCollection();    // registration
>
> services.AddSingleton<IClock, SystemClock>();            // ServiceCollectionServiceExtensions
> services.AddScoped<ICustomerRepository, CustomerRepository>();
>
> // ServiceCollectionContainerBuilderExtensions
> IServiceProvider provider = services.BuildServiceProvider();   // ← build
>
> var repository = provider.GetRequiredService<ICustomerRepository>();   // ← resolve
> ```

## The two extension-method classes

| Class | Provides | Signature pattern |
| ----- | -------- | ----------------- |
| **`ServiceCollectionServiceExtensions`** | the lifetime registration methods | `AddSingleton<TService, TImplementation>()`, `AddScoped…`, `AddTransient…` — extension methods **to add services with a lifetime** |
| **`ServiceCollectionContainerBuilderExtensions`** | the bridge from collection to provider | `IServiceProvider BuildServiceProvider()` — extension method **to get an `IServiceProvider` from the `ServiceCollection`** |

```text
   IServiceProvider                     IServiceCollection
        ▲                                      │
        │                                      │  IList<ServiceDescriptor>
        │                                      ▼
   ServiceProvider  ◄── BuildServiceProvider ──  ServiceCollection
        │  (ServiceCollectionContainerBuilderExtensions)
        │
        │  + GetService()      ← resolve
        │  + GetRequiredService()
        │  + CreateScope()     ← one scope per HTTP request
        │
        └── built from N × ServiceDescriptor
                                            ▲
                                            │  AddSingleton / AddScoped / AddTransient
                                            │  (ServiceCollectionServiceExtensions)
```

> [!important] Registration then build — never mix
> `IServiceCollection` is **mutable only while building**. After `builder.Build()` the provider is effectively immutable; adding services later has no effect on the built graph.

> [!example] The descriptor itself
> ```csharp
> var descriptor = new ServiceDescriptor(
>     serviceType: typeof(IClock),
>     implementationType: typeof(SystemClock),
>     lifetime: ServiceLifetime.Singleton);
>
> builder.Services.Add(descriptor);   // the Add* methods do exactly this
> ```

| Descriptor property | Meaning |
| ------------------- | ------- |
| `ServiceType` | the abstraction you resolve (usually an interface) |
| `ImplementationType` *or* `ImplementationFactory` *or* `ImplementationInstance` | the concrete type, a `Func<IServiceProvider, T>`, or a ready object |
| `Lifetime` | `Singleton` · `Scoped` · `Transient` — see [[08 - Service Lifecycle]] |
| `Key` | the key of a **keyed** service — see [[09 - Keyed Services]] |

> [!tip] Why you rarely see these names
> `builder.Services` is an `IServiceCollection`; everything else is hidden behind extension methods. You normally touch only `Add…` and `GetRequiredService<T>()` / `CreateScope()`.

> [!info] Next
> The `Lifetime` value inside the descriptor: [[08 - Service Lifecycle]].

---

**Prev:** [[06 - Framework Services and Application Services]] · **Index:** [[00 - Index]] · **Next:** [[08 - Service Lifecycle]]

#dependency-injection/aspnet-core
