---
title: Configuration
lang: fa
dir: rtl
chapter: 60
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - configuration
created: 2026-12-19
---

> [!abstract] فصل ۶۰ — ASP.NET Core
> framework پیکربندی: **جفت‌های name–value از مجموعه‌ای مرتب از providerها**.

# ۶۰ — Configuration

## تعریف

> ASP.NET Core یک **framework پیکربندی** فراهم می‌کند که تنظیمات را به‌صورت **جفت‌های name-value** از یک **مجموعهٔ مرتب از configuration providerها** می‌گیرد. providerهای پیکربندی داخلی برای منابع متنوعی موجودند، مثل **فایل‌های .json، فایل‌های .xml، environment variableها و command-line argumentها**. برای پشتیبانی از منابع دیگر، **custom configuration provider** بنویسید.

> به‌طور پیش‌فرض، اپ‌های ASP.NET Core برای خواندن از `appsettings.json`، environment variableها، command line و بیشتر پیکربندی شده‌اند.

## ترتیب providerها (آخری برنده است)

```text
1. appsettings.json
2. appsettings.{Environment}.json
3. User secrets                (Development only)
4. Environment variables
5. Command-line arguments
   ▲
   └── providerهای بعدی providerهای قبلی را override می‌کنند
```

## خواندن مقدارها

```csharp
// Flat key
var cs = builder.Configuration.GetConnectionString("Default");

// Hierarchical key with ':'
var issuer = builder.Configuration["Jwt:Issuer"];

// Strongly typed (preferred)
builder.Services.Configure<JwtOptions>(builder.Configuration.GetSection("Jwt"));
```

## خانوادهٔ IOptions

| تایپ | Lifetime | با تغییر reload می‌شود |
| ---- | -------- | ----------------- |
| `IOptions<T>` | Singleton | ❌ نه |
| `IOptionsSnapshot<T>` | Scoped | ✅ بله |
| `IOptionsMonitor<T>` | Singleton | ✅ بله (+ `OnChange`) |

## override با environment variable

```powershell
# Windows PowerShell — ':' می‌شود '__'
$env:Jwt__Issuer = "https://api.example.com"
```

> [!warning] هرگز secret را کامیت نکنید
> `appsettings.json` تحت source control است. secretها جای‌شان در **user secrets** (dev)، **environment variableها** یا یک **vault** (production) است. به [[57 - Identity Service (Part 3)]] نگاه کنید.

> [!tip] روی configuration، fail fast کنید
> ```csharp
> builder.Services.AddOptions<JwtOptions>()
>     .Bind(builder.Configuration.GetSection("Jwt"))
>     .ValidateDataAnnotations()
>     .ValidateOnStart();
> ```
> یک اپ پیکربندی‌نامناسب باید در startup crash کند، نه در اولین request.

---

**قبلی:** [[59 - Host]] · **بعدی:** [[61 - Options Pattern]] · **مرتبط:** [[62 - launchSettings.json]]

#rest-api/configuration
