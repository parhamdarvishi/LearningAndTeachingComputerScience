---
title: Smart Defaults Overview
chapter: 6
section: Smart Defaults
tags:
  - dotnet-aspire
  - smart-defaults
  - service-defaults
  - observability
created: 2026-11-15
---

> [!abstract] Chapter 06 — Smart Defaults
> The **.NET Aspire Service Defaults** project: observability, resiliency and health checks, already written for you — the same six lines of code reused by every service.

# 06 — Smart Defaults Overview

## 🟨 What the deck shows on this slide

```text
.NET Aspire Service Defaults
 ├── Observability      (OpenTelemetry: logs, metrics, traces)
 ├── Resiliency         (standard HTTP resilience handler)
 └── Health Checks      (/health and /alive endpoints)
```

> [!info] One call in every service
> ```csharp
> builder.AddServiceDefaults();
> ```
> Everything in chapters 07–09 lives behind this extension method, generated into **`ServiceDefaults/Extensions.cs`**.

## 🟨 The three default groups

| Group | Source code | Where it comes from |
| ----- | ----------- | ------------------- |
| Observability | `ConfigureOpenTelemetry` + `AddOpenTelemetryExporters` | chapter 07 |
| Resiliency | `AddStandardResilienceHandler()` | chapter 08 |
| Health checks | `AddDefaultHealthChecks` + `MapDefaultEndpoints` | chapter 09 |

## 🟨 The flow of a single `AddServiceDefaults()` call

```text
AddServiceDefaults()
 ├── ConfigureOpenTelemetry()
 │    ├── Logging  -> OTLP exporter (formatted message + scopes)
 │    ├── Metrics  -> AspNetCore + HttpClient + Runtime instrumentation
 │    └── Tracing  -> AspNetCore + HttpClient instrumentation
 ├── ConfigureHttpClientDefaults()
 │    └── AddStandardResilienceHandler()   // retries, timeouts, circuit breaker
 └── AddDefaultHealthChecks()
      └── .AddCheck("self", …, ["live"])
```

> [!tip] Why defaults instead of a framework
> The code is **plain, readable C# in *your* repository**. Nothing is hidden in an assembly — you can edit the retry policy, add an exporter or remove a check, and every service picks it up from one place.

> [!warning] Defaults are a starting point, not a ceiling
> The generated `ServiceDefaults` is deliberately minimal. Production apps usually add: sampling configuration, an exporter per environment (OTLP / Azure Monitor) and readiness checks that also ping dependencies.

---

**Prev:** [[05 - Initial App Walkthrough (Demo)]] · **Next:** [[07 - Observability]]

#dotnet-aspire/smart-defaults
