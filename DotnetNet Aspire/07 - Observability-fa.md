---
title: Observability
lang: fa
dir: rtl
chapter: 7
section: Smart Defaults
tags:
  - dotnet-aspire
  - smart-defaults
  - opentelemetry
  - logging
  - metrics
  - tracing
created: 2026-11-15
---

> [!abstract] فصل ۰۷ — Smart Defaults
> سیم‌کشی تولیدشدهٔ **OpenTelemetry**: logging provider، metricها، tracing و exporterهای OTLP / Azure Monitor.

# ۰۷ — Observability

## 🟨 ConfigureOpenTelemetry

> [!quote] از اسلاید — `ConfigureOpenTelemetry`
> ```csharp
> public static IHostApplicationBuilder ConfigureOpenTelemetry(
>     this IHostApplicationBuilder builder)
> {
>     builder.Logging.AddOpenTelemetry(logging =>
>     {
>         logging.IncludeFormattedMessage = true;
>         logging.IncludeScopes = true;
>     });
>
>     builder.Services.AddOpenTelemetry()
>         .WithMetrics(metrics =>
>         {
>             metrics.AddAspNetCoreInstrumentation()
>                    .AddHttpClientInstrumentation()
>                    .AddRuntimeInstrumentation();
>         })
>         .WithTracing(tracing =>
>         {
>             tracing.AddAspNetCoreInstrumentation()
>                    .AddHttpClientInstrumentation();
>         });
>
>     builder.AddOpenTelemetryExporters();
>
>     return builder;
> }
> ```

### هر بلوک چه می‌کند

| بلوک | معنا |
| ----- | ------- |
| `IncludeFormattedMessage` | پیام log **رندرشده** (`Hello {City}` → `Hello Tehran`) را نگه می‌دارد به‌جای فقط template |
| `IncludeScopes` | **scopeهای** `ILogger` (مثلاً request id) را به‌شکل attributeهای log نگه می‌دارد |
| `AddAspNetCoreInstrumentation` | metricها + spanها برای درخواست‌های ورودی |
| `AddHttpClientInstrumentation` | metricها + spanها برای فراخوانی‌های HTTP خروجی — *همین است که دو سرویس را در یک trace به هم وصل می‌کند* |
| `AddRuntimeInstrumentation` | شمارنده‌های GC، thread pool، exception |

> [!tip] سه سیگنال
> **Logs** پاسخ *چه اتفاقی افتاد*، **metrics** پاسخ *چقدر / چقدر سریع*، **traces** پاسخ *زمان کجا رفت*. `AddServiceDefaults()` هر سه را ثبت می‌کند، با یک `service.name` مشترک تا dashboard بتواند آن‌ها را به هم بدوزد.

## 🟨 AddOpenTelemetryExporters

> [!quote] از اسلاید — `AddOpenTelemetryExporters`
> ```csharp
> private static IHostApplicationBuilder AddOpenTelemetryExporters(
>     this IHostApplicationBuilder builder)
> {
>     var otlpEndpoint = builder.Configuration["OTEL_EXPORTER_OTLP_ENDPOINT"];
>     var useOtlpExporter = !string.IsNullOrWhiteSpace(otlpEndpoint);
>
>     if (useOtlpExporter)
>     {
>         builder.Services.AddOpenTelemetry().UseOtlpExporter();
>     }
>
>     // Uncomment the following lines to enable the Azure Monitor exporter
>     //if (!string.IsNullOrEmpty(builder.Configuration["APPINSIGHTS_CONNECTION"]))
>     //{
>     //    builder.Services.AddOpenTelemetry()
>     //        .UseAzureMonitor();
>     //}
>
>     return builder;
> }
> ```

```text
OTEL_EXPORTER_OTLP_ENDPOINT set?  ── yes ──►  UseOtlpExporter()   (dashboard / collector)
                                  └─ no  ──►  nothing exported  (no endpoint, no traffic)
APPINSIGHTS_CONNECTION set?       ────────►  UseAzureMonitor()   (only when uncommented)
```

> [!info] چرا بررسی OTLP وجود دارد
> در development خود AppHost به‌طور خودکار `OTEL_EXPORTER_OTLP_ENDPOINT` را تزریق می‌کند. در production تنظیم نشده است، پس app تلاش نمی‌کند به dashboardی برسد که وجود ندارد — شما با تنظیم متغیر (یا روشن‌کردن بلوک Azure Monitor) opt in می‌کنید.

> [!warning] `.UseAzureMonitor()` به بستهٔ خودش نیاز دارد
> بلوک کامنت‌شده به `Azure.Monitor.OpenTelemetry.AspNetCore` نیاز دارد. Aspire عمداً آن را **کامنت‌شده** می‌گذارد تا اپ starter هیچ dependency ابری نداشته باشد.

## 🟨 متغیرهای environmentی که خواهید دید

| متغیر | هدف |
| -------- | ------- |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | کجا logها / metricها / traceها را بفرستد |
| `OTEL_EXPORTER_OTLP_PROTOCOL` | به‌طور پیش‌فرض `grpc` |
| `OTEL_SERVICE_NAME` | نام resource که در dashboard نمایش داده می‌شود |
| `OTEL_RESOURCE_ATTRIBUTES` | `service.instance.id`، اطلاعات deployment |
| `OTEL_TRACES_SAMPLER` | `always_on` در development |

---

**قبلی:** [[06 - Smart Defaults Overview]] · **بعدی:** [[08 - Resiliency]]

#dotnet-aspire/observability
