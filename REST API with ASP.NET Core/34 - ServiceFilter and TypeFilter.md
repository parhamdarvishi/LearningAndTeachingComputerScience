---
title: ServiceFilter and TypeFilter
chapter: 34
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - filters
  - dependency-injection
created: 2026-11-14
---

> [!abstract] Chapter 34 — Controllers
> How to apply a filter that needs **injected dependencies**.

# 34 — ServiceFilter and TypeFilter

## The problem

An attribute is instantiated by the runtime with **no constructor arguments**, so a filter that needs `ILogger<T>` or a repository cannot simply be written as an attribute.

## The two solutions

| Approach | Attribute | Lifetime | Requires registration |
| -------- | --------- | -------- | --------------------- |
| Resolve from DI | `[ServiceFilter(typeof(MyFilter))]` | **Follows the DI registration** | ✅ `AddScoped<MyFilter>()` |
| Instantiate with DI support | `[TypeFilter(typeof(MyFilter))]` | **Created per use** | ❌ (but constructor deps are resolved) |

## Example

```csharp
public class LogActionFilter : IActionFilter
{
    private readonly ILogger<LogActionFilter> _logger;

    public LogActionFilter(ILogger<LogActionFilter> logger) => _logger = logger;

    public void OnActionExecuting(ActionExecutingContext context)
        => _logger.LogInformation("Executing {Action}", context.ActionDescriptor.DisplayName);

    public void OnActionExecuted(ActionExecutedContext context) { }
}

// Program.cs
builder.Services.AddScoped<LogActionFilter>();
```

```csharp
[ApiController]
[Route("api/[controller]")]
[ServiceFilter(typeof(LogActionFilter))]
public class ProductsController : ControllerBase { }
```

> [!info] Passing arguments
> `[TypeFilter(typeof(CacheFilter), Arguments = new object[] { 60 })]` — arguments are matched to the filter's constructor that is **not** DI-resolved.

> [!warning] Matching lifetimes
> If you register the filter as **Singleton** and it depends on a **Scoped** service, you get a captive dependency. Register the filter as `Scoped` unless it is genuinely stateless.

---

**Prev:** [[33 - Attributes Recap]] · **Next:** [[35 - Middleware]] · **Related:** [[27 - Dependency Injection]]

#rest-api/filters
