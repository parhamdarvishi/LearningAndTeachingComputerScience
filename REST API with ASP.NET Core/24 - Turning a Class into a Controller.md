---
title: Turning a Class into a Controller
chapter: 24
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - controllers
  - rest
created: 2026-11-14
---

> [!abstract] Chapter 24 — Controllers
> How a plain class becomes a **RESTful API controller** — five small steps.

# 24 — Turning a Class into a Controller for a RESTful API

## Step by step

1. First, create a class whose name **ends with `Controller`** — for example `ProductController`.
2. Add the **[ApiController]** attribute (from the `Microsoft.AspNetCore.Mvc` namespace) to the class.
3. Add **[Route("[controller]")]**.
4. Add a **method**.
5. Add the **HTTP verb** to the method — for example **[HttpGet]**.

## Result

```csharp
using Microsoft.AspNetCore.Mvc;

namespace MyApi.Controllers;

[ApiController]
[Route("[controller]")]
public class ProductController : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll()
    {
        return Ok(new[] { "Keyboard", "Mouse" });
    }
}
```

> [!info] Microsoft's own definition
> **Controllers in a web API are classes that derive from `ControllerBase`.**

| Attribute | Effect |
| --------- | ------ |
| `[ApiController]` | Enables API-specific behaviour (see [[39 - ApiController Attribute]]) |
| `[Route("[controller]")]` | Token-based route → `/Product` for `ProductController` |
| `[HttpGet]` | Maps the method to `GET` |

> [!tip] Naming convention matters
> The `[controller]` token is replaced by the class name **minus the `Controller` suffix** — so `ProductController` becomes `/Product`. Following the naming convention keeps routing predictable.

---

**Prev:** [[23 - Program.cs]] · **Next:** [[25 - ControllerBase and Its Value]]

#rest-api/controllers
