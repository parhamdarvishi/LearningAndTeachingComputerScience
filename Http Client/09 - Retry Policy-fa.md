---
title: Retry Policy
lang: fa
dir: rtl
chapter: 9
section: Resiliency
tags:
  - http-client
  - retry
  - exponential-backoff
  - jitter
  - idempotency
  - polly
created: 2026-11-15
---

> [!abstract] فصل ۰۹ — Resiliency
> یک **retry policy** یک عملیات شکست‌خورده را وقتی به **خطای گذرا** می‌خورد، به‌طور خودکار دوباره اجرا می‌کند — با قواعدی که تعریف می‌کنید: بی‌درنگ، پس از یک تأخیر ثابت، با **exponential backoff**، و با **jitter** تا خیلی از clientها هم‌قافیه retry نکنند.

# ۰۹ — Retry Policy

> [!quote] از منبع
> یک **retry policy** یک عملیات شکست‌خورده (مثل یک API call) را وقتی با **خطاهای گذرا** روبه‌رو می‌شود به‌طور خودکار دوباره اجرا می‌کند، مثل:
> - بدکاری‌های شبکه (timeoutها، hiccupهای DNS، اتصال‌های قطع‌شده)؛
> - پاسخ‌های `HTTP 5xx` از سرور؛
> - `HTTP 408` (Request Timeout).
>
> به‌جای شکست بی‌درنگ، call طبق قواعدی که تعریف می‌کنید retry می‌شود.

## استراتژی‌های retry

> [!info] از منبع: *چند مفهوم دربارهٔ retry*
> - **Simple Retry**
> - **Retry with Delay**
> - **Exponential Backoff**
> - **Retry with Jitter**

| استراتژی | تأخیرها برای ۳ retry | خوب برای | ریسک |
| -------- | -------------------- | -------- | ---- |
| **Simple retry** | ۰ ثانیه · ۰ ثانیه · ۰ ثانیه | یک hiccup در حافظه | کوبیدن سرور در حال تلاش |
| **Retry with delay** (ثابت) | ۱ ثانیه · ۱ ثانیه · ۱ ثانیه | APIهای rate-limited، زمان بازیابی معلوم | **thundering herd** — همهٔ clientها با هم retry می‌کنند |
| **Exponential backoff** | ۱ ثانیه · ۲ ثانیه · ۴ ثانیه | بیشتر خطاهای شبکه / `5xx` | انتظار کل طولانی؛ همچنان هم‌گام |
| **Exponential + jitter** | تصادفی | **پیش‌فرض production** | هیچ ریسک معناداری — بار پخش می‌شود |

> [!example] فرمول‌ها
> ```text
>   fixed        delay(n) = d
>   exponential  delay(n) = base × factor^(n-1)         base = 1 s, factor = 2
>   jitter       delay(n) = random(0 … exponential(n))   full jitter
> ```
> ```csharp
> public static IEnumerable<TimeSpan> Exponential(int retries, double baseSeconds = 1, double factor = 2)
> {
>     for (var attempt = 1; attempt <= retries; attempt++)
>         yield return TimeSpan.FromSeconds(baseSeconds * Math.Pow(factor, attempt - 1));
> }
>
> public static IEnumerable<TimeSpan> ExponentialWithJitter(int retries, double baseSeconds = 1, double factor = 2)
> {
>     foreach (var delay in Exponential(retries, baseSeconds, factor))
>         yield return TimeSpan.FromSeconds(Random.Shared.NextDouble() * delay.TotalSeconds);
> }
> ```

> [!info] چرا jitter مهم است — thundering herd
> ```text
>   without jitter                     with jitter
>   ──────────────                     ───────────
>   t=1s  ███████████  (1000 calls)    t≈1s  ██ █  ███ █   ██ ██ █
>   t=2s  ███████████                  t≈2s  █  ██ █  ███   █ ██ █
>   t=4s  ███████████                  t≈4s  ███  █ █   ██ █  ██
>         ↑ a spike the server cannot   ↑ the same load, spread out
>           survive right after a blip
> ```

