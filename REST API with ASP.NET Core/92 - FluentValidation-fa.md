---
title: FluentValidation
lang: fa
dir: rtl
chapter: 92
section: Validation
tags:
  - rest-api
  - aspnet-core
  - validation
  - fluentvalidation
created: 2026-12-19
---

> [!abstract] فصل ۹۲ — Validation
> نصب و سیم‌کشی **FluentValidation** در یک API ASP.NET Core.

# ۹۲ — FluentValidation

## نصب

> پکیج **`FluentValidation.AspNetCore`** را نصب کنید

```powershell
dotnet add package FluentValidation.AspNetCore
```

## ساخت یک validator

> حالا می‌توانیم **Validatorها** داشته باشیم → `xValidator : AbstractValidator<x>`

```csharp
public class CreateProductValidator : AbstractValidator<CreateProductDto>
{
    public CreateProductValidator()
    {
        RuleFor(x => x.Name)
            .NotEmpty().WithMessage("Name is required.")
            .MaximumLength(200);

        RuleFor(x => x.Price)
            .GreaterThan(0).WithMessage("Price must be greater than zero.");

        RuleFor(x => x.Sku)
            .Matches("^[A-Z]{3}-\\d{4}$").WithMessage("SKU must look like ABC-1234.");
    }
}
```

## افزودن ارجاع به `Program.cs`

```csharp
builder.Services.AddFluentValidationAutoValidation();
builder.Services.AddFluentValidationClientsideAdapters();
builder.Services.AddValidatorsFromAssemblyContaining<Program>();
```

## چه چیزی هنگام شکست رخ می‌دهد

pipeline `[ApiController]` مقدار **`400`** را با payload استاندارد validation برمی‌گرداند:

```json
{
  "type": "https://tools.ietf.org/html/rfc7231#section-6.5.1",
  "title": "One or more validation errors occurred.",
  "status": 400,
  "errors": {
    "Name": ["Name is required."],
    "Sku":  ["SKU must look like ABC-1234."]
  }
}
```

| ثبت | اثر |
| ------------ | ------ |
| `AddFluentValidationAutoValidation()` | validatorها را حین model binding اجرا می‌کند |
| `AddFluentValidationClientsideAdapters()` | آداپتورهای jQuery unobtrusive (viewهای MVC) |
| `AddValidatorsFromAssemblyContaining<Program>()` | همهٔ validatorها را scan و ثبت می‌کند |

> [!tip] validatorها در لایهٔ application
> validatorها کنار **command/DTO**ی که محافظت می‌کنند قرار می‌گیرند. اجرای آن‌ها در model binding سریع‌ترین `400` را می‌دهد، و چون کلاس‌های ساده‌ای هستند می‌توان آن‌ها را **دستی** هم از یک pipeline behaviour مربوط به MediatR صدا زد.

> [!warning] قواعد async به validation async نیاز دارند
> `.MustAsync(...)` به pipeline validation async نیاز دارد؛ اگر فعال نباشد، آن قواعد بی‌صدا skip می‌شوند. با یک تستِ شکست‌خورده تأیید کنید.

> [!info] همچنین ببینید
> [[91 - Packages for Validation]] · [[93 - IValidatableObject]]

---

**قبلی:** [[91 - Packages for Validation]] · **بعدی:** [[93 - IValidatableObject]]

#rest-api/validation
