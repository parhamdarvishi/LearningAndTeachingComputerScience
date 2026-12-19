---
title: انواع Web API Action Result
lang: fa
dir: rtl
chapter: 26
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - action-results
created: 2026-12-19
---

> [!abstract] فصل ۲۶ — Controllerها
> روش‌های **قدیمی در برابر جدید** برای برگرداندن داده از یک action method.

# ۲۶ — انواع Web API Action Result

## قدیمی

| تایپ بازگشتی قدیمی | یادداشت |
| --------------- | ----- |
| `Void` | چیزی برنمی‌گرداند — `204` بدون کنترل روی status |
| **هر Entity/Data Type** | فریم‌ورک آن را به‌صورت `200` serialize می‌کند — راهی برای بیان خطا نیست |
| `HttpResponseMessage` | کنترل کامل، اما سطح-transport و پرگو |
| `IHttpActionResult` | abstraction روی `HttpResponseMessage` (Web API 2) |

```csharp
// Old style — the status code is implicit
public Product Get(int id) => _repository.Find(id);
```

## جدید

| تایپ بازگشتی جدید | یادداشت |
| --------------- | ----- |
| **Specific type** | `Product` — ساده‌ترین، همیشه `200` |
| **`IActionResult`** | هر نتیجه‌ای، status در امضا دیده نمی‌شود |
| **`ActionResult<T>`** | بهترینِ هر دو: body تایپ‌دار **و** status codeها |
| **`HttpResults`** | نتیجه‌های minimal-API (`Results.Ok(...)`، `TypedResults`) |

```csharp
// New style — explicit about failure
[HttpGet("{id:int}")]
public ActionResult<ProductDto> Get(int id)
{
    var product = _repository.Find(id);
    return product is null ? NotFound() : Ok(product);
}
```

## مقایسه

| تایپ بازگشتی | body تایپ‌دار | کنترل status | OpenAPI metadata | توصیه‌شده |
| ----------- | :--------: | :------------: | :--------------: | :---------: |
| `void` | ❌ | ❌ | ❌ | ❌ |
| `Product` | ✅ | ❌ | ✅ | ⚠️ |
| `IActionResult` | ❌ | ✅ | ⚠️ | ✅ |
| **`ActionResult<T>`** | ✅ | ✅ | ✅ | ✅ **بهترین** |
| `HttpResponseMessage` | ❌ | ✅ | ❌ | ❌ |

> [!tip] `ActionResult<T>` را ترجیح دهید
> تایپ موفقیت را برای Swagger **مستند می‌کند** و **همچنین** اجازه می‌دهد `NotFound()`/`BadRequest()` برگردانید — بدون cast. برای اینکه آن نتیجه‌های خطا چه چیزی دارند به [[52 - Problem Details]] نگاه کنید.

---

**قبلی:** [[25 - ControllerBase and Its Value]] · **بعدی:** [[28 - Swagger Setup]]

#rest-api/action-results