## از منبع: ملاحظاتی دربارهٔ فراخوانی

> [!important] تعداد retry
> **آن را خیلی بالا نگذارید** — می‌تواند **تأخیرهای طولانی ایجاد کند یا سرور را overload کند**. سه تلاش یک سقف رایج است؛ بیش از آن به یک background job تعلق دارد، نه به یک request کاربرمحور.

> [!important] فاصلهٔ retry
> **exponential backoff با jitter بهترین است.** به dependency زمان بازیابی می‌دهد و از retry stormهای هم‌گام جلوگیری می‌کند.

> [!important] Idempotency
> **فقط عملیات امن را retry کنید** (`GET`، بعضی `PUT`) — **از retry کردن `POST` بپرهیزید مگر idempotent باشد**. retry کردن یک `POST /payments` غیر-idempotent می‌تواند مشتری را دو بار شارژ کند. آن را با یک **idempotency key** که در یک header فرستاده می‌شود امن کنید:
> ```text
>   POST /orders
>   Idempotency-Key: 5f1c…   ← the server returns the first result for a repeated key
> ```

> [!important] Observability
> **همیشه retryها را log کنید** تا بدانید چه وقت مسائلی رخ می‌دهند — یک call retry‌شده یک **هشدار زودهنگام** است: dependency سالم نیست. شمارهٔ تلاش، تأخیر، کد وضعیت و correlation id را log کنید ([[07 - Correlation in HTTP Requests]]).


## پیاده‌سازی آن

> [!success] پیش‌فرض مدرن — یک خط
> ```csharp
> builder.Services
>     .AddHttpClient<ProductService>(c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddStandardResilienceHandler();   // retries + exponential backoff & jitter + timeouts + breaker
> ```

> [!example] تنظیم جعبهٔ retry
> ```csharp
> builder.Services
>     .AddHttpClient<ProductService>(c => c.BaseAddress = new Uri("https://api.restful-api.dev"))
>     .AddStandardResilienceHandler(options =>
>     {
>         options.Retry.MaxRetryAttempts = 4;
>         options.Retry.BackoffType = DelayBackoffType.Exponential;
>         options.Retry.UseJitter = true;
>         options.Retry.Delay = TimeSpan.FromMilliseconds(500);
>     });
> ```

> [!example] Polly (کلاسیک)
> ```csharp
> services.AddHttpClient("restful")
>     .AddPolicyHandler(HttpPolicyExtensions
>         .HandleTransientHttpError()                       // 5xx · 408 · HttpRequestException
>         .WaitAndRetryAsync(
>             retryCount: 3,
>             sleepDurationProvider: attempt =>
>                 TimeSpan.FromSeconds(Math.Pow(2, attempt))
>                 + TimeSpan.FromMilliseconds(Random.Shared.Next(0, 250))));
> ```

> [!warning] بودجه را صادق نگه دارید
> با `3 retries × 10 s attempt timeout` یک کاربر می‌تواند **۴۰ ثانیه** برای یک call منطقی واحد منتظر بماند که باید در ۱۰ ثانیه شکست می‌خورد. یک timeout **کل** (`TotalRequestTimeout`) کمتر از صبر caller تعیین کنید، و تعداد retry را درون آن جا دهید.

> [!tip] تصمیم retry
> | وضعیت | Retry؟ |
> | --------- | ------ |
> | `GET` + `503` / timeout | ✅ ۳ تلاش، exponential + jitter |
> | `PUT` با کل resource (idempotent) | ✅ |
> | `POST` **با** idempotency key | ✅ |
> | `POST` **بدون** idempotency key | ❌ |
> | `4xx` غیر از `408` / `429` | ❌ |
> | dependency در وضعیت **circuit-open** | ❌ — fail fast ([[10 - Circuit Breaker Pattern]]) |

---

**قبلی:** [[08 - Resiliency in API Calls]] · **فهرست:** [[00 - Index]] · **بعدی:** [[10 - Circuit Breaker Pattern]]

#http-client/resiliency
