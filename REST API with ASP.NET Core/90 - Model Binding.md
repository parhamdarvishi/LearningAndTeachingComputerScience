---
title: Model Binding
chapter: 90
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - model-binding
created: 2026-11-14
---

> [!abstract] Chapter 90 — Controllers
> How incoming request data becomes C# method arguments.

# 90 — Model Binding

## What the model binding system does

> **Model binding system:**

- **Retrieves data** from various sources such as **route data, form fields and query strings**.
- **Provides the data to controllers and Razor pages** in method parameters and public properties.
- **Converts string data to .NET types**.
- **Updates properties of complex types**.

```text
POST /api/products/42?notify=true
Content-Type: application/json

{ "name": "Keyboard", "price": 89.9 }

        │
        ▼  model binding
GetById(int id, bool notify, ProductDto dto)
     ▲        ▲              ▲
  route   query string     body
```

## Binding sources

> **Binding** gets data in the form of key-value pairs:

| Attribute | Source | Typical usage |
| --------- | ------ | ------------- |
| **`[FromQuery]`** | Query string | `?page=2&size=20` |
| **`[FromRoute]`** | Route data | `/api/products/42` |
| **`[FromForm]`** | Posted form fields | HTML forms, file uploads |
| **`[FromBody]`** | Request body | JSON payload |
| **`[FromHeader]`** | HTTP headers | `X-Api-Version` |

## Example

```csharp
[HttpGet("{id:int}")]
public IActionResult Get(
    [FromRoute] int id,
    [FromQuery] bool includeDetails = false,
    [FromHeader(Name = "X-Api-Version")] string? apiVersion = null)
    => Ok(new { id, includeDetails, apiVersion });

[HttpPost]
public IActionResult Create([FromBody] CreateProductDto dto) => Ok(dto);
```

## Binding failures

| Situation | Result with `[ApiController]` |
| --------- | ----------------------------- |
| Body is not valid JSON | **`400`** + `ProblemDetails` |
| Required query parameter missing | **`400`** + validation errors |
| Type mismatch (`/products/abc` for `int id`) | **`404`** — the route constraint rejects it |
| `[FromBody]` used twice | Exception at startup — only one body parameter is allowed |

> [!warning] One body, many routes
> An HTTP request has exactly **one body**, so only one action parameter may use `[FromBody]`. To accept several logical objects, wrap them in a single DTO.

> [!tip] Let `[ApiController]` infer the source
> Complex types default to `[FromBody]`, simple types to `[FromQuery]`, and route parameters to `[FromRoute]`. Be explicit anyway when the intent is not obvious — it is documentation for the next reader.

---

**Next:** [[91 - Packages for Validation]] · **Related:** [[39 - ApiController Attribute]]

#rest-api/model-binding
