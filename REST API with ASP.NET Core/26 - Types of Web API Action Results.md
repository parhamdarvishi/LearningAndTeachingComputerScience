---
title: Types of Web API Action Results
chapter: 26
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - action-results
created: 2026-11-14
---

> [!abstract] Chapter 26 — Controllers
> **Old vs New** ways of returning data from an action method.

# 26 — Types of Web API Action Results

## Old

| Old return type | Notes |
| --------------- | ----- |
| `Void` | Nothing returned — `204` with no control over the status |
| **Any Entity/Data Type** | The framework serializes it as `200` — no way to express errors |
| `HttpResponseMessage` | Full control, but transport-level and verbose |
| `IHttpActionResult` | Abstraction over `HttpResponseMessage` (Web API 2) |

```csharp
// Old style — the status code is implicit
public Product Get(int id) => _repository.Find(id);
```

## New

| New return type | Notes |
| --------------- | ----- |
| **Specific type** | `Product` — simplest, always `200` |
| **`IActionResult`** | Any result, status not visible in the signature |
| **`ActionResult<T>`** | Best of both: typed body **and** status codes |
| **`HttpResults`** | Minimal-API results (`Results.Ok(...)`, `TypedResults`) |

```csharp
// New style — explicit about failure
[HttpGet("{id:int}")]
public ActionResult<ProductDto> Get(int id)
{
    var product = _repository.Find(id);
    return product is null ? NotFound() : Ok(product);
}
```

## Comparison

| Return type | Typed body | Status control | OpenAPI metadata | Recommended |
| ----------- | :--------: | :------------: | :--------------: | :---------: |
| `void` | ❌ | ❌ | ❌ | ❌ |
| `Product` | ✅ | ❌ | ✅ | ⚠️ |
| `IActionResult` | ❌ | ✅ | ⚠️ | ✅ |
| **`ActionResult<T>`** | ✅ | ✅ | ✅ | ✅ **Best** |
| `HttpResponseMessage` | ❌ | ✅ | ❌ | ❌ |

> [!tip] Prefer `ActionResult<T>`
> It documents the success type for Swagger **and** lets you return `NotFound()`/`BadRequest()` — without casting. See [[52 - Problem Details]] for what those error results contain.

---

**Prev:** [[25 - ControllerBase and Its Value]] · **Next:** [[28 - Swagger Setup]]

#rest-api/action-results
