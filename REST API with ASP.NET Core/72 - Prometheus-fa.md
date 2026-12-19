---
title: Prometheus
lang: fa
dir: rtl
chapter: 72
section: Observability
tags:
  - rest-api
  - aspnet-core
  - metrics
  - prometheus
created: 2026-12-19
---

> [!abstract] فصل ۷۲ — Observability
> در معرض گذاشتن یک **endpoint `/metrics`** که Prometheus می‌تواند scrape کند.

# ۷۲ — Prometheus

## نصب

> نصب پکیج‌ها:

```powershell
dotnet add package prometheus-net.AspNetCore
```

## در معرض گذاشتن endpoint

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

## `UseHttpMetrics()` چه چیزی به شما می‌دهد

| Metric | نوع | معنا |
| ------ | ---- | ------- |
| `http_requests_received_total` | Counter | درخواست‌ها بر اساس متد/کد |
| `http_request_duration_seconds` | Histogram | توزیع latency |
| `http_requests_in_progress` | Gauge | درخواست‌های هم‌روند |
| `http_request_exceptions_total` | Counter | exceptionهای هندل‌نشده |

## پیکربندی scrape

```yaml
# prometheus.yml
scrape_configs:
  - job_name: "my-api"
    scrape_interval: 15s
    static_configs:
      - targets: ["my-api:8080"]
```

## یک alert مفید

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

> [!danger] `/metrics` را به‌صورت عمومی در معرض نگذارید
> نام‌ها و labelهای metric جزئیات معماری را افشا می‌کنند. `MapMetrics()` را به شبکهٔ داخلی محدود کنید، یا با authentication / IP allow-listing محافظت کنید.

> [!tip] histogram را به میانگین ترجیح دهید
> میانگین latency دُم (tail) را پنهان می‌کند. روی histogram مدت‌زمان از `histogram_quantile(0.95, ...)` برای alert روی **p95/p99** استفاده کنید، که چیزی است که کاربران واقعاً حس می‌کنند.

---

**قبلی:** [[71 - Metrics]] · **بعدی:** [[73 - HTTPS, TLS and HSTS]] · **مرتبط:** [[66 - Serilog]]

#rest-api/metrics
