---
title: Service Discovery با .NET Aspire
lang: fa
dir: rtl
chapter: 16
section: Service Discovery
tags:
  - dotnet-aspire
  - service-discovery
  - apphost
  - httpclient
created: 2026-11-15
---

> [!abstract] فصل ۱۶ — Service Discovery
> تصویر «**after**»: resource خود را یک‌بار در AppHost نام بگذارید، با `WithReference` reference کنید، سپس آن را با **نام** (`https+http://apiservice`) صدا بزنید — بدون پورت، بدون آدرس.

# ۱۶ — Service Discovery با .NET Aspire

## 🟫 سمت AppHost

> [!quote] از اسلاید — Service Discovery
> ```csharp
> var builder = DistributedApplication.CreateBuilder(args);
>
> var apiService = builder.AddProject<Projects.ApiService>("apiservice");
>
> builder.AddProject<Projects.Web>("webfrontend")
>        .WithReference(apiService);
>
> builder.Build().Run();
> ```

## 🟫 سمت client

> [!quote] از اسلاید — typed client
> ```csharp
> builder.Services.AddHttpClient<WeatherApiClient>(client =>
> {
>     client.BaseAddress = new("https+http://apiservice");
> });
> ```

> [!info] `https+http://apiservice` چه یعنی
> - **`apiservice`** — همان *نام resource* استفاده‌شده در AppHost.
> - **`https+http://`** — اول **HTTPS را امتحان کن، بعد به HTTP برگرد**.
> - خود host/port **در زمان اجرا** از configuration تزریق‌شده resolve می‌شود.

## 🟫 resolution چطور کار می‌کند

```text
┌─────────── AppHost ─────────────┐
│ AddProject&lt;ApiService&gt;("apiservice")
│ WithReference(apiService)       │
└───────────────┬─────────────────┘
                │ injects environment variables
                ▼
┌──────────────────────────────────────────────────────────────┐
│ webfrontend process                                          │
│   services__apiservice__http__0   = http://localhost:5378    │
│   services__apiservice__https__0  = https://localhost:7578   │
│   OTEL_EXPORTER_OTLP_ENDPOINT     = http://localhost:18889   │
│   OTEL_SERVICE_NAME               = webfrontend              │
│   OTEL_TRACES_SAMPLER             = always_on                │
└──────────────────────────────────────────────────────────────┘
                │
                ▼
   BaseAddress = new("https+http://apiservice")
   → resolved to https://localhost:7578 (preferred)
```

| متغیر تزریق‌شده | معنا |
| ----------------- | ------- |
| `services__<name>__http__0` | endpoint HTTP ساده برای resource نام‌دار |
| `services__<name>__https__0` | endpoint HTTPS برای resource نام‌دار |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | telemetry کجا می‌رود |
| `OTEL_METRIC_EXPORT_INTERVAL` | فاصلهٔ export (ms) |
| `OTEL_SERVICE_NAME` | نام resource در dashboard |

> [!quote] از اسلاید
> هنوز connection stringها هستند 😀

> [!success] نکتهٔ کلیدی
> Service discovery یک سرور DNS جادویی نیست — **تزریق configuration با یک نام دوستانه رویش** است. چون مقادیر به‌شکل environment variableهای معمولی می‌رسند، همان کد محلی و در environment deploy‌شده کار می‌کند.

> [!tip] این‌جا `AddServiceDefaults()` را ترجیح دهید
> typed client بالا همچنان `HttpClient` خودش را می‌سازد. `builder.AddServiceDefaults()` (فصل ۰۶) علاوه بر آن **resilience**، health checkها و telemetry را مجانی می‌دهد.

---

**قبلی:** [[15 - Service Discovery Before]] · **بعدی:** [[17 - Hosting Integrations]]

#dotnet-aspire/service-discovery
