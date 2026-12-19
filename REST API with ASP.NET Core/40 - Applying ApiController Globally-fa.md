---
title: اعمال ApiController به‌صورت Global
lang: fa
dir: rtl
chapter: 40
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - controllers
  - attributes
created: 2026-12-19
---

> [!abstract] فصل ۴۰ — Controllerها
> آیا راهی هست که از افزودن attribute `ApiController` به هر controller پرهیز کنیم؟ **بله — دو راه.**

# ۴۰ — اعمال ApiController به‌صورت Global

## راه ۱ — یک کلاس پایهٔ controller

> یک کلاس `Controller` بسازید، `[ApiController]` به آن اضافه کنید، و در کلاس‌های دیگر از آن ارث ببرید.

```csharp
using Microsoft.AspNetCore.Mvc;

namespace MyApi.Controllers;

[ApiController]
public abstract class ApiControllerBase : ControllerBase
{
}
```

```csharp
[Route("api/[controller]")]
public class ProductsController : ApiControllerBase
{
    [HttpGet]
    public IActionResult GetAll() => Ok(Array.Empty<string>());
}
```

## راه ۲ — اتریبیوت سطح Assembly

> با افزودن کد زیر به `Program.cs`، اتریبیوت `ApiController` را به **همهٔ controllerهای assembly** اضافه کنید:

```csharp
[assembly: ApiController]

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
// ...
```

## مقایسه

| جنبه | کلاس پایه | `[assembly: ApiController]` |
| ------ | ---------- | --------------------------- |
| خطوط برای نوشتن | یک کلاس + ارث‌بری | **یک خط** |
| اعمال خودکار به controllerهای جدید | ✅ | ✅ |
| کار با controllerهایی که باید از پایهٔ دیگری ارث ببرند | ❌ (ارث‌بری تکی C#) | ✅ |
| کجا تنظیم را پیدا کنیم | به‌ازای هر controller | `Program.cs` (مخفی) |

> [!warning] `[assembly: ...]` باید بالای فایل باشد
> اتریبیوت‌های assembly باید **پیش از هر اعلان namespace/type** بیایند — پس قرار دادن آن‌ها در `Program.cs` پیش از top-level statementها انتخاب idiomatic است.

> [!tip] راه ۲ را ترجیح دهید
> اتریبیوت assembly **global، صریح و ارزان** است. از کلاس پایه فقط وقتی استفاده کنید که helperهای مشترک بین controllerها هم می‌خواهید.

---

**قبلی:** [[39 - ApiController Attribute]] · **بعدی:** [[41 - Attribute Routing]]

#rest-api/attributes
