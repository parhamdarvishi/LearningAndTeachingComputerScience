---
title: MVC
lang: fa
dir: rtl
chapter: 80
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - architecture
  - mvc
created: 2026-12-19
---

> [!abstract] فصل ۸۰ — Architecture
> **MVC** — الگوی کلاسیک سه‌لایه، و همان الگویی که ASP.NET Core برای web APIها استفاده می‌کند.

# ۸۰ — MVC

## تعریف

> **MVC (Model-View-Controller):**
> - **الگوی کلاسیک** که کد را به **سه لایه** جدا می‌کند:
> - **Model**: داده و business logic
> - **View**: نمایش داده به کاربر
> - **Controller**: ورودی کاربر را هندل می‌کند و model/view را به‌روز می‌کند
> - ساده و آشنا، اما **می‌تواند به مؤلفه‌های tightly coupled منجر شود** در اپلیکیشن‌های پیچیده.

## سه لایه

| لایه | مسئولیت | در یک API |
| ----- | -------------- | --------- |
| **Model** | داده + business ruleها | Entityها، DTOها، domain serviceها |
| **View** | نمایش | سریالایز JSON (بدون view رِیزور) |
| **Controller** | هندل ورودی + هماهنگی | `ProductsController` |

## جریان

```text
Client ──► Controller ──► Model ──► (View) ──► Response
              │             ▲
              └── reads ────┘
```

```csharp
public class ProductsController : ControllerBase   // Controller
{
    private readonly IProductService _service;
    public ProductsController(IProductService service) => _service = service;

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ProductDto>> GetById(int id, CancellationToken ct)
        => await _service.GetAsync(id, ct) is { } dto ? Ok(dto) : NotFound();  // Model → View(JSON)
}
```

## نقاط قوت و ضعف

| ✅ نقاط قوت | ⚠️ نقاط ضعف |
| ----------- | ------------- |
| ساده و آشنا | Controllerها تمایل دارند به god-class تبدیل شوند |
| در ASP.NET Core تعبیه شده | business logic به controllerها نشت می‌کند |
| عالی برای CRUD | وقتی لاغر نگه داشته نشود، تست‌سخت |
| مدل routing روشن | tight coupling بدون نظم |

> [!tip] نگه‌داشتن MVC سالم در یک API
> با controller مثل یک **روتر فقط** رفتار کنید: input را bind کن → یک service/handler را صدا بزن → نتیجه را به status code map کن. هر چیز دیگری متعلق به یک service یا handler است (به [[54 - MediatR]] نگاه کنید).

> [!info] MVC در برابر الگوهای دیگر
> برای جدول مقایسه به [[79 - Software Architecture Patterns]] نگاه کنید.

---

**قبلی:** [[79 - Software Architecture Patterns]] · **بعدی:** [[81 - MVP]]

#rest-api/mvc
