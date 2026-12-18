---
title: مرور Smart Defaults
lang: fa
dir: rtl
chapter: 6
section: Smart Defaults
tags:
  - dotnet-aspire
  - smart-defaults
  - service-defaults
  - observability
created: 2026-11-15
---

> [!abstract] فصل ۰۶ — Smart Defaults
> پروژهٔ **.NET Aspire Service Defaults**: observability، resiliency و health checkها، از قبل برای شما نوشته‌شده — همان شش خط کدی که هر سرویس دوباره استفاده می‌کند.

# ۰۶ — مرور Smart Defaults

## 🟨 اسلاید در این‌جا چه نشان می‌دهد

```text
.NET Aspire Service Defaults
 ├── Observability      (OpenTelemetry: logs, metrics, traces)
 ├── Resiliency         (standard HTTP resilience handler)
 └── Health Checks      (/health and /alive endpoints)
```

> [!info] یک فراخوانی در هر سرویس
> ```csharp
> builder.AddServiceDefaults();
> ```
> هر چیزی در فصل‌های ۰۷ تا ۰۹ پشت همین extension method زندگی می‌کند، که در **`ServiceDefaults/Extensions.cs`** تولید می‌شود.

## 🟨 سه گروه پیش‌فرض

| گروه | سورس‌کد | از کجا می‌آید |
| ----- | ----------- | ------------------- |
| Observability | `ConfigureOpenTelemetry` + `AddOpenTelemetryExporters` | فصل ۰۷ |
| Resiliency | `AddStandardResilienceHandler()` | فصل ۰۸ |
| Health checks | `AddDefaultHealthChecks` + `MapDefaultEndpoints` | فصل ۰۹ |

## 🟨 جریان یک فراخوانی `AddServiceDefaults()`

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

> [!tip] چرا default به‌جای framework
> کد **C# ساده و خوانا در repository *خود شما*** است. چیزی در یک assembly پنهان نیست — می‌توانید retry policy را ویرایش کنید، یک exporter اضافه کنید یا یک check را حذف کنید، و هر سرویس آن را از یک جا برمی‌دارد.

> [!warning] defaultها نقطهٔ شروع‌اند، نه سقف
> `ServiceDefaults` تولیدشده عمداً کمینه است. اپ‌های production معمولاً این‌ها را اضافه می‌کنند: پیکربندی sampling، یک exporter به ازای هر environment (OTLP / Azure Monitor) و readiness checkهایی که dependencyها را هم ping می‌کنند.

---

**قبلی:** [[05 - Initial App Walkthrough (Demo)]] · **بعدی:** [[07 - Observability]]

#dotnet-aspire/smart-defaults
