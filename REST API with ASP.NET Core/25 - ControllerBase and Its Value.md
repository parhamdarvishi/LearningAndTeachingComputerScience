---
title: ControllerBase and Its Value
chapter: 25
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - controllers
created: 2026-11-14
---

> [!abstract] Chapter 25 — Controllers
> What value does adding **`ControllerBase`** actually create?

# 25 — What Value Does Adding ControllerBase Provide?

## The short answer

> By adding **`ControllerBase`** we gain the capabilities related to **managing HTTP status codes**.

## What you get for free

| Member | Returns |
| ------ | ------- |
| `Ok(object? value)` | `200 OK` |
| `Created(string uri, object value)` / `CreatedAtAction(...)` | `201 Created` + `Location` |
| `NoContent()` | `204 No Content` |
| `BadRequest(...)` | `400 Bad Request` |
| `Unauthorized()` | `401 Unauthorized` |
| `Forbid()` | `403 Forbidden` |
| `NotFound(...)` | `404 Not Found` |
| `Conflict(...)` | `409 Conflict` |
| `Problem(...)` | RFC 7807 **Problem Details** payload |

## `ControllerBase` vs `Controller`

| Type | Extra members | Use for |
| ---- | ------------- | ------- |
| **`ControllerBase`** | Status-code helpers, `ModelState`, `User`, `Request` | **Web APIs** |
| **`Controller`** (derives from `ControllerBase`) | `View()`, `ViewBag`, `ViewData`, `TempData`, `PartialView()` | MVC apps **with views** |

> [!warning] Do not inherit `Controller` in an API
> `Controller` drags in view infrastructure you will never use in a JSON API. `ControllerBase` is the correct base class for `[ApiController]` types.

> [!example] Usage
> ```csharp
> [HttpGet("{id:int}")]
> public IActionResult GetById(int id)
> {
>     var product = _repository.Find(id);
>     return product is null ? NotFound() : Ok(product);
> }
> ```

---

**Prev:** [[24 - Turning a Class into a Controller]] · **Next:** [[28 - Swagger Setup]]

#rest-api/controllers
