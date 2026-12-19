---
title: Attribute Routing
lang: fa
dir: rtl
chapter: 41
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - routing
created: 2026-12-19
---

> [!abstract] فصل ۴۱ — Controllerها
> چرا `[ApiController]` شما را مجبور به اعلام route می‌کند، و قالب‌های route چطور کار می‌کنند.

# ۴۱ — Attribute Routing

## قاعده

> وقتی اتریبیوت `ApiController` را به یک کلاس اضافه می‌کنیم، **باید اتریبیوت `Route` را هم اضافه کنیم**.

```csharp
[ApiController]              // ← behaviour switch
[Route("api/[controller]")]  // ← now mandatory
public class ProductsController : ControllerBase
{
    [HttpGet("{id:int}")]
    public IActionResult GetById(int id) => Ok();
}
```

## توکن‌های route

| توکن | جایگزین با | مثال |
| ----- | ------------- | ------- |
| `[controller]` | نام کلاس منهای `Controller` | `ProductsController` → `Products` |
| `[action]` | نام متد action | `GetById` → `GetById` |
| `{id}` | پارامتر route | `{id}` ← `42` |
| `{id:int}` | پارامتر با **constraint** | فقط integerها مطابقت دارند |

## Constraintهای رایج

| Constraint | مطابقت با |
| ---------- | ------- |
| `int` | `42` |
| `guid` | `3f2504e0-4f89-11d3-9a0c-0305e82c3301` |
| `alpha` | فقط حروف |
| `minlength(3)` / `maxlength(10)` | محدودیت طول |
| `regex(...)` | regular expression |

## اولویت route

```text
api/products/42          ← {id:int}
api/products/categories  ← literal segment wins over a parameter
```

> [!info] literal بر پارامتر مقدم است
> routing در ASP.NET Core routeها را امتیازدهی می‌کند: **segmentهای literal > پارامترهای constrained > پارامترهای unconstrained**. به همین دلیل `/api/products/categories` به‌طور تصادفی `categories` را به `{id}` bind نمی‌کند.

> [!tip] فعل + route = endpoint
> `[HttpGet("{id:int}")]` روی `ProductsController` با `[Route("api/[controller]")]` endpoint `GET /api/products/{id:int}` را می‌سازد. تکراری‌های مبهم در startup throw می‌کنند — یک ویژگی است، نه یک باگ.

---

**قبلی:** [[40 - Applying ApiController Globally]] · **بعدی:** [[42 - Before You Start a Project]]

#rest-api/routing
