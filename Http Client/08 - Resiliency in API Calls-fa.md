---
title: Resiliency در API Callها
lang: fa
dir: rtl
chapter: 8
section: Resiliency
tags:
  - http-client
  - resiliency
  - transient-failures
  - polly
  - timeout
created: 2026-11-15
---

> [!abstract] فصل ۰۸ — Resiliency
> **Resiliency** در API callهای .NET یعنی برنامه را **تحمل‌کنندهٔ خطاهای گذرا** کردن، در حالی که از retryهای غیرلازم یا شکست‌های آبشاری پرهیز می‌کنیم.

# ۰۸ — Resiliency در API Callها

> [!quote] از منبع
> ساختن **resiliency در API callهای .NET** عموماً یعنی برنامه‌تان را نسبت به خطاهای گذرا (مثل timeoutهای شبکه، اتصال‌های قطع‌شده، throttling یا hiccupهای سرور) تحمل‌کننده‌تر کنید، در حالی که از retryهای غیرلازم یا شکست‌های آبشاری پرهیز می‌کنید.

> [!info] در این فصل منبع: Refit هم هست
> مطالب اصلی معرفی **Refit** را میان مباحث lifetime و resiliency جا می‌دهد. بخش «Refit» در انتهای این یادداشت را ببینید.

## خطاهای گذرا در برابر دائمی

| خطا | گذرا؟ | واکنش درست |
| ------- | :--------: | ---------------- |
| hiccup DNS، اتصال قطع‌شده، timeout | ✅ | retry (بعد از یک تأخیر) |
| `HTTP 500`، `502`، `503`، `504` | ✅ (معمولاً) | retry با backoff |
| `HTTP 408 Request Timeout`، `429 Too Many Requests` | ✅ | retry بعد از تأخیر `Retry-After` |
| `HTTP 400`، `401`، `403`، `404`، `422` | ❌ | **retry نکنید** — request را درست کنید |
| `HTTP 409 Conflict`، `412 Precondition Failed` | ❌ | کورکورانه retry نکنید — reload کنید، دوباره اعمال کنید |
| downstream **کاملاً از کار افتاده** | ❌ (retry بدترش می‌کند) | **fail fast** — circuit breaker ([[10 - Circuit Breaker Pattern]]) |

> [!danger] retry کردن یک خطای غیر-گذرا آن را چند برابر می‌کند
> یک `400` که سه بار retry شود چهار call بد و چهار entry log می‌سازد، و خطای واقعی را ثانیه‌ها به تأخیر می‌اندازد. سرویسی که **از قبل overload شده** و از هر caller retry می‌گیرد، فرو می‌ریزد — این یک **retry storm** است، و نقطهٔ مقابل resiliency است.

## بلوک‌های سازنده

| الگو | به چه پرسشی پاسخ می‌دهد | کجا |
| ------- | ------------------- | ----- |
| **Timeout** | *چقدر حاضر به انتظارم؟* | `HttpClient.Timeout` · `TotalRequestTimeout` |
| **Retry** | *ارزشش را دارد دوباره تلاش کنم؟* | [[09 - Retry Policy]] |
| **Circuit breaker** | *آیا باید صدا زدن یک dependency شکسته را متوقف کنم؟* | [[10 - Circuit Breaker Pattern]] |
| **Fallback** | *به‌جای یک خطا چه چیزی می‌توانم سرو کنم؟* | مقدار cache‌شده / پیش‌فرض |
| **Correlation** | *این خط log دربارهٔ کدام request است؟* | [[07 - Correlation in HTTP Requests]] |

> [!tip] ترتیب مهم است
> ```text
>   caller
>     │
>     ▼
>   [ total timeout ]        ← outer: caps everything below
>     │
>     ▼
>   [ retry ]                ← retries the whole attempt
>     │
>     ▼
>   [ circuit breaker ]      ← stops calling a failing dependency
>     │
>     ▼
>   [ attempt timeout ]      ← one try must not hang forever
>     │
>     ▼
>   HttpClient ──► network
> ```
> circuit breaker **درون** retry می‌نشیند تا یک حلقهٔ retry نتواند dependencyای را که breaker از قبل مرده اعلام کرده، بکوبد.

