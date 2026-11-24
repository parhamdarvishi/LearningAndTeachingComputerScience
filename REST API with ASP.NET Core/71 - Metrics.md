---
title: Metrics
chapter: 71
section: Observability
tags:
  - rest-api
  - aspnet-core
  - metrics
  - observability
created: 2026-11-14
---

> [!abstract] Chapter 71 — Observability
> **Numerical measurements over time** — the backbone of monitoring and alerting.

# 71 — Metrics

## Definition

> **Metrics** are **numerical measurements reported over time**. They are typically used to **monitor the health of an app and generate alerts**. For example, a web service might track how many:

- Requests it received **per second**
- **Milliseconds** it took to respond
- **Error responses** sent

## The two parts of metrics in a .NET app

> There are two parts to using metrics in a .NET app:

| Part | Definition |
| ---- | ---------- |
| **Instrumentation** | Code in .NET libraries takes measurements and **associates these measurements with a metric name** |
| **Collection** | A .NET app configures named metrics to be **transmitted from the app for external storage and analysis**. Some tools may perform configuration **outside the app** using configuration files or a UI tool |

```text
[ Instrumentation ]            [ Collection ]              [ Visualization ]
Meter / Counter / Histogram ──► OpenTelemetry exporter ──► Prometheus / Azure Monitor / Grafana
```

## Instrumentation example

```csharp
public static class ApiMetrics
{
    public static readonly Meter Meter = new("MyApi", "1.0.0");

    public static readonly Counter<long> RequestsTotal =
        Meter.CreateCounter<long>("api.requests", description: "Total HTTP requests");

    public static readonly Histogram<double> RequestDuration =
        Meter.CreateHistogram<double>("api.request.duration", "ms", "Request duration");
}

// usage
ApiMetrics.RequestsTotal.Add(1, new KeyValuePair<string, object?>("endpoint", "/products"));
ApiMetrics.RequestDuration.Record(elapsedMs);
```

## Metric types

| Type | Use for | Example |
| ---- | ------- | ------- |
| **Counter** | Monotonic totals | Requests, errors |
| **Gauge** | Current value | Queue length, active connections |
| **Histogram** | Distribution | Latency (p50/p95/p99) |

## Metric libraries

> **Metric Libraries**

| Library | Best for |
| ------- | -------- |
| **Prometheus** | Kubernetes/Docker environments |
| **StatsD** | Generic backend-agnostic collection |
| **Application Insights** | Ideal for apps hosted on Azure |
| **App Metrics** | .NET-native instrumentation library |

## Visualization on metrics

> If you require **out-of-the-box dashboards**, **Application Insights** excels. **Prometheus/Grafana** or custom solutions on top of **StatsD/App Metrics** also work.

> [!tip] Instrument the four golden signals
> **Latency**, **traffic**, **errors** and **saturation**. If you only add four metrics to an API, add these.

> [!warning] Never put high-cardinality values in tags
> Tagging by `userId`, `orderId` or raw URL explodes the metric series count and can take down your monitoring backend. Tag by **route template** (`/products/{id}`), not the concrete URL.

---

**Prev:** [[70 - API Performance]] · **Next:** [[72 - Prometheus]]

#rest-api/metrics
