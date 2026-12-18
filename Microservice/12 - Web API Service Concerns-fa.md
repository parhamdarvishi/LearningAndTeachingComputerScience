---
title: دغدغه‌های Web API Service
lang: fa
dir: rtl
chapter: 12
section: ساختن سرویس
tags:
  - microservices
  - webapi
  - security
  - devops
  - observability
created: 2026-11-15
---

> [!abstract] فصل ۱۲ — ساختن سرویس
> هر microservice در .NET یک **Web API** است — و هر Web API همین چهار صورت‌حساب را دارد: **core infrastructure**، **security**، **operations & DevOps**، و **performance & reliability**.

# ۱۲ — دغدغه‌های Web API Service

## Core infrastructure

> [!info] Web API Service — قابلیت‌های core infrastructure
> - **API Versioning**
> - **Logging**
> - **Metrics & Monitoring**
> - **Health Checks**
> - **Dependency Injection (DI)**

| قابلیت | چرا هر سرویس به آن نیاز دارد |
| ------- | -------------------------- |
| **API versioning** | سرویس‌ها مستقلاً مستقر می‌شوند، پس consumerهای قدیم و جدید هم‌زمان وجود دارند؛ یک تغییر breaking باید یک *نسخهٔ جدید* باشد، نه یک غافلگیری |
| **Logging** | logهای ساخت‌یافته، correlated در میان سرویس‌ها — ببینید [[15 - Sharding and Correlation ID]] |
| **Metrics & monitoring** | عدد (نرخ، خطا، مدت) به‌جای حکایت؛ به dashboardها و alertها خوراک می‌دهد |
| **Health checks** | endpointهای liveness و readiness، تا orchestratorها و load balancerها فقط به instanceهای سالم route کنند |
| **Dependency injection** | composition root سرویس: یک جا که interfaceها به پیاده‌سازی‌ها bind می‌شوند |

```csharp
// Program.cs - the shape of a production Web API service
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddApiVersioning();          // 1. API versioning
builder.Services.AddHealthChecks();           // 4. health checks
builder.Services.AddProblemDetails();         // consistent error contract
builder.Services.AddOpenApi();                // 5. discoverable contract

var app = builder.Build();

app.UseExceptionHandler();                    // fail with a clear status
app.MapControllers();
app.MapHealthChecks("/health");               // liveness / readiness probe

app.Run();
```

## قابلیت‌های امنیتی

> [!info] Web API Service — قابلیت‌های امنیتی
> **Authentication**
> - JWT
> - OAuth2
> - API keys
> - external identity providers
>
> **Authorization**
> - role-based
> - policy-based access control
>
> **HTTPS enforcement & CORS** — ارتباط امن و دسترسی cross-origin کنترل‌شده.
>
> **Rate limiting / throttling** — جلوگیری از سوءاستفاده و محافظت از backend در برابر requestهای بیش‌ازحد.
>
> **Data protection & encryption** — امن‌کردن داده‌های حساس **at rest** و **in transit**.

| دغدغه | پرسشی که پاسخ می‌دهد | نکته |
| ------- | ------------------- | ---- |
| **Authentication** | *تو کی هستی؟* | tokenهای JWT / OAuth2، API keyها، IdPهای external |
| **Authorization** | *چه کاری می‌توانی بکنی؟* | roleها و policyها، به ازای هر endpoint بررسی می‌شوند |
| **HTTPS enforcement & CORS** | *از کدام کانال، از کدام origin؟* | فقط TLS؛ origin allow-list صریح |
| **Rate limiting / throttling** | *چقدر می‌توانی بفرستی؟* | quotaهای per-client — سمت runtime مربوط به [[06 - Bulkhead Pattern]] |
| **Data protection & encryption** | *چند نفر می‌توانند داده روی دیسک و روی سیم را بخوانند؟* | رمزنگاری at rest و in transit، مدیریت کلید |

