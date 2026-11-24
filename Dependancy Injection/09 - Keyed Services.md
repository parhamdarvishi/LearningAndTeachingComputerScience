---
title: Keyed Services
chapter: 9
section: DI in ASP.NET Core
tags:
  - dependency-injection
  - keyed-services
  - fromkeyedservices
  - aspnet-core-8
created: 2026-11-15
---

> [!abstract] Chapter 9 — DI in ASP.NET Core
> **Keyed services** are a mechanism for **registering and retrieving DI services using keys**. You access a registered service by specifying the key with the **`[FromKeyedServices]`** attribute.

# 9 — Keyed Services

## The idea

> [!quote] Definition
> The term **keyed services** refers to a mechanism for **registering and retrieving Dependency Injection (DI) services using keys**.
> Access a registered service by specifying the key with the **`[FromKeyedServices]`** attribute.

> [!info] Why keys are needed
> Before .NET 8, two implementations of the same interface could only coexist by registering **different interface types** or by resolving `IEnumerable<ICache>` and filtering manually. With keys the abstraction stays the same and the *variant* becomes part of the request:
> ```csharp
> builder.Services.AddKeyedSingleton<ICache, BigCache>("big");
> builder.Services.AddKeyedSingleton<ICache, SmallCache>("small");
> ```
> This is the container-level answer to the *"which implementation?"* question that a third-party container used to solve with named registrations.

## Registration and usage

> [!example] The source's sample (minimal API)
> ```csharp
> using Microsoft.AspNetCore.Mvc;        // [FromKeyedServices]
> using Microsoft.AspNetCore.SignalR;
>
> var builder = WebApplication.CreateBuilder(args);
>
> builder.Services.AddKeyedSingleton<ICache, BigCache>("big");
> builder.Services.AddKeyedSingleton<ICache, SmallCache>("small");
> builder.Services.AddControllers();
>
> var app = builder.Build();
>
> app.MapGet("/big",   ([FromKeyedServices("big")]   ICache bigCache)   => bigCache.Get("date"));
> app.MapGet("/small", ([FromKeyedServices("small")] ICache smallCache) => smallCache.Get("date"));
>
> app.Run();
> ```

> [!example] The same thing with constructor injection and `GetRequiredKeyedService`
> ```csharp
> public class CacheConsumer
> {
>     private readonly ICache _big;
>     private readonly ICache _small;
>
>     public CacheConsumer(
>         [FromKeyedServices("big")] ICache big,
>         [FromKeyedServices("small")] ICache small)
>     {
>         _big = big;
>         _small = small;
>     }
> }
>
> // imperative equivalent
> var cache = provider.GetRequiredKeyedService<ICache>("small");
> ```

| Registration method | Resolution |
| ------------------- | ---------- |
| `AddKeyedSingleton<TService, TImpl>(key)` | `[FromKeyedServices(key)]` · `GetRequiredKeyedService<T>(key)` |
| `AddKeyedScoped<TService, TImpl>(key)` | same, scoped per request |
| `AddKeyedTransient<TService, TImpl>(key)` | same, per resolve |

## Rules worth remembering

> [!important] Keys change resolution
> - A keyed registration is **not** returned by `GetRequiredService<T>()` or a plain (unattributed) constructor parameter → *"No service for type … has been registered"*.
> - If the same type is registered **both** keyed and unkeyed, the unkeyed resolve returns the **unkeyed** one.
> - `[FromKeyedServices(key)]` works on **controller / minimal-API action parameters** (method injection) and on **constructor parameters**.
> - `FromKeyedServicesAttribute` accepts **`object`** keys — strings, enums, integers. Use a `const` so registration and usage cannot drift apart.

> [!warning] The source's OCR output is garbled
> The picture text in the original note lost several characters, e.g. `AddKeyedSingleton<ICache, SmallCache>( )s` and `app.MapGet ( eg”, ... )`. The block above is the **reconstructed, compilable** version — `.NET 8` syntax, `"big"` / `"small"` as the keys.

> [!tip] Keyed services vs multiple interfaces
> Prefer keyed services when the *behaviour* is identical and only the *configuration* differs (a big cache vs a small cache, two HTTP clients, two storage accounts). Prefer **separate interfaces** when the contracts differ — `IPaymentGateway` and `IRefundGateway` should not be the same interface with two keys.

> [!example] Enum keys — safer than strings
> ```csharp
> public enum CacheKind { Big, Small }
>
> builder.Services.AddKeyedSingleton<ICache, BigCache>(CacheKind.Big);
> builder.Services.AddKeyedSingleton<ICache, SmallCache>(CacheKind.Small);
>
> public HomeController([FromKeyedServices(CacheKind.Small)] ICache cache) { }
> ```

> [!info] Next
> A design question rather than a registration question: [[10 - Singleton Class over Static Class]].

---

**Prev:** [[08 - Service Lifecycle]] · **Index:** [[00 - Index]] · **Next:** [[10 - Singleton Class over Static Class]]

#dependency-injection/keyed-services
