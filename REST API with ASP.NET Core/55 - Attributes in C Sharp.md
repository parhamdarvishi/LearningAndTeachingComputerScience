---
title: Attributes in C Sharp
chapter: 55
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - csharp
  - attributes
created: 2026-11-14
---

> [!abstract] Chapter 55 — Architecture
> The **language-level** view of attributes — the mechanism behind `[ApiController]`, `[HttpGet]` and everything else.

# 55 — Attributes in C#

## Definition

> In C#, **attributes** are a way to add **metadata** to your code. You can attach them to **assemblies, classes, methods, properties, parameters**, etc. They are useful for **marking and describing code elements** so that tools or the runtime can act based on that metadata.

## Valid targets

| Target | Example |
| ------ | ------- |
| Assembly | `[assembly: ApiController]` |
| Class | `[ApiController]` |
| Method | `[HttpGet]` |
| Property | `[Required]` |
| Parameter | `[FromBody]` |
| Return value | `[return: NotNullIfNotNull("input")]` |

## Defining a custom attribute

```csharp
[AttributeUsage(AttributeTargets.Class | AttributeTargets.Method, AllowMultiple = false)]
public sealed class FeatureFlagAttribute : Attribute
{
    public FeatureFlagAttribute(string name) => Name = name;
    public string Name { get; }
}
```

## Reading attributes with reflection

```csharp
var controllerType = typeof(ProductsController);
var route = controllerType.GetCustomAttribute<RouteAttribute>()?.Template;
var apiController = controllerType.GetCustomAttribute<ApiControllerAttribute>() is not null;

Console.WriteLine($"{controllerType.Name} → route: {route}, apiController: {apiController}");
```

## Attributes vs. behaviour

| | Attributes | Code |
| --- | --------- | ---- |
| Nature | Declarative **metadata** | Imperative logic |
| Executes? | ❌ No — it is *read* by frameworks | ✅ Yes |
| Read by | ASP.NET Core, Swagger, EF Core, serializers | — |
| Analogy | A sticky note on a box | The machine that opens the box |

> [!info] Why this matters
> `[Authorize]` contains no authorization logic — it is a **marker**. The authorization **middleware/filter** reads the marker and enforces the rule. This is why the same attribute does nothing in a plain console app.

> [!tip] Attributes are cached
> Attribute instances are created once and cached by the runtime. Never store mutable request state in an attribute.

---

**Prev:** [[54 - MediatR]] · **Next:** [[56 - Identity Service (Part 2)]] · **Related:** [[29 - Attributes]]

#rest-api/attributes