> [!warning] Authentication همان authorization نیست
> یک token معتبر اثبات می‌کند caller **کیست**. هیچ‌چیز دربارهٔ endpointهای شما امن نمی‌شود تا وقتی بررسی کنید **آن هویت چه کاری اجازه دارد بکند** — و یک endpoint بدون authentication که «فقط داخلی» است، تنها یک تغییر شبکه با عمومی‌شدن فاصله دارد.

## Operational و DevOps

> [!info] Web API Service — operational و DevOps
> - **Configuration management** — از `appsettings.json`، متغیرهای محیطی، Vault، یا … استفاده کنید
> - **Dockerization** — سرویس را کانتینری کنید برای استقرار یکنواخت.
> - **CI/CD integration** — build / test / deploy را خودکار کنید.
> - **OpenAPI / Swagger** — APIها را مستند کنید برای کشف‌پذیری و تست.

| قابلیت | چرا برای یک microservice مهم است |
| ------- | --------------------------------- |
| **Configuration management** | config باید **از محیط** بیاید، چون همان image در dev، test و production اجرا می‌شود |
| **Dockerization** | image immutable = همان artifact همه‌جا (نه دیگر fiddling به ازای هر host → [[09 - System Stability Factors]]) |
| **CI/CD integration** | قابلیت استقرار مستقل فقط وقتی وجود دارد که pipeline واقعاً یک سرویس را مستقلاً deploy کند |
| **OpenAPI / Swagger** | contract همان مستندات است: consumerها بدون خواندن کد شما integrate می‌کنند |

> [!tip] اولویت config (پیش‌فرض ASP.NET Core)
> `appsettings.json` → `appsettings.{Environment}.json` → **متغیرهای محیطی** → آرگومان‌های خط فرمان. secretها باید در دو مورد آخر (یا یک vault) باشند، هرگز در JSON کامیت‌شده در git.

## Performance و reliability

> [!info] Web API Service — performance و reliability
> - **Caching** — in-memory (`MemoryCache`)، distributed (Redis)، برای کاهش latency.
> - **Retry & circuit breaker policies** — resilience با استفاده از **Polly** برای شکست‌های call خارجی.
> - **Asynchronous processing / background jobs** — Hangfire، hosted serviceها، message queueها (RabbitMQ، Kafka).

| قابلیت | چه چیزی می‌خرد | مراقب چه باش |
| ------- | ------------ | ------------- |
| **Caching** | latency کمتر، بار کمتر روی دیتابیس | کهنگی و eviction ([[10 - Steady State]]) |
| **Retry & circuit breaker (Polly)** | از خطاهای گذرا بدون دخالت دستی جان سالم به در می‌برد | retry کردن callهای غیرidempotent؛ retry بدون jitter؛ breaker بدون fallback ([[07 - Circuit Breaker]]) |
| **Async / background jobs** | کار طولانی از مسیر request خارج می‌شود؛ API سریع می‌ماند | تحویل تکراری، معنای at-least-once، انباشت queue |

```csharp
// Resilience pipeline: retry (with jitter), then a circuit breaker, then a timeout
builder.Services.AddResiliencePipeline("external-api", pipeline =>
{
    pipeline
        .AddRetry(new RetryStrategyOptions
        {
            MaxRetryAttempts = 3,
            BackoffType = DelayBackoffType.Exponential,
            UseJitter = true
        })
        .AddCircuitBreaker(new CircuitBreakerStrategyOptions
        {
            FailureRatio = 0.5,
            SamplingDuration = TimeSpan.FromSeconds(30),
            MinimumThroughput = 10,
            BreakDuration = TimeSpan.FromSeconds(15)
        })
        .AddTimeout(TimeSpan.FromSeconds(5));   // fail fast
});
```

> [!important] ترتیب strategyها مهم است
> **Timeout درونی‌ترین، retry دورش، circuit breaker بیرونی‌ترین** — یک retry داخل یک breaker شکسته فقط بار را چند برابر می‌کند، و یک timeout بیرون از retry همان retryهایی که بابتشان پرداختید را قطع می‌کند.

---

**قبلی:** [[11 - Fail Fast]] · **فهرست:** [[00 - Index]] · **بعدی:** [[13 - Data Integration]]

#microservices/webapi
