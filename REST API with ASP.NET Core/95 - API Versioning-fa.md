---
title: API Versioning
lang: fa
dir: rtl
chapter: 95
section: API Design
tags:
  - rest-api
  - aspnet-core
  - versioning
created: 2026-12-19
---

> [!abstract] فصل ۹۵ — API Design
> چرا APIها به version نیاز دارند، و سه راه برای نمایش version **در URL یا headerها**.

# ۹۵ — API Versioning

## نصب پکیج‌ها

```powershell
dotnet add package Asp.Versioning.Mvc
dotnet add package Asp.Versioning.Mvc.ApiExplorer
```

## version را کجا بگذاریم

> **نمایش در URL:**

| راهکار | مثال |
| -------- | ------- |
| **URL versioning** | `https://localhost:5001/api/v1/workouts` |
| **Header versioning** | `https://localhost:5001/api/workouts -H 'X-Api-Version: 1'` |
| **Query parameter versioning** | `https://localhost:5001/api/workouts?api-version=1` |

> **ثبت version در منبع بیرونی**

## پیکربندی

```csharp
builder.Services
    .AddApiVersioning(options =>
    {
        options.DefaultApiVersion = new ApiVersion(1, 0);
        options.AssumeDefaultVersionWhenUnspecified = true;
        options.ReportApiVersions = true;
        options.ApiVersionReader = ApiVersionReader.Combine(
            new UrlSegmentApiVersionReader(),
            new HeaderApiVersionReader("X-Api-Version"),
            new QueryStringApiVersionReader("api-version"));
    })
    .AddApiExplorer(options =>
    {
        options.GroupNameFormat = "'v'VVV";
        options.SubstituteApiVersionInUrl = true;
    });
```

```csharp
[ApiController]
[ApiVersion("1.0")]
[Route("api/v{version:apiVersion}/[controller]")]
public class WorkoutsController : ControllerBase
{
    [HttpGet]
    public IActionResult Get() => Ok();
}
```

## چه زمانی bump نسخه لازم است

> **API Versioning**

| تغییر شکننده | نیاز به نسخهٔ جدید؟ |
| --------------- | :---------------------: |
| **حذف یا تغییر نام APIها یا پارامترهای API** | ✅ بله |
| **تغییر رفتار APIهای موجود** | ✅ بله |
| **تغییر contract پاسخ API** | ✅ بله |
| **تغییر کدهای خطای API** | ✅ بله |
| افزودن یک field اختیاری جدید | ❌ نه |
| افزودن یک endpoint جدید | ❌ نه |

> مرجع: [`https://dev.to/roelvs/comprehensive-guide-to-api-versioning-in-net-8-1i9j`](https://dev.to/roelvs/comprehensive-guide-to-api-versioning-in-net-8-1i9j)

## کدام استراتژی؟

| استراتژی | مزیت‌ها | معایب |
| -------- | ---- | ---- |
| **URL segment** (`/v1/`) | قابل‌مشاهده، cacheپذیر، routing آسان | URL churn |
| **Header** (`X-Api-Version`) | URLهای تمیز | نامرئی؛ تست در مرورگر سخت‌تر |
| **Query string** | تست دستی آسان | کلیدهای cache را آلوده می‌کند |

> [!tip] URL versioning پیش‌فرض عمل‌گرایانه است
> صریح است، از هر proxy و cache عبور می‌کند، و به پیکربندی client نیازی ندارد. پشتیبانی header را به‌عنوان یک جایگزین **سازگار** برای clientهایی که نمی‌توانند URL را عوض کنند اضافه کنید.

> [!warning] بی‌صدا version نکنید
> تغییر رفتار بدون bump کردن version، رایج‌ترین راه شکستن integrationهاست. version را بخشی از **contract** بدانید (به [[01 - What is an API]] نگاه کنید).

---

**قبلی:** [[94 - AutoMapper]] · **بعدی:** [[96 - Health Checks]]

#rest-api/versioning
