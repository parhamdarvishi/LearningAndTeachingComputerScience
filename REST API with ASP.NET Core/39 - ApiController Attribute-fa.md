---
title: اتریبیوت ApiController
lang: fa
dir: rtl
chapter: 39
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - controllers
  - attributes
created: 2026-12-19
---

> [!abstract] فصل ۳۹ — Controllerها
> `[ApiController]` یک **سوئیچ رفتاری** است. این‌ها پنج رفتاری هستند که روشن می‌کند.

# ۳۹ — اتریبیوت ApiController

## پنج رفتار

| # | رفتار | اثر |
| :-: | --------- | ------ |
| 1 | **الزام attribute routing** | controller **باید** attribute routing داشته باشد (`[Route]`) |
| 2 | **پاسخ‌های HTTP 400 خودکار** | خطاهای model validation با `400` + `ValidationProblemDetails` short-circuit می‌شوند |
| 3 | **استنتاج پارامتر منبع binding** | `[FromBody]`، `[FromRoute]`، `[FromQuery]` از تایپ/نام استنتاج می‌شوند |
| 4 | **استنتاج درخواست multipart/form-data** | پارامترهای `IFormFile` دلالت بر `multipart/form-data` دارند |
| 5 | **Problem Details برای کدهای وضعیت خطا** | پاسخ‌های `4xx`/`5xx` به‌صورت **Problem Details** فرمت می‌شوند |

## قواعد استنتاج binding

| تایپ / نام پارامتر | منبع استنتاج‌شده |
| --------------------- | --------------- |
| تایپ پیچیده (complex) | `[FromBody]` |
| `IFormFile` / `IFormFileCollection` | `multipart/form-data` |
| ثبت‌شده در route (`{id}`) | `[FromRoute]` |
| در غیر این صورت (تایپ‌های ساده) | `[FromQuery]` |

## مثال: 400 خودکار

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

> [!tip] غیرفعال کردن رفتارهای تکی
> ```csharp
> builder.Services.AddControllers()
>     .ConfigureApiBehaviorOptions(o => o.SuppressModelStateInvalidFilter = true);
> ```

> [!info] سؤال‌های بعدی
> - *«آیا باید `[ApiController]` را روی هر controller تکرار کنم؟»* → [[40 - Applying ApiController Globally]]
> - *«چرا حالا به `[Route]` نیاز دارم؟»* → [[41 - Attribute Routing]]

---

**قبلی:** [[28 - Swagger Setup]] · **بعدی:** [[40 - Applying ApiController Globally]]

#rest-api/attributes
