---
title: ApiController Attribute
chapter: 39
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - controllers
  - attributes
created: 2026-11-14
---

> [!abstract] Chapter 39 — Controllers
> `[ApiController]` is a **behaviour switch**. Here are the five behaviours it turns on.

# 39 — ApiController Attribute

## The five behaviours

| # | Behaviour | Effect |
| :-: | --------- | ------ |
| 1 | **Attribute routing requirement** | The controller **must** have attribute routing (`[Route]`) |
| 2 | **Automatic HTTP 400 responses** | Model validation failures short-circuit with `400` + `ValidationProblemDetails` |
| 3 | **Binding source parameter inference** | `[FromBody]`, `[FromRoute]`, `[FromQuery]` are inferred from the type/name |
| 4 | **Multipart/form-data request inference** | `IFormFile` parameters imply `multipart/form-data` |
| 5 | **Problem details for error status codes** | `4xx`/`5xx` responses are formatted as **Problem Details** |

## Binding inference rules

| Parameter type / name | Inferred source |
| --------------------- | --------------- |
| Complex type | `[FromBody]` |
| `IFormFile` / `IFormFileCollection` | `multipart/form-data` |
| Registered in route (`{id}`) | `[FromRoute]` |
| Otherwise (simple types) | `[FromQuery]` |

## Example: automatic 400

```csharp
public class CreateProductDto
{
    [Required] public string Name { get; set; } = "";
    [Range(0.01, 100000)] public decimal Price { get; set; }
}

[HttpPost]
public IActionResult Create([FromBody] CreateProductDto dto) => CreatedAtAction(nameof(Get), null, dto);
```

```json
// POST with an empty body → 400, generated automatically
{
  "type": "https://tools.ietf.org/html/rfc7231#section-6.5.1",
  "title": "One or more validation errors occurred.",
  "status": 400,
  "errors": { "Name": ["The Name field is required."] }
}
```

> [!tip] Disabling individual behaviours
> ```csharp
> builder.Services.AddControllers()
>     .ConfigureApiBehaviorOptions(o => o.SuppressModelStateInvalidFilter = true);
> ```

> [!info] Next questions
> - *"Do I have to repeat `[ApiController]` on every controller?"* → [[40 - Applying ApiController Globally]]
> - *"Why do I now need `[Route]`?"* → [[41 - Attribute Routing]]

---

**Prev:** [[28 - Swagger Setup]] · **Next:** [[40 - Applying ApiController Globally]]

#rest-api/attributes
