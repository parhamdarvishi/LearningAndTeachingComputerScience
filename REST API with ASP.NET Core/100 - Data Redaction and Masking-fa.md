---
title: Data Redaction و Masking
lang: fa
dir: rtl
chapter: 100
section: Security
tags:
  - rest-api
  - aspnet-core
  - security
  - privacy
  - data-redaction
created: 2026-12-19
---

> [!abstract] فصل ۱۰۰ — Security
> پنهان‌کردن مقدارهای حساس در logها، پاسخ‌ها و telemetry — و این‌که چطور با **encryption** و **masking** تفاوت دارد.

# ۱۰۰ — Data Redaction و Masking

## سه تکنیک متفاوت

| تکنیک | برگشت‌پذیر؟ | هدف |
| --------- | :---------: | ------- |
| **Encryption** | ✅ با کلید | محافظت از داده در rest / in transit |
| **Data Masking** | ⚠️ گاهی | جایگزینی مقدارهای واقعی با fake/تصادفی |
| **Redaction** | ❌ **برای همیشه** | حذف دادهٔ حساس از یک کپی مشخص |

## Redaction در برابر encryption

> **تفاوت با encryption:** با encryption، داده به شکلی ناخوانا تبدیل می‌شود، اما **با کلید می‌توان به حالت اصلی‌اش برگرداند**. با **redaction**، دادهٔ حساس **برای همیشه و برگشت‌ناپذیر از آن کپی مشخص حذف می‌شود**.

## Redaction در برابر data masking

> **تفاوت با data masking:** data masking یک **مفهوم گسترده‌تر** است، و redaction **یکی از روش‌های آن** است. Data masking می‌تواند شامل **جایگزینی داده با کاراکترهای تصادفی یا بی‌معنا** باشد، در حالی که redaction معمولاً یعنی **کاملاً حذف و «سیاه‌کردن»** آن بخش از داده.

```text
Original        : 4111 1111 1111 1234
Encrypted       : x9F2kL0pQ...                (reversible with key)
Masked          : **** **** **** 1234         (replacement pattern)
Redacted (logs) : [REDACTED]                  (gone forever)
```

## Redact کردن در logهای ASP.NET Core

```csharp
public static class Redactor
{
    private static readonly string[] SensitiveKeys =
        { "password", "token", "authorization", "cookie", "secret" };

    public static string Redact(string key, string? value)
        => SensitiveKeys.Any(k => key.Contains(k, StringComparison.OrdinalIgnoreCase))
            ? "[REDACTED]"
            : value ?? string.Empty;
}
```

```csharp
app.Use(async (context, next) =>
{
    var authorization = context.Request.Headers.Authorization.ToString();
    Log.Information("Auth header: {AuthHeader}",
        string.IsNullOrEmpty(authorization) ? "(none)" : "[REDACTED]");

    await next();
});
```

## Redact کردن در پاسخ‌ها

```csharp
public sealed class UserDto
{
    public string Email { get; init; } = "";
    public string NationalId => "***";
}
```

## کجا اعمال کنیم

| مکان | ریسک اگر redact نشود |
| -------- | -------------------- |
| **Logها** | credentialها و PII ماه‌ها ذخیره شده |
| **پاسخ‌های خطا** | مسیرهای داخلی، SQL، connection stringها |
| **Telemetry / traceها** | tokenهای صادرشده به یک backend third-party |
| **Test fixtureها** | دادهٔ واقعی مشتری کامیت‌شده در git |

> [!danger] Redaction باید **پیش از** خروج داده از process اتفاق بیفتد
> پاک‌سازی در مرحلهٔ log-collector خیلی دیر است — مقدار حساس از قبل از شبکه گذشته و ممکن است در بافر transport نگه داشته شده باشد.

> [!tip] allow-list را ترجیح دهید
> لاگ کردن یک مجموعهٔ صریح از فیلدهای شناخته‌شده-امن، ممیزی‌اش بسیار آسان‌تر از یک deny-list از نام فیلدهایی است که باید مرتب به‌روز کنید.

---

**قبلی:** [[99 - Migrations]] · **فهرست:** [[00 - Index]]

#rest-api/redaction
