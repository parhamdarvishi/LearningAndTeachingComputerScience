---
title: Prometheus
chapter: 72
section: Observability
tags:
  - rest-api
  - aspnet-core
  - metrics
  - prometheus
created: 2026-11-14
---

> [!abstract] Chapter 72 — Observability
> Exposing a **`/metrics` endpoint** that Prometheus can scrape.

# 72 — Prometheus

## Install

> Install packages:

```powershell
dotnet add package prometheus-net.AspNetCore
```

## Expose the endpoint

```csharp
using Prometheus;

var builder = WebApplication.CreateBuilder(args);

var app = builder.Build();

// HTTP metrics: requests, duration, in-flight, exceptions
app.UseHttpMetrics();

// Custom metric
var counter = Metrics.CreateCounter("products_created_total", "Number of products created");

app.MapMetrics();          // scrapes at /metrics
app.MapControllers();

app.Run();
```

## What `UseHttpMetrics()` gives you

| Metric | Type | Meaning |
| ------ | ---- | ------- |
| `http_requests_received_total` | Counter | Requests by method/code |
| `http_request_duration_seconds` | Histogram | Latency distribution |
| `http_requests_in_progress` | Gauge | Concurrent requests |
| `http_request_exceptions_total` | Counter | Unhandled exceptions |

## Scrape configuration

```yaml
# prometheus.yml
scrape_configs:
  - job_name: "my-api"
    scrape_interval: 15s
    static_configs:
      - targets: ["my-api:8080"]
```

## A useful alert

```yaml
# alert.rules.yml
- alert: HighErrorRate
  expr: |
    sum(rate(http_requests_received_total{code=~"5.."}[5m]))
      / sum(rate(http_requests_received_total[5m])) > 0.05
  for: 10m
  labels:
    severity: critical
  annotations:
    summary: "More than 5% of requests are failing"
```

> [!danger] Do not expose `/metrics` publicly
> Metric names and labels leak architecture details. Restrict `MapMetrics()` to the internal network, or protect it with authentication / IP allow-listing.

> [!tip] Prefer histograms over averages
> An average latency hides the tail. Use `histogram_quantile(0.95, ...)` on the duration histogram to alert on **p95/p99**, which is what users actually feel.

---

**Prev:** [[71 - Metrics]] · **Next:** [[73 - HTTPS, TLS and HSTS]] · **Related:** [[66 - Serilog]]

#rest-api/metrics
