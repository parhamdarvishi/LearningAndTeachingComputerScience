---
title: Observability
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

> [!abstract] Chapter 07 — Smart Defaults
> The generated **OpenTelemetry** wiring: logging provider, metrics, tracing and the OTLP / Azure Monitor exporters.

# 07 — Observability

## 🟨 ConfigureOpenTelemetry

> [!quote] From the deck — `ConfigureOpenTelemetry`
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

### What each block does

| Block | Meaning |
| ----- | ------- |
| `IncludeFormattedMessage` | keeps the **rendered** log message (`Hello {City}` → `Hello Tehran`) instead of only the template |
| `IncludeScopes` | keeps `ILogger` **scopes** (e.g. the request id) as log attributes |
| `AddAspNetCoreInstrumentation` | metrics + spans for incoming requests |
| `AddHttpClientInstrumentation` | metrics + spans for outgoing HTTP calls — *this is what links two services in one trace* |
| `AddRuntimeInstrumentation` | GC, thread pool, exception counters |

> [!tip] The three signals
> **Logs** answer *what happened*, **metrics** answer *how much / how fast*, **traces** answer *where the time went*. `AddServiceDefaults()` registers all three, with a shared `service.name` so the dashboard can stitch them together.

## 🟨 AddOpenTelemetryExporters

> [!quote] From the deck — `AddOpenTelemetryExporters`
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

> [!info] Why the OTLP check exists
> In development the AppHost injects `OTEL_EXPORTER_OTLP_ENDPOINT` automatically. In production it is unset, so the app does not try to reach a dashboard that is not there — you opt in by setting the variable (or by switching on the Azure Monitor block).

> [!warning] `.UseAzureMonitor()` needs its package
> The commented block requires `Azure.Monitor.OpenTelemetry.AspNetCore`. Aspire deliberately leaves it **commented out** so the starter app has no cloud dependency.

## 🟨 Environment variables you will see

| Variable | Purpose |
| -------- | ------- |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | where to send logs / metrics / traces |
| `OTEL_EXPORTER_OTLP_PROTOCOL` | `grpc` by default |
| `OTEL_SERVICE_NAME` | resource name shown in the dashboard |
| `OTEL_RESOURCE_ATTRIBUTES` | `service.instance.id`, deployment info |
| `OTEL_TRACES_SAMPLER` | `always_on` in development |

---

**Prev:** [[06 - Smart Defaults Overview]] · **Next:** [[08 - Resiliency]]

#dotnet-aspire/observability
