---
title: تبدیل یک کلاس به Controller
lang: fa
dir: rtl
chapter: 24
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - controllers
  - rest
created: 2026-12-19
---

> [!abstract] فصل ۲۴ — Controllerها
> یک کلاس ساده چطور به یک **controller برای RESTful API** تبدیل می‌شود — پنج گام کوچک.

# ۲۴ — تبدیل یک کلاس به Controller برای یک RESTful API

## گام‌به‌گام

۱. اول یک کلاس بسازید که نامش **به `Controller` ختم می‌شود** — مثلاً `ProductController`.
۲. اتریبیوت **[ApiController]** (از فضای نام `Microsoft.AspNetCore.Mvc`) را به کلاس اضافه کنید.
۳. **[Route("[controller]")]** را اضافه کنید.
۴. یک **متد** اضافه کنید.
۵. **فعل HTTP** را به متد اضافه کنید — مثلاً **[HttpGet]**.

## نتیجه

```csharp
using Microsoft.AspNetCore.Mvc;

namespace MyApi.Controllers;

[ApiController]
[Route("[controller]")]
public class ProductController : ControllerBase
{
    [HttpGet]
    public IActionResult GetAll()
    {
        return Ok(new[] { "Keyboard", "Mouse" });
    }
}
```

> [!info] تعریف خود مایکروسافت
> **Controllerها در یک web API کلاس‌هایی هستند که از `ControllerBase` مشتق می‌شوند.**

| اتریبیوت | اثر |
| --------- | ------ |
| `[ApiController]` | رفتار API-محور را فعال می‌کند (به [[39 - ApiController Attribute]] نگاه کنید) |
| `[Route("[controller]")]` | مسیر token-محور → `/Product` برای `ProductController` |
| `[HttpGet]` | متد را به `GET` map می‌کند |

> [!tip] قرارداد نام‌گذاری مهم است
> توکن `[controller]` با نام کلاس **منهای پسوند `Controller`** جایگزین می‌شود — پس `ProductController` می‌شود `/Product`. رعایت قرارداد نام‌گذاری، routing را قابل‌پیش‌بینی نگه می‌دارد.

---

**قبلی:** [[23 - Program.cs]] · **بعدی:** [[25 - ControllerBase and Its Value]]

#rest-api/controllers
