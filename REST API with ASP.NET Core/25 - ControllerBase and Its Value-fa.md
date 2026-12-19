---
title: ControllerBase و ارزش آن
lang: fa
dir: rtl
chapter: 25
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - controllers
created: 2026-12-19
---

> [!abstract] فصل ۲۵ — Controllerها
> افزودن **`ControllerBase`** دقیقاً چه ارزشی ایجاد می‌کند؟

# ۲۵ — افزودن ControllerBase چه ارزشی می‌دهد؟

## پاسخ کوتاه

> با افزودن **`ControllerBase`** قابلیت‌های مربوط به **مدیریت HTTP status codeها** را به دست می‌آوریم.

## چه چیزی رایگان به دست می‌آید

| عضو | برمی‌گرداند |
| ------ | ------- |
| `Ok(object? value)` | `200 OK` |
| `Created(string uri, object value)` / `CreatedAtAction(...)` | `201 Created` + `Location` |
| `NoContent()` | `204 No Content` |
| `BadRequest(...)` | `400 Bad Request` |
| `Unauthorized()` | `401 Unauthorized` |
| `Forbid()` | `403 Forbidden` |
| `NotFound(...)` | `404 Not Found` |
| `Conflict(...)` | `409 Conflict` |
| `Problem(...)` | payload مربوط به **Problem Details** بر اساس RFC 7807 |

## `ControllerBase` در برابر `Controller`

| تایپ | عضوهای اضافه | برای چه |
| ---- | ------------- | ------- |
| **`ControllerBase`** | helperهای status code، `ModelState`، `User`، `Request` | **Web APIها** |
| **`Controller`** (از `ControllerBase` مشتق می‌شود) | `View()`، `ViewBag`، `ViewData`، `TempData`، `PartialView()` | اپ‌های MVC **با view** |

> [!warning] در یک API از `Controller` ارث نبرید
> `Controller` زیرساخت view را که هرگز در یک API JSON استفاده نمی‌کنید وارد می‌کند. `ControllerBase` کلاس پایهٔ درست برای تایپ‌های `[ApiController]` است.

> [!example] استفاده
> ```csharp
> [HttpGet("{id:int}")]
> public IActionResult GetById(int id)
> {
>     var product = _repository.Find(id);
>     return product is null ? NotFound() : Ok(product);
> }
> ```

---

**قبلی:** [[24 - Turning a Class into a Controller]] · **بعدی:** [[28 - Swagger Setup]]

#rest-api/controllers
