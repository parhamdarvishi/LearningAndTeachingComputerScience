---
title: Circuit Breaker Pattern
lang: fa
dir: rtl
chapter: 10
section: Resiliency
tags:
  - http-client
  - circuit-breaker
  - resiliency
  - polly
  - fallback
created: 2026-11-15
---

> [!abstract] فصل ۱۰ — Resiliency
> **Circuit Breaker Pattern** سیستم شما را از **صدا زدن مکرر یک API شکست‌خورده یا بی‌پاسخ** محافظت می‌کند — وقتی dependency شکسته است سریع شکست می‌خورد، سپس پس از یک cooldown دوباره probe می‌کند.

# ۱۰ — Circuit Breaker Pattern

> [!quote] از منبع
> **Circuit Breaker Pattern** یک استراتژی resiliency است که سیستم شما را از صدا زدن مکرر یک **API شکست‌خورده یا بی‌پاسخ** محافظت می‌کند.

## چرا retry تنها کافی نیست

> [!warning] وضعیتی که retry نمی‌تواند درست کند
> Retry فرض می‌کند که شکست **موقتی** است. اگر dependency **دقایقی از کار افتاده**، هر retry کار هدر است: threadها بلاک می‌شوند، queueها رشد می‌کنند، تأخیر request منفجر می‌شود — و سرویس شکست‌خورده حتی ترافیک *بیشتری* می‌گیرد وقتی دارد تلاش می‌کند بازیابی شود. نتیجه یک **cascading failure** است.

> [!info] قیاس الکتریکی
> یک circuit breaker واقعی وقتی جریان خیلی بالاست می‌پرد، مدار را قطع می‌کند تا سیم‌کشی نسوزد. بعد از مدتی می‌روید و آن را دوباره روشن می‌کنید — اگر خطا رفته، همه چیز کار می‌کند؛ اگر نه، بی‌درنگ دوباره می‌پرد. pattern دقیقاً همین است.

## سه state

```text
                   failures exceed the threshold
        ┌──────────────┐  ───────────────────────►  ┌──────────────┐
        │    CLOSED    │                            │     OPEN     │
        │  (normal)    │                            │  (fast-fail) │
        │ calls pass   │                            │ reject all   │
        └──────▲───────┘                            └──────┬───────┘
               │  trial call succeeds                      │ after break duration
        ┌──────┴───────┐                                   │
        │  HALF-OPEN   │◄──────────────────────────────────┘
        │   (probe)    │   trial call fails  ──────────►  back to OPEN
        └──────────────┘
```

| state | رفتار | caller چه می‌بیند |
| ----- | --------- | -------------------- |
| **Closed** | callها عادی جریان دارند؛ شکست‌ها **شمرده می‌شوند** | پاسخ واقعی (یا خطای واقعی) |
| **Open** | callها **بی‌درنگ** رد می‌شوند — بدون call شبکه | `BrokenCircuitException` (Polly) — در milliseconds |
| **Half-open** | **یک** call آزمایشی مجاز است | تأخیر عادی برای probe، fast-fail برای بقیه |

> [!important] چه چیزی breaker را می‌پَراند
> - یک **نسبت شکست** روی یک **پنجرهٔ نمونه‌برداری** (`FailureRatio ≥ 0.5` در ۳۰ ثانیه، با حداقل N call) — مدل Polly / `Microsoft.Extensions.Http.Resilience`؛
> - یا یک **شمارش شکست‌های پشت‌سرهم** — مدل کلاسیک `.CircuitBreakerAsync(handledEventsAllowedBeforeBreaking, durationOfBreak)` در Polly v7.

## مزایا

> [!success] از منبع
> - **Fast failure** → منتظر ماندن برای requestهای محکوم‌به‌شکست نیست.
> - **System stability** → از تخلیهٔ منابع جلوگیری می‌کند.
> - **Self-healing** → پس از cooldown دوباره تلاش می‌کند.
> - **Fallback integration** → به‌جای خطا، دادهٔ cache‌شده/پیش‌فرض سرو می‌کند.

