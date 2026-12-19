---
title: Metrics
lang: fa
dir: rtl
chapter: 71
section: Observability
tags:
  - rest-api
  - aspnet-core
  - metrics
  - observability
created: 2026-12-19
---

> [!abstract] فصل ۷۱ — Observability
> **اندازه‌گیری‌های عددی در طول زمان** — ستون فقرات monitoring و alerting.

# ۷۱ — Metrics

## تعریف

> **Metrics** **اندازه‌گیری‌های عددی گزارش‌شده در طول زمان** هستند. معمولاً برای **monitoring سلامت اپ و تولید alert** استفاده می‌شوند. مثلاً یک web service ممکن است ردیابی کند که چگونه:

- درخواست‌ها در **هر ثانیه**
- **میلی‌ثانیه** زمان پاسخ
- **پاسخ‌های خطا** ارسالی

## دو بخش metrics در یک اپ .NET

> استفاده از metrics در یک اپ .NET دو بخش دارد:

| بخش | تعریف |
| ---- | ---------- |
| **Instrumentation** | کد در کتابخانه‌های .NET اندازه‌گیری می‌کند و **این اندازه‌گیری‌ها را به یک نام metric مرتبط می‌کند** |
| **Collection** | یک اپ .NET metricهای نام‌دار را پیکربندی می‌کند تا **از اپ برای ذخیره‌سازی و تحلیل بیرونی منتقل شوند**. بعضی ابزارها ممکن است پیکربندی را **بیرون از اپ** با فایل‌های پیکربندی یا یک UI انجام دهند |

```text
[ Instrumentation ]            [ Collection ]              [ Visualization ]
Meter / Counter / Histogram ──► OpenTelemetry exporter ──► Prometheus / Azure Monitor / Grafana
```

## مثال instrumentation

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

## انواع metric

| نوع | برای چه | مثال |
| ---- | ------- | ------- |
| **Counter** | مجموع‌های یکنواخت صعودی | درخواست‌ها، خطاها |
| **Gauge** | مقدار فعلی | طول queue، اتصال‌های فعال |
| **Histogram** | توزیع | latency (p50/p95/p99) |

## کتابخانه‌های metric

> **کتابخانه‌های metric**

| کتابخانه | بهترین برای |
| ------- | -------- |
| **Prometheus** | محیط‌های Kubernetes/Docker |
| **StatsD** | جمع‌آوری عمومی independent از backend |
| **Application Insights** | ایده‌آل برای اپ‌های میزبانی‌شده روی Azure |
| **App Metrics** | کتابخانهٔ instrumentation بومی .NET |

## بصری‌سازی metricها

> اگر به **dashboardهای آماده** نیاز دارید، **Application Insights** عالی است. **Prometheus/Grafana** یا راه‌حل‌های سفارشی روی **StatsD/App Metrics** هم کار می‌کنند.

> [!tip] چهار سیگنال طلایی را instrument کنید
> **Latency**، **traffic**، **errors** و **saturation**. اگر فقط چهار metric به یک API اضافه می‌کنید، این‌ها را اضافه کنید.

> [!warning] هرگز مقدارهای high-cardinality را در tag نگذارید
> tag زدن با `userId`، `orderId` یا URL خام، تعداد سری‌های metric را منفجر می‌کند و می‌تواند backend monitoring شما را از کار بیندازد. بر اساس **route template** (`/products/{id}`) tag بزنید، نه URL مشخص.

---

**قبلی:** [[70 - API Performance]] · **بعدی:** [[72 - Prometheus]]

#rest-api/metrics
