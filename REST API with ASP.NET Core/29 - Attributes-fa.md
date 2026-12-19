---
title: Attributeها
lang: fa
dir: rtl
chapter: 29
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - attributes
created: 2026-12-19
---

> [!abstract] فصل ۲۹ — Controllerها
> مجموعهٔ attributeهایی که **controllerها و action methodهای web API را پیکربندی می‌کنند**.

# ۲۹ — Attributeها

## تعریف

> فضای نام `Microsoft.AspNetCore.Mvc` attributeهایی فراهم می‌کند که می‌توانند برای **پیکربندی رفتار controllerها و action methodهای web API** استفاده شوند.

## پرکاربردترین attributeها

| اتریبیوت | اعمال‌شده به | هدف |
| --------- | ---------- | ------- |
| `[ApiController]` | کلاس | conventionهای API را فعال می‌کند (الزام routing، 400 خودکار، binding inference) |
| `[Route("...")]` | کلاس / متد | قالب route را تعریف می‌کند |
| `[HttpGet]` `[HttpPost]` `[HttpPut]` `[HttpPatch]` `[HttpDelete]` | متد | action را به یک فعل HTTP map می‌کند |
| `[FromBody]` `[FromQuery]` `[FromRoute]` `[FromForm]` `[FromHeader]` | پارامتر | منبع binding را انتخاب می‌کند |
| `[ProducesResponseType]` | متد | تایپ‌های پاسخ ممکن را برای OpenAPI اعلام می‌کند |
| `[Consumes]` / `[Produces]` | کلاس / متد | content typeهای request/response را محدود می‌کند |
| `[Authorize]` / `[AllowAnonymous]` | کلاس / متد | قواعد authorization |
| `[Required]` `[Range]` `[MaxLength]` | property | validation با data-annotation |

## مثال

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

> [!tip] Attribute = metadata
> در C#، attributeها **metadata** به کد اضافه می‌کنند. frameworkها (ASP.NET Core، Swagger، EF Core) آن metadata را در runtime می‌خوانند — خودشان منطق اجرا نمی‌کنند. برای نمای زبان-سطح به [[55 - Attributes in C Sharp]] نگاه کنید.

---

**قبلی:** [[39 - ApiController Attribute]] · **بعدی:** [[30 - Filters]]

#rest-api/attributes