| مزیت | مکانیزم |
| ------- | --------- |
| **Fast failure** | یک circuit باز در **µs** برمی‌گردد به‌جای انتظار برای یک timeout |
| **System stability** | threadها، اتصال‌ها و حافظه توسط callهای بی‌امید نگه داشته نمی‌شوند |
| **Self-healing** | probe نصفه‌باز خودکار آن را برمی‌گرداند — بدون نیاز به اپراتور |
| **Fallback** | exception یک *نقطهٔ تصمیم* است: cache، پیش‌فرض یا صفحهٔ degraded سرو کنید |

## پیاده‌سازی آن

> [!info] breaker کجا تعلق دارد
> درون retry، بیرون از timeout — دیاگرام ترتیب در [[08 - Resiliency in API Calls]] را ببینید. یک breaker که *بیرونِ* retryها پیچیده شده، یک request واحد کاربر را (1 + retries) شکست می‌شمارد.


> [!success] داخلی — `AddStandardResilienceHandler`
> ```csharp
> builder.Services
>     .AddHttpClient<ProductService>(c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddStandardResilienceHandler(options =>
>     {
>         options.CircuitBreaker.FailureRatio = 0.5;                        // trip at 50 % failures
>         options.CircuitBreaker.MinimumThroughput = 10;                    // …after at least 10 calls
>         options.CircuitBreaker.SamplingDuration = TimeSpan.FromSeconds(30);
>         options.CircuitBreaker.BreakDuration = TimeSpan.FromSeconds(15);  // stay open 15 s
>     });
> ```

> [!example] pipeline سفارشی — retry + breaker، به‌طور صریح
> ```csharp
> builder.Services
>     .AddHttpClient("restful", c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddResilienceHandler("my-pipeline", pipeline =>
>     {
>         pipeline.AddRetry(new HttpRetryStrategyOptions
>         {
>             MaxRetryAttempts = 4,
>             BackoffType = DelayBackoffType.Exponential,
>             UseJitter = true,
>             Delay = TimeSpan.FromMilliseconds(500)
>         });
>
>         pipeline.AddCircuitBreaker(new HttpCircuitBreakerStrategyOptions
>         {
>             FailureRatio = 0.5,
>             MinimumThroughput = 10,
>             SamplingDuration = TimeSpan.FromSeconds(30),
>             BreakDuration = TimeSpan.FromSeconds(15)
>         });
>     });
> ```
> در یک resilience pipeline، **اولین strategy اضافه‌شده** **بیرونی‌ترین** است، پس `AddRetry` بعد `AddCircuitBreaker` = *retry دور breaker را می‌پیچد* — همان ترتیبی که می‌خواهید.

> [!example] Polly v7 (کلاسیک) — `Microsoft.Extensions.Http.Polly`
> ```csharp
> var retry = HttpPolicyExtensions
>     .HandleTransientHttpError()
>     .WaitAndRetryAsync(3, attempt => TimeSpan.FromSeconds(Math.Pow(2, attempt)));
>
> var breaker = HttpPolicyExtensions
>     .HandleTransientHttpError()
>     .CircuitBreakerAsync(
>         handledEventsAllowedBeforeBreaking: 5,
>         durationOfBreak: TimeSpan.FromSeconds(30));
>
> services.AddHttpClient("restful", c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddPolicyHandler(retry)      // the LAST added handler is the OUTERMOST
>     .AddPolicyHandler(breaker);   // so: retry(breaker(http))
> ```

> [!warning] ترتیب handler نقطهٔ مقابل ترتیب pipeline است
> `AddResilienceHandler` → **اولی بیرونی‌ترین است**. `AddPolicyHandler` → **آخری بیرونی‌ترین است**. برعکس گرفتن این باعث می‌شود breaker هر retry را یک شکست جداگانه بشمارد و روی ترافیک سالم بپرد.

