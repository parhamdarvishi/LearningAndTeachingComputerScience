---
title: Attributes
chapter: 29
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - attributes
created: 2026-11-14
---

> [!abstract] Chapter 29 — Controllers
> The attribute set that configures **web API controllers and action methods**.

# 29 — Attributes

## Definition

> The `Microsoft.AspNetCore.Mvc` namespace provides attributes that can be used to **configure the behavior of web API controllers and action methods**.

## The most used attributes

| Attribute | Applied to | Purpose |
| --------- | ---------- | ------- |
| `[ApiController]` | Class | Enables API conventions (routing required, automatic 400, binding inference) |
| `[Route("...")]` | Class / Method | Defines the route template |
| `[HttpGet]` `[HttpPost]` `[HttpPut]` `[HttpPatch]` `[HttpDelete]` | Method | Maps the action to an HTTP verb |
| `[FromBody]` `[FromQuery]` `[FromRoute]` `[FromForm]` `[FromHeader]` | Parameter | Selects the binding source |
| `[ProducesResponseType]` | Method | Declares possible response types for OpenAPI |
| `[Consumes]` / `[Produces]` | Class / Method | Restrict request/response content types |
| `[Authorize]` / `[AllowAnonymous]` | Class / Method | Authorization rules |
| `[Required]` `[Range]` `[MaxLength]` | Property | Data-annotation validation |

## Example

```csharp
[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class ProductsController : ControllerBase
{
    [HttpGet("{id:int}", Name = nameof(GetById))]
    [ProducesResponseType(typeof(ProductDto), StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public IActionResult GetById([FromRoute] int id) => Ok();

    [HttpPost]
    [ProducesResponseType(StatusCodes.Status201Created)]
    [ProducesResponseType(StatusCodes.Status400BadRequest)]
    public IActionResult Create([FromBody] CreateProductDto dto) => CreatedAtAction(nameof(GetById), new { id = 1 }, dto);
}
```

> [!tip] Attributes = metadata
> In C#, attributes add **metadata** to code. Frameworks (ASP.NET Core, Swagger, EF Core) read that metadata at runtime — they do not execute logic themselves. See [[55 - Attributes in C Sharp]] for the language-level view.

---

**Prev:** [[39 - ApiController Attribute]] · **Next:** [[30 - Filters]]

#rest-api/attributes
