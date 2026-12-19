---
title: Problem Details
lang: fa
dir: rtl
chapter: 52
section: API Design
tags:
  - rest-api
  - aspnet-core
  - error-handling
  - problem-details
created: 2026-12-19
---

> [!abstract] فصل ۵۲ — API Design
> ASP.NET Core چطور status codeها را به یک **contract خطای استاندارد** تبدیل می‌کند.

# ۵۲ — Problem Details

## رفتار

> از نسخهٔ **2.2** ASP.NET Core، استفاده از متدهای داخلی `ControllerBase` برای برگرداندن پاسخ‌های HTTP status code — مثل `Ok()` یا `BadRequest()` — **پاسخ را به‌طور خودکار به‌صورت کلاس Problem Details فرمت می‌کند**. این کار به لطف اتریبیوت **`[ApiController]`** در controllerهای ما انجام می‌شود.

## فیلدهای استاندارد

| فیلد | معنا |
| ----- | ------- |
| `type` | یک URI که نوع مشکل را شناسایی می‌کند (لینک مستندات) |
| `title` | خلاصه‌ای کوتاه و انسان‌خوان |
| `status` | کد وضعیت HTTP |
| `detail` | توضیحی انسان‌خوان مخصوص این وقوع |
| `instance` | یک URI که این وقوع مشخص را شناسایی می‌کند |
| `traceId` | correlation id که ASP.NET Core اضافه می‌کند |
| `errors` | خطاهای validation (فقط در `ValidationProblemDetails`) |

## مثال: 400 از model validation

```json
{
  "type": "https://tools.ietf.org/html/rfc7231#section-6.5.1",
  "title": "One or more validation errors occurred.",
  "status": 400,
  "errors": {
    "Name": ["The Name field is required."],
    "Price": ["The field Price must be between 0.01 and 100000."]
  },
  "traceId": "00-9f8c2a1f4b...-01"
}
```

## مثال: 500 از یک exception

```json
{
  "type": "https://tools.ietf.org/html/rfc7231#section-6.6.1",
  "title": "An error occurred while processing your request.",
  "status": 500,
  "traceId": "00-4d1e7a9c33...-01"
}
```

## ساخت دستی problem details

```csharp
return Problem(
    statusCode: StatusCodes.Status409Conflict,
    title: "Product already exists.",
    detail: $"A product with SKU {sku} already exists.");

// or, for validation:
return ValidationProblem(new ValidationProblemDetails(ModelState)
{
    Status = StatusCodes.Status422UnprocessableEntity
});
```

## فعال‌سازی به‌صورت Global

```csharp
builder.Services.AddProblemDetails();

var app = builder.Build();
app.UseExceptionHandler();
app.UseStatusCodePages();
```

> [!tip] URIهای نوع مشکل سفارشی
> یک URI `type` زیر دامنهٔ خودتان استفاده کنید (مثلاً `https://api.example.com/problems/insufficient-stock`) تا clientها بر اساس یک **شناسهٔ پایدار** تصمیم بگیرند، نه بر اساس `title` انسان‌خوان.

> [!info] RFC 9457 / 7807
> Problem Details استاندارد شده است (ابتدا RFC 7807، حالا RFC 9457). clientها با هر زبانی می‌توانند آن را یکسان parse کنند — یک برد بزرگ برای یک API عمومی.

---

**قبلی:** [[51 - Identity Service (Part 1)]] · **بعدی:** [[53 - CQRS Pattern]]

#rest-api/problem-details