## Fallback — همان نکتهٔ pattern

> [!example] به‌جای صفحهٔ خطا، دادهٔ cache‌شده سرو کنید
> ```csharp
> public sealed class ProductsClient
> {
>     private readonly HttpClient _http;
>     private readonly IProductCache _cache;
>
>     public async Task<IReadOnlyList<Product>> GetAsync(CancellationToken ct)
>     {
>         try
>         {
>             var products = await _http.GetFromJsonAsync<List<Product>>("objects", ct);
>             if (products is not null) _cache.Set(products);
>             return products ?? [];
>         }
>         catch (HttpRequestException ex) when (ex.InnerException is BrokenCircuitException<HttpResponseMessage>)
>         {
>             // circuit is open → do not wait, serve what we had
>             return _cache.GetOrEmpty();
>         }
>     }
> }
> ```

> [!info] کدام exception را باید بگیرم؟
> | Stack | وقتی circuit باز است چه انداخته می‌شود |
> | ----- | --------------------------------------- |
> | `AddStandardResilienceHandler` / Polly **v8** | `HttpRequestException` که **`InnerException`** آن `BrokenCircuitException<TResult>` است |
> | `AddPolicyHandler` با Polly **v7** | `BrokenCircuitException` **مستقیماً** (غیر-generic) |
>
> مرتبط اما متفاوت: `TimeoutRejectedException` (attempt یا total timeout) — آن را هم به همین شکل مدیریت کنید، چون *«خیلی کند»* و *«به‌طور معلوم شکسته»* برای caller یک وضعیت‌اند.

## راهنمای تنظیم

> [!tip] انتخاب اعداد
> | تنظیم | خیلی کوچک | خیلی بزرگ | قاعدهٔ سرانگشتی |
> | ------- | --------- | --------- | ------------- |
> | `MinimumThroughput` | روی ۱ call بدشانس می‌پرد | دیر واکنش می‌دهد | ≥ 10–20 request در پنجره |
> | `FailureRatio` | 0.1 → نویز آن را می‌پَراند | 0.9 → وقتی می‌پرد که از قبل شکسته | **0.5** برای کاربرمحور، `0.2–0.3` برای حیاتی |
> | `SamplingDuration` | تصمیم‌های لرزان | کند در تشخیص | 30 s، یا ≥ 2× timeout |
> | `BreakDuration` | open/closed بالا-پایین می‌پرد، dependency را می‌کوبد | کاربران خیلی طولانی منتظر fallback می‌مانند | از 30 s شروع کنید، برای dependencyهای کند-بازیابی بالا ببرید |

> [!danger] استفادهٔ نادرست کلاسیک
> افزودن یک breaker **بدون fallback** و **بدون logging**. سیستم صدا زدن dependency مرده را متوقف می‌کند — درست — اما کاربر یک 500 مبهم می‌گیرد و هیچ‌کس نمی‌داند circuit باز شده. **گذار state را log کنید** (`closed → open`، `open → half-open`) به‌همراه correlation id و رویش alert بگذارید؛ یک trip در breaker یک **حادثهٔ dependency** است، نه یک خطای request.

> [!note] چطور در کل پوشه جا می‌شود
> - clientها **pool‌شده و کوتاه‌عمر** هستند → [[04 - Long-lived vs Short-lived HttpClient]] · [[05 - Port Exhaustion]]
> - **Retry** یک *hiccup* را مدیریت می‌کند؛ **breaker** یک *outage* را → [[09 - Retry Policy]]
> - هر دو به یک **correlation id** نیاز دارند تا قابل debug باشند → [[07 - Correlation in HTTP Requests]]
> - همه چیز در یک جا با `AddStandardResilienceHandler` ثبت می‌شود → [[08 - Resiliency in API Calls]]

---

**قبلی:** [[09 - Retry Policy]] · **فهرست:** [[00 - Index]]

#http-client/resiliency
