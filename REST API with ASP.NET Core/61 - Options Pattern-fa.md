---
title: Options Pattern
lang: fa
dir: rtl
chapter: 61
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - configuration
  - options-pattern
created: 2026-12-19
---

> [!abstract] فصل ۶۱ — ASP.NET Core
> **Options pattern**: تنظیمات strongly typed به‌جای رشته‌های جادویی.

# ۶۱ — Options Pattern

## مسئله

خواندن configuration به‌صورت رشته، `configuration["Jwt:Issuer"]` را در سراسر codebase پراکنده می‌کند: بدون امنیت compile-time، بدون validation، بدون قابلیت کشف.

## الگو

```csharp
public sealed class JwtOptions
{
    public const string SectionName = "Jwt";

    public string Issuer { get; set; } = "";
    public string Audience { get; set; } = "";
    public string Key { get; set; } = "";
    public int AccessTokenMinutes { get; set; } = 15;
}
```

```json
{
  "Jwt": {
    "Issuer": "https://localhost:5001",
    "Audience": "https://localhost:5001",
    "AccessTokenMinutes": 15
  }
}
```

```csharp
builder.Services
    .AddOptions<JwtOptions>()
    .Bind(builder.Configuration.GetSection(JwtOptions.SectionName))
    .ValidateDataAnnotations()
    .Validate(o => o.Key.Length >= 32, "Jwt:Key must be at least 32 characters.")
    .ValidateOnStart();
```

## مصرف آن

```csharp
public class TokenService
{
    private readonly JwtOptions _options;
    public TokenService(IOptions<JwtOptions> options) => _options = options.Value;
}
```

| Interface | Lifetime | در runtime reload می‌شود | چه وقت استفاده کنید |
| --------- | -------- | ------------------ | -------- |
| `IOptions<T>` | Singleton | ❌ | تنظیمات ثابت در startup |
| `IOptionsSnapshot<T>` | Scoped | ✅ | تنظیمات به‌ازای هر request |
| `IOptionsMonitor<T>` | Singleton | ✅ + `OnChange` | مصرف‌کننده‌های طولانی‌عمر (background serviceها) |

## پکیج لازم

> `Microsoft.Extensions.Options.ConfigurationExtensions`

این پکیج متدهای extension `Bind(IConfiguration)` و `Configure<T>(IConfiguration)` را فراهم می‌کند.

> [!tip] `ValidateOnStart()` در production اختیاری نیست
> بدون آن، یک `Jwt:Key` غایب اولین بار که کاربر login می‌کند fail می‌شود — با آن، اپ از شروع‌کردن سر باز می‌زند، که تشخیصش بسیار آسان‌تر است.

> [!info] Options در برابر configuration مستقیم
> - **مستقیم** (`IConfiguration["..."]`) — سریع و درهم، برای یک مقدار تکی در `Program.cs` خوب.
> - **Options** — پیش‌فرض برای هر چیزی که یک service مصرف می‌کند. به [[60 - Configuration]] نگاه کنید.

---

**قبلی:** [[60 - Configuration]] · **بعدی:** [[62 - launchSettings.json]]

#rest-api/configuration
