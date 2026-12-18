---
title: Service Discovery پیش از Aspire
lang: fa
dir: rtl
chapter: 15
section: Service Discovery
tags:
  - dotnet-aspire
  - service-discovery
  - configuration
  - httpclient
created: 2026-11-15
---

> [!abstract] فصل ۱۵ — Service Discovery
> تصویر «**before**»: endpointها hard-code شده در `appsettings.json`، دستی خوانده‌شده در `AddHttpClient`، و هر environment به نسخهٔ خودش نیاز دارد.

# ۱۵ — Service Discovery پیش از Aspire

## 🟫 appsettings.json

> [!quote] از اسلاید — configuration
> ```json
> {
>   "Logging": {
>     "LogLevel": {
>       "Default": "Information",
>       "Microsoft.AspNetCore": "Warning"
>     }
>   },
>   "AllowedHosts": "*",
>   "ProductEndpoint": "http://localhost:5228",
>   "ProductEndpointHttps": "https://localhost:7130"
> }
> ```

## 🟫 Program.cs

> [!quote] از اسلاید — typed client
> ```csharp
> builder.Services.AddHttpClient<ProductService>(c =>
> {
>     var url = builder.Configuration["ProductEndpoint"]
>               ?? throw new InvalidOperationException("ProductEndpoint is not set");
>
>     c.BaseAddress = new(url);
> });
> ```

## 🟫 این چه هزینه‌ای دارد

| مشکل | پیامد |
| ------- | ----------- |
| آدرس پخته‌شده در config | هر environment به مقداری متفاوت نیاز دارد، دستی |
| پورت انتخاب‌شده در `launchSettings.json` | برخورد پورت، app را بی‌صدا در runtime می‌شکند |
| scheme hard-code شده (`http` در برابر `https`) | مسائل TLS بین ماشین‌ها متفاوت است |
| مقدار گم‌شده | `InvalidOperationException` **در اولین درخواست**، نه در build |
| بدون آگاهی از سلامت | dependency مرده شبیه یک dependency کند است |
| بدون retry | یک پرش = یک درخواست ناموفق کاربر |

```text
  Web  ──"http://localhost:5228"──►  API        ← where did this URL come from?
        ^ hard-coded string                    ← who assigns the port?
                                               ← what does production use?
```

> [!warning] جفت‌شدگی پنهان
> front-end حالا پورت API را *می‌شناسد*. هر تغییری — یک container تازه، یک پورت متفاوت، یک replica دوم — باید در فایل‌های configurationی تکرار شود که **در زمان compile بررسی نمی‌شوند**.

> [!info] و به همین دلیل اسلاید بعدی این را با یک خط جایگزین می‌کند
> فصل ۱۶ `.WithReference(apiService)` به‌همراه `https+http://apiservice` را نشان می‌دهد — یک **نام**، نه یک آدرس.

---

**قبلی:** [[14 - Visual Studio Tooling for .NET Aspire]] · **بعدی:** [[16 - Service Discovery with .NET Aspire]]

#dotnet-aspire/service-discovery
