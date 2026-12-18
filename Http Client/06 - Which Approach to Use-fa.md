---
title: کدام رویکرد را به کار ببریم
lang: fa
dir: rtl
chapter: 6
section: Lifetime و DNS
tags:
  - http-client
  - static-httpclient
  - pooledconnectionlifetime
  - ihttpclientfactory
  - typed-client
created: 2026-11-15
---

> [!abstract] فصل ۰۶ — Lifetime و DNS
> اسلاید تصمیم. **`static` + `PooledConnectionLifetime`** هم port exhaustion *و* هم تغییرات DNS را حل می‌کند؛ **`IHttpClientFactory`** پیکربندی را متمرکز می‌کند اما clientهای **کوتاه‌عمر** برمی‌گرداند؛ یک **typed client** قابلیت پیکربندی factory *و* یک abstraction واقعی را می‌دهد.

# ۰۶ — کدام رویکرد را به کار ببریم

> [!quote] از منبع
> - از یک **`static`** یا نمونه با **`HttpClient` + `PooledConnectionLifetime`** پیکربندی‌شده به‌عنوان singleton استفاده کنید، چون هم port exhaustion و هم ردیابی تغییرات DNS را حل می‌کند.
> - اگر می‌خواهید پیکربندی را به یک جا منتقل کنید از **`IHttpClientFactory`** استفاده کنید، اما به یاد داشته باشید که **clientها مقصودشان کوتاه‌عمر بودن است**.
> - اگر قابلیت پیکربندی **`IHttpClientFactory`** را می‌خواهید از یک **typed client** استفاده کنید. *(حرف `pS` انتهایی در یادداشت اصلی نویز OCR است)*

## سه گزینه در مقام مقایسه

| | `static` + `PooledConnectionLifetime` | `IHttpClientFactory` (named) | Typed client |
| --- | --- | --- | --- |
| **ثبت** | هیچ — یک فیلد `static readonly` | `AddHttpClient("name", …)` | `AddHttpClient<TService>(…)` |
| **port exhaustion را حل می‌کند** | ✅ | ✅ (handler pool‌شده) | ✅ (handler pool‌شده) |
| **تغییرات DNS را می‌گیرد** | ✅ از طریق `PooledConnectionLifetime` | ✅ از طریق `HandlerLifetime` (پیش‌فرض ۲ دقیقه) | ✅ از طریق `HandlerLifetime` |
| **پیکربندی در یک جا** | ❌ (درون کلاس) | ✅ | ✅ |
| **قابل‌تست / قابل fake** | ❌ جایگزینی سخت | ✅ (`IHttpClientFactory`) | ✅ بهترین — `TService` را fake کنید |
| **pipeline resiliency** | دستی (Polly دور call) | `.AddPolicyHandler(…)` | `.AddStandardResilienceHandler()` |
| **هزینه / تشریفات** | کمترین | متوسط | متوسط |
| **بهترین برای** | یک client جهانی واحد و پرترافیک | چند caller از یک API بر اساس نام | **integrationای که مالکش هستید** |

## گزینهٔ ۱ — `static` + `PooledConnectionLifetime`

```csharp
public static class ApiClient
{
    private static readonly HttpClient Shared = new(new SocketsHttpHandler
    {
        PooledConnectionLifetime = TimeSpan.FromMinutes(5),      // DNS refresh
        AutomaticDecompression = DecompressionMethods.All,
        EnableMultipleHttp2Connections = true,
        MaxConnectionsPerServer = 100
    })
    {
        Timeout = TimeSpan.FromSeconds(30)
    };
}
```

> [!success] چرا این ارزان‌ترین پاسخ درست است
> یک connection pool برای کل process → **بدون port exhaustion**. `PooledConnectionLifetime` pool را مجبور می‌کند به‌طور دوره‌ای بازسازی شود → **DNS دوباره resolve می‌شود**. بدون سیم‌کشی DI، بدون factory، بدون magic string.

> [!warning] چه چیزی را از دست می‌دهید
> کلاس سخت unit-test می‌شود (بدون seam برای fake)، پیکربندی در کد دفن است به‌جای `Program.cs`، و هر مصرف‌کننده یک `Timeout` و یک مجموعهٔ default header را به اشتراک می‌گذارد. `DefaultRequestHeaders` باید پس از شروع استفاده از client **فقط‌خواندنی** تلقی شود.

## گزینهٔ ۲ — `IHttpClientFactory` (named)

```csharp
builder.Services.AddHttpClient("restful", (sp, client) =>
{
    client.BaseAddress = new Uri("https://api.restful-api.dev");
    client.Timeout = TimeSpan.FromSeconds(10);
});
```

> [!important] «clientها مقصودشان کوتاه‌عمر بودن است»
> این را این‌طور بسنجید: **«خودِ object مربوط به HttpClient که برمی‌گردد — نه pool پشت آن»**. به ازای هر operation `CreateClient` را صدا بزنید، استفاده کنید، رهایش کنید. handler زیرش برای `HandlerLifetime` (پیش‌فرض ۲ دقیقه) زندگی می‌کند و بین همهٔ clientهای با آن نام مشترک است. ببینید [[02 - Named HttpClient]] و [[04 - Long-lived vs Short-lived HttpClient]].

## گزینهٔ ۳ — typed client

```csharp
builder.Services
    .AddHttpClient<ProductService>(c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
    .AddStandardResilienceHandler();   // retry · timeout · circuit breaker · total timeout
```

> [!success] پیش‌فرض توصیه‌شده
> هر چه factory ارائه می‌دهد را نگه می‌دارید — pooling، `HandlerLifetime`، named handlerها، `AddStandardResilienceHandler` — و کد کسب‌وکاری به `ProductService` وابسته است به‌جای `IHttpClientFactory`. ببینید [[03 - Typed HttpClient]].

## جریان تصمیم

```text
  Do you call ONE API from many places in one service?
          │
          ├── yes ──► does the class need to be unit-tested / faked?
          │                ├── yes ──► TYPED CLIENT  (AddHttpClient<TService>)
          │                └── no  ──► NAMED CLIENT  (AddHttpClient("name"))
          │
          └── no  ──► one global, hot client, no DI available?
                           └── STATIC + PooledConnectionLifetime
```

> [!danger] هرگز این‌ها
> - `new HttpClient()` به ازای هر request → port exhaustion ([[05 - Port Exhaustion]]).
> - یک `HttpClient` واحد **بدون** `PooledConnectionLifetime` در یک محیط ابری → DNS کهنه، call به instance مرده.
> - یک `static HttpClient` که `DefaultRequestHeaders` یا `BaseAddress` آن به ازای هر request تغییر می‌کند → data raceها.

---

**قبلی:** [[05 - Port Exhaustion]] · **فهرست:** [[00 - Index]] · **بعدی:** [[07 - Correlation in HTTP Requests]]

#http-client/lifetime
