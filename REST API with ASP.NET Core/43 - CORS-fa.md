---
title: CORS
lang: fa
dir: rtl
chapter: 43
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - security
  - cors
created: 2026-12-19
---

> [!abstract] فصل ۴۳ — ASP.NET Core
> یک مکانیزم امنیتی که تعیین می‌کند **کدام دامنه‌ها می‌توانند به API شما دسترسی داشته باشند**.

# ۴۳ — CORS

## تعریف

> یک مکانیزم امنیتی که تعیین می‌کند **کدام دامنه‌ها می‌توانند به API شما دسترسی داشته باشند**.

## هدرهای پاسخ

| هدر | کنترل می‌کند |
| ------ | -------- |
| `Access-Control-Allow-Origin` | **مبدأهای (originهای)** مجاز |
| `Access-Control-Allow-Methods` | **متدهای HTTP** مجاز |
| `Access-Control-Allow-Headers` | **request headerهای** مجاز |
| `Access-Control-Allow-Credentials` | اجازهٔ **فرستادن cookie / credential** |

## پیکربندی در ASP.NET Core

```csharp
// 1. Register a policy
builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
        policy.WithOrigins("https://app.example.com")
              .WithMethods("GET", "POST", "PUT", "DELETE")
              .WithHeaders("Content-Type", "Authorization")
              .AllowCredentials());
});

// 2. Add to the pipeline — AFTER UseRouting, BEFORE UseAuthorization
app.UseCors("Frontend");
```

## جریان Preflight

```text
Browser ──► OPTIONS /api/products
            Origin: https://app.example.com
            Access-Control-Request-Method: PUT
            Access-Control-Request-Headers: authorization, content-type
Server  ──► 204 No Content
            Access-Control-Allow-Origin: https://app.example.com
            Access-Control-Allow-Methods: GET, POST, PUT, DELETE
            Access-Control-Allow-Headers: authorization, content-type
            Access-Control-Allow-Credentials: true
Browser ──► (now) PUT /api/products
```

> [!danger] هرگز `AllowAnyOrigin()` را با `AllowCredentials()` استفاده نکنید
> مرورگرها این ترکیب را **رد می‌کنند**، و ASP.NET Core `InvalidOperationException` پرتاب می‌کند. با credentials باید originهای صریح را فهرست کنید.

> [!warning] CORS یک ویژگی مرورگر است، نه امنیت سرور
> CORS از API شما در برابر `curl`، Postman یا یک فراخوانندهٔ سمت سرور **محافظت نمی‌کند**. هر endpoint را authenticate و authorize کنید — به [[51 - Identity Service (Part 1)]] نگاه کنید.

---

**قبلی:** [[42 - Before You Start a Project]] · **بعدی:** [[45 - Run, Use, Map in Middlewares]]

#rest-api/security
