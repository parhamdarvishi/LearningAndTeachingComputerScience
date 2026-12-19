---
title: Model Binding
lang: fa
dir: rtl
chapter: 90
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - model-binding
created: 2026-12-19
---

> [!abstract] فصل ۹۰ — Controllerها
> دادهٔ request ورودی چطور به آرگومان‌های متد C# تبدیل می‌شود.

# ۹۰ — Model Binding

## سیستم model binding چه می‌کند

> **سیستم model binding:**

- **داده را از منابع مختلف** مثل **route data، فیلدهای فرم و query stringها استخراج می‌کند**.
- **داده را به controllerها و Razor pageها** در پارامترهای متد و propertyهای public **می‌دهد**.
- **دادهٔ رشته‌ای را به تایپ‌های .NET تبدیل می‌کند**.
- **propertyهای تایپ‌های پیچیده را به‌روز می‌کند**.

```text
POST /api/products/42?notify=true
Content-Type: application/json

{ "name": "Keyboard", "price": 89.9 }

        │
        ▼  model binding
GetById(int id, bool notify, ProductDto dto)
     ▲        ▲              ▲
  route   query string     body
```

## منابع binding

> **Binding** داده را به‌شکل جفت‌های key-value می‌گیرد:

| اتریبیوت | منبع | کاربرد معمول |
| --------- | ------ | ------------- |
| **`[FromQuery]`** | Query string | `?page=2&size=20` |
| **`[FromRoute]`** | Route data | `/api/products/42` |
| **`[FromForm]`** | فیلدهای فرم posted | فرم‌های HTML، آپلود فایل |
| **`[FromBody]`** | Request body | payload JSON |
| **`[FromHeader]`** | هدرهای HTTP | `X-Api-Version` |

## مثال

```csharp
[HttpGet("{id:int}")]
public IActionResult Get(
    [FromRoute] int id,
    [FromQuery] bool includeDetails = false,
    [FromHeader(Name = "X-Api-Version")] string? apiVersion = null)
    => Ok(new { id, includeDetails, apiVersion });

[HttpPost]
public IActionResult Create([FromBody] CreateProductDto dto) => Ok(dto);
```

## خطاهای binding

| وضعیت | نتیجه با `[ApiController]` |
| --------- | ----------------------------- |
| body یک JSON معتبر نیست | **`400`** + `ProblemDetails` |
| پارامتر query اجباری غایب است | **`400`** + خطاهای validation |
| عدم تطابق تایپ (`/products/abc` برای `int id`) | **`404`** — route constraint ردش می‌کند |
| استفادهٔ دو بار از `[FromBody]` | exception در startup — فقط یک پارامتر body مجاز است |

> [!warning] یک body، چند route
> یک HTTP request دقیقاً **یک body** دارد، پس فقط یک پارامتر action می‌تواند از `[FromBody]` استفاده کند. برای پذیرش چند شیء منطقی، آن‌ها را در یک DTO بپیچید.

> [!tip] بگذارید `[ApiController]` منبع را استنتاج کند
> تایپ‌های پیچیده پیش‌فرض `[FromBody]`، تایپ‌های ساده `[FromQuery]`، و پارامترهای route `[FromRoute]`. با این حال وقتی قصد واضح نیست، صریح باشید — این مستندسازی برای خوانندهٔ بعدی است.

---

**بعدی:** [[91 - Packages for Validation]] · **مرتبط:** [[39 - ApiController Attribute]]

#rest-api/model-binding
