---
title: Service Discovery with .NET Aspire
chapter: 16
section: Service Discovery
tags:
  - dotnet-aspire
  - service-discovery
  - apphost
  - httpclient
created: 2026-11-15
---

> [!abstract] Chapter 16 — Service Discovery
> The “**after**” picture: name your resource once in the AppHost, reference it with `WithReference`, then call it by **name** (`https+http://apiservice`) — no ports, no addresses.

# 16 — Service Discovery with .NET Aspire

## 🟫 The AppHost side

> [!quote] From the deck — Service Discovery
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

## 🟫 The client side

> [!quote] From the deck — the typed client
> ```csharp
> builder.Services.AddHttpClient<WeatherApiClient>(client =>
> {
>     client.BaseAddress = new("https+http://apiservice");
> });
> ```

> [!info] What `https+http://apiservice` means
> - **`apiservice`** — the *resource name* used in the AppHost.
> - **`https+http://`** — try **HTTPS first, fall back to HTTP**.
> - The actual host/port are resolved **at runtime** from the injected configuration.

## 🟫 How the resolution works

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

| Injected variable | Meaning |
| ----------------- | ------- |
| `services__<name>__http__0` | plain HTTP endpoint of the named resource |
| `services__<name>__https__0` | HTTPS endpoint of the named resource |
| `OTEL_EXPORTER_OTLP_ENDPOINT` | where telemetry goes |
| `OTEL_METRIC_EXPORT_INTERVAL` | export interval (ms) |
| `OTEL_SERVICE_NAME` | resource name in the dashboard |

> [!quote] From the deck
> There are still connection strings 😀

> [!success] The takeaway
> Service discovery is not a magic DNS server — it is **configuration injection with a friendly name on top**. Because the values arrive as ordinary environment variables, the same code works locally and in a deployed environment.

> [!tip] Prefer `AddServiceDefaults()` here
> The typed client above still creates its own `HttpClient`. `builder.AddServiceDefaults()` (chapter 06) additionally gives it **resilience**, health checks and telemetry for free.

---

**Prev:** [[15 - Service Discovery Before]] · **Next:** [[17 - Hosting Integrations]]

#dotnet-aspire/service-discovery