## پیاده‌سازی در .NET

> [!success] `Microsoft.Extensions.Http.Resilience` — پیش‌فرض مدرن
> ```csharp
> builder.Services
>     .AddHttpClient<ProductService>(c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddStandardResilienceHandler();   // retry · timeout · circuit breaker · total timeout
> ```
> pipeline استاندارد یک **پیش‌فرض معقول** است؛ در دو یادداشت بعدی به ازای هر جعبه تنظیم می‌شود.

> [!info] `Polly` — بلوک سازندهٔ کلاسیک
> `Polly` policyها را ترکیب می‌کند (`retry`، `circuit-breaker`، `timeout`، `fallback`، `bulkhead`) و با `.AddPolicyHandler(…)` از `Microsoft.Extensions.Http.Polly` روی یک client ثبت می‌شود. همانی است که codebaseهای قدیمی‌تر استفاده می‌کنند، و همچنان کاملاً معتبر است.

> [!note] نمونهٔ قدیمی‌تر، همچنان در مقاله‌ها دیده می‌شود
> ```csharp
> // Microsoft.Extensions.Http.Polly
> builder.Services.AddHttpClient("restful")
>     .AddTransientHttpErrorPolicy(p => p.WaitAndRetryAsync(
>         3, attempt => TimeSpan.FromSeconds(Math.Pow(2, attempt))));
> ```
> `AddTransientHttpErrorPolicy` به `5xx`، `408` و `HttpRequestException` رسیدگی می‌کند — یک wrapper راحت روی `HttpPolicyExtensions.HandleTransientHttpError()` است.

## Refit — یک REST client type-safe

> [!quote] از منبع
> **Refit** یک **کتابخانهٔ REST خودکار و type-safe برای .NET** است. به‌شدت از کتابخانهٔ Retrofit از Square الهام گرفته؛ Refit API REST شما را به یک **interface زنده** تبدیل می‌کند.
> *مرجع:* `https://medium.com/net-core/using-refit-in-net-0843bb19998` *(OCR URL را شکسته و یک `7` اضافی به آن چسبانده بود)*

> [!example] API را به‌شکل یک interface اعلام کنید
> ```csharp
> public interface IRestfulApi
> {
>     [Get("/objects")]
>     Task<List<Product>> GetProductsAsync(CancellationToken ct = default);
>
>     [Get("/objects/{id}")]
>     Task<Product> GetProductAsync(string id, CancellationToken ct = default);
> }
> ```
> ```csharp
> builder.Services
>     .AddRefitClient<IRestfulApi>()                                    // Refit.HttpClientFactory
>     .ConfigureHttpClient(c => c.BaseAddress = new Uri("https://api.restful-api.dev"));
> ```
> `GetProductsAsync()` در زمان اجرا تولید می‌شود؛ در زیر **یک call عادی `HttpClient`** است، پس **هر resiliency handler بالا روی clientهای Refit هم اعمال می‌شود**:
> ```csharp
> builder.Services
>     .AddRefitClient<IRestfulApi>()
>     .ConfigureHttpClient(c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddStandardResilienceHandler();
> ```

> [!warning] Refit و error handling
> Refit برای کدهای وضعیت غیرموفق `ApiException` می‌اندازد. برای endpointهایی که «این ممکن است به‌درستی 404 باشد»، به‌جای `T` مقدار `IApiResponse<T>` / `ApiResponse<T>` برگردانید و `IsSuccessStatusCode` را بررسی کنید — به‌طور پیش‌فرض هر call را در `try / catch` نپیچید.

---

**قبلی:** [[07 - Correlation in HTTP Requests]] · **فهرست:** [[00 - Index]] · **بعدی:** [[09 - Retry Policy]]

#http-client/resiliency
