---
title: Applying ApiController Globally
chapter: 40
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - controllers
  - attributes
created: 2026-11-14
---

> [!abstract] Chapter 40 — Controllers
> Is there a way to avoid adding the `ApiController` attribute to every controller? **Yes — two ways.**

# 40 — Applying ApiController Globally

## Way 1 — A base controller class

> Create a `Controller` class, add `[ApiController]` to it, and inherit from it in the other classes.

```csharp
using Microsoft.AspNetCore.Mvc;

namespace MyApi.Controllers;

[ApiController]
public abstract class ApiControllerBase : ControllerBase
{
}
```

```csharp
[Route("api/[controller]")]
public class ProductsController : ApiControllerBase
{
    [HttpGet]
    public IActionResult GetAll() => Ok(Array.Empty<string>());
}
```

## Way 2 — Assembly-level attribute

> Add the `ApiController` attribute to **all controllers in the assembly** by adding the following code to `Program.cs`:

```csharp
[assembly: ApiController]

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
// ...
```

## Comparison

| Aspect | Base class | `[assembly: ApiController]` |
| ------ | ---------- | --------------------------- |
| Lines to write | One class + inheritance | **One line** |
| Applies automatically to new controllers | ✅ | ✅ |
| Works with controllers that must inherit another base | ❌ (C# single inheritance) | ✅ |
| Where to look for the setting | Per controller | `Program.cs` (hidden) |

> [!warning] `[assembly: ...]` must be at the top of the file
> Assembly attributes must appear **before any namespace/type declarations** — so putting them in `Program.cs` before the top-level statements is the idiomatic choice.

> [!tip] Prefer way 2
> The assembly attribute is **global, explicit and cheap**. Use the base class only when you also want to share helpers between controllers.

---

**Prev:** [[39 - ApiController Attribute]] · **Next:** [[41 - Attribute Routing]]

#rest-api/attributes
