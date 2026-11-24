---
title: Types of Dependency Injection
chapter: 4
section: Coupling and Injection Types
tags:
  - dependency-injection
  - constructor-injection
  - property-injection
  - method-injection
  - setter-injection
created: 2026-11-15
---

> [!abstract] Chapter 4 — Coupling and Injection Types
> There are **three** types of dependency injection, and they differ only in the **door** the injector uses: the **constructor**, a public **property** (setter), or a public **method**. Constructor injection is the default in ASP.NET Core.

# 4 — Types of Dependency Injection

## The classification

<!-- Start of picture text (reconstructed) -->
```text
   Types of DI
   ├── Constructor Injection    → through the client class constructor
   ├── Property Injection       → through a public property  (a.k.a. Setter Injection)
   └── Method Injection         → through a public method
```
<!-- End of picture text -->

## 1. Constructor Injection

> [!quote] Definition
> **Constructor:** When the Injector injects the Dependency Object (i.e. Service Object) into the Client Class **through the Client Class Constructor**, then it is called Constructor Dependency Injection.

> [!example] Code
> ```csharp
> public class ReportService
> {
>     private readonly IReportRepository _repository;
>     private readonly IClock _clock;
>
>     public ReportService(IReportRepository repository, IClock clock)   // ← the door
>     {
>         _repository = repository;
>         _clock = clock;
>     }
> }
> ```
> ```csharp
> // the injector = the built-in container
> builder.Services.AddScoped<IReportRepository, ReportRepository>();
> builder.Services.AddSingleton<IClock, SystemClock>();
> builder.Services.AddScoped<ReportService>();
> ```

> [!success] Why it is the recommended default
> - The dependency is **required** — the object cannot exist in an invalid state.
> - The fields can be `readonly`, so they cannot be re-assigned later.
> - The dependencies are **visible in the public API** of the class.
> - It is the only form the built-in ASP.NET Core container supports **by default**.

## 2. Property Injection (a.k.a. Setter Injection)

> [!quote] Definition
> **Property:** When the Injector injects the Dependency Object into the Client Class **through the public Property** of the Client Class, then it is called Property Dependency Injection. *This is also called the Setter Injection.*

> [!example] Code
> ```csharp
> public class ReportService
> {
>     public IReportRepository Repository { get; set; } = default!;   // ← the door
> }
> ```

> [!warning] When it is acceptable — and when it is not
> - ✅ **Optional** dependencies, or dependencies that must be set after construction (property injection is typical for *view models*, *middleware* and some frameworks).
> - ❌ Do **not** use it for required dependencies: the object can be used before the property is set, and `NullReferenceException` appears far from the cause.
> - ⚠️ The built-in container does **not** fill properties automatically — you would need a third-party container (e.g. Autofac's `PropertiesAutowired`).

## 3. Method Injection

> [!quote] Definition
> **Method:** When the Injector injects the Dependency Object into the Client Class **through a public Method** of the Client Class, then it is called Method Dependency Injection.

> [!example] Code
> ```csharp
> public class ReportService
> {
>     public void Generate(ExportOptions options, IReportRenderer renderer)   // ← the door
>     {
>         renderer.Render(options);
>     }
> }
> ```

> [!tip] The classic example: controller actions
> An ASP.NET Core **action parameter** is method injection performed by the framework — the parameter is *not* part of the client's constructor graph:
> ```csharp
> [HttpGet("{id:guid}")]
> public IActionResult Get(Guid id, [FromServices] IReportCache cache) =>
>     Ok(cache.GetOrLoad(id));
> ```
> The keyed variant `[FromKeyedServices("small")]` is the same mechanism — see [[09 - Keyed Services]].

## Side by side

| Aspect | Constructor | Property (setter) | Method |
| ------ | ----------- | ----------------- | ------ |
| Door | the constructor | a public property | a public method parameter |
| Dependency is required | ✅ enforced by the compiler | ❌ optional by nature | ⚠️ per call |
| Can be `readonly` | ✅ | ❌ | — |
| Object can be built half-ready | ❌ | ✅ *(a risk)* | ✅ *(a risk)* |
| Supported by the built-in container | ✅ **by default** | ❌ *(needs a 3rd-party container)* | ⚠️ via `[FromServices]` |
| Lifetime of the dependency | whole object lifetime | from the moment it is set | the duration of the call |
| Typical use | services, repositories, handlers | optional / late-bound collaborators | per-request context, action parameters |

> [!important] Decision rule
> **Required and known at construction time → constructor.** **Optional and replaceable later → property.** **Needed only for one operation → method.**

> [!warning] The source's list has parallel bullets permuted
> The original bullets pair *Method* with the *property* definition and *Property* with the *method* definition. The table above uses the **conventional** definitions, which are the ones the rest of this material (and ASP.NET Core itself) follows.

> [!info] Next
> DI as it is built into ASP.NET Core: [[05 - DI in ASP.NET Core]].

---

**Prev:** [[03 - Tight Coupling and the DI Design Pattern]] · **Index:** [[00 - Index]] · **Next:** [[05 - DI in ASP.NET Core]]

#dependency-injection/injection-types
