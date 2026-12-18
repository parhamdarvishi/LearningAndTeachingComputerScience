---
title: Resiliency
lang: fa
dir: rtl
chapter: 8
section: Smart Defaults
tags:
  - dotnet-aspire
  - smart-defaults
  - resiliency
  - polly
created: 2026-11-15
---

> [!abstract] فصل ۰۸ — Smart Defaults
> Resilience **به‌طور پیش‌فرض** برای هر `HttpClient` روشن است — یک خط، بدون پیکربندی جداگانه به ازای هر client.

# ۰۸ — Resiliency

> [!quote] از اسلاید
> ```csharp
> builder.Services.ConfigureHttpClientDefaults(http =>
> {
>     // Turn on resilience by default
>     http.AddStandardResilienceHandler();
> });
> ```

## 🟨 `AddStandardResilienceHandler()` واقعاً چه چیزی اضافه می‌کند

| استراتژی | رفتار پیش‌فرض |
| -------- | ----------------- |
| **Rate limiter** | هم‌روندی درخواست‌ها به یک dependency را محدود می‌کند |
| **Total timeout** | ۳۰ ثانیه به ازای هر درخواست |
| **Retry** | ۳ تلاش، با exponential back-off + jitter (5xx، 408، timeoutها) |
| **Circuit breaker** | پس از عبور از یک نسبت خطا باز می‌شود، سپس سریع شکست می‌خورد |
| **Attempt timeout** | ۱۰ ثانیه به ازای هر تلاش جداگانه |

```text
request ──► [rate limiter] ──► [retry ×3] ──► [circuit breaker] ──► [attempt timeout 10s] ──► service
                                     ▲                                        │
                                     └──────────── total timeout 30s ─────────┘
```

> [!info] `ConfigureHttpClientDefaults` در برابر `AddHttpClient`
> `ConfigureHttpClientDefaults` پایپ‌لاین handler را روی **هر** `HttpClient`ی که از factory resolve می‌شود اعمال می‌کند — از جمله typed clientهایی که بعداً با `AddHttpClient<T>()` ثبت می‌شوند. به همین دلیل است که هم API service و هم front-end وب، بدون دست‌زدن به کد خودشان، resilience می‌گیرند.

## 🟨 چرا «به‌طور پیش‌فرض» مهم است

> [!quote] از اسلاید — اسلاید .NET 9
> بسته‌های resiliency جدید مبتنی بر **Polly** و **AOT**.

| قبل | بعد |
| ------ | ----- |
| هر سرویس retry را دستی می‌ساخت (یا فراموش می‌کرد) | یک خط در `ServiceDefaults`، ارث‌بری‌شده در همه‌جا |
| policyهای ناهمگام بین سرویس‌ها | یک policy، یک نقطه برای تغییر |
| پیکربندی Polly مبتنی بر reflection | بسته‌های Polly **سازگار با AOT** |

> [!tip] تنظیم، نه بازنویسی
> handler استاندارد به ازای هر client قابل پیکربندی است:
> ```csharp
> builder.Services.ConfigureHttpClientDefaults(http =>
> {
>     http.AddStandardResilienceHandler(options =>
>     {
>         options.Retry.MaxRetryAttempts = 5;
>         options.CircuitBreaker.FailureRatio = 0.2;
>     });
> });
> ```

> [!warning] Retryها مجانی نیستند
> فقط عملیات **idempotent** را retry کنید. یک `POST` که retry شود می‌تواند دو order بسازد. برای فراخوانی‌های غیر-idempotent، handler را طوری پیکربندی کنید که فقط روی خطاهای اتصال گذرا retry کند، یا یک idempotency key اضافه کنید.

---

**قبلی:** [[07 - Observability]] · **بعدی:** [[09 - Health Checks]]

#dotnet-aspire/resiliency
