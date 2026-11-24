---
title: Attribute Routing
chapter: 41
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - routing
created: 2026-11-14
---

> [!abstract] Chapter 41 — Controllers
> Why `[ApiController]` forces you to declare routes, and how the route templates work.

# 41 — Attribute Routing

## The rule

> When we add the `ApiController` attribute to a class, we **must also add the `Route` attribute**.

```csharp
[ApiController]              // ← behaviour switch
[Route("api/[controller]")]  // ← now mandatory
public class ProductsController : ControllerBase
{
    [HttpGet("{id:int}")]
    public IActionResult GetById(int id) => Ok();
}
```

## Route tokens

| Token | Replaced with | Example |
| ----- | ------------- | ------- |
| `[controller]` | Class name minus `Controller` | `ProductsController` → `Products` |
| `[action]` | Action method name | `GetById` → `GetById` |
| `{id}` | Route parameter | `{id}` ← `42` |
| `{id:int}` | Parameter with a **constraint** | Only integers match |

## Common constraints

| Constraint | Matches |
| ---------- | ------- |
| `int` | `42` |
| `guid` | `3f2504e0-4f89-11d3-9a0c-0305e82c3301` |
| `alpha` | Letters only |
| `minlength(3)` / `maxlength(10)` | Length limits |
| `regex(...)` | Regular expression |

## Route precedence

```text
api/products/42          ← {id:int}
api/products/categories  ← literal segment wins over a parameter
```

> [!info] Literal beats parameter
> ASP.NET Core routing scores routes: **literal segments > constrained parameters > unconstrained parameters**. This is why `/api/products/categories` does not accidentally bind `categories` to `{id}`.

> [!tip] Verb + route = endpoint
> `[HttpGet("{id:int}")]` on `ProductsController` with `[Route("api/[controller]")]` produces the endpoint `GET /api/products/{id:int}`. Ambiguous duplicates throw at startup — a feature, not a bug.

---

**Prev:** [[40 - Applying ApiController Globally]] · **Next:** [[42 - Before You Start a Project]]

#rest-api/routing
