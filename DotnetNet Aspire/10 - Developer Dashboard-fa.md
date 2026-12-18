---
title: Developer Dashboard
lang: fa
dir: rtl
chapter: 10
section: Developer Dashboard
tags:
  - dotnet-aspire
  - dashboard
  - observability
  - traces
created: 2026-11-15
---

> [!abstract] فصل ۱۰ — Developer Dashboard
> dashboard چه نشان می‌دهد: **structured logها، metricها، distributed traceها، dependencyها** — یک پنجرهٔ واحد برای کل app model در حال اجرا.

# ۱۰ — Developer Dashboard

## 🟩 شش نما

> [!quote] از اسلاید
> **Developer Dashboard** — Structured Logs · Metrics · Distributed Traces · Dependencies

| نما | پاسخ به پرسش |
| ---- | -------------------- |
| **Resources** | کدام resourceها وجود دارند، و در چه **state**ی‌اند؟ |
| **Structured logs** | هر resource چه چیزی log کرد، قابل فیلتر بر اساس level/property؟ |
| **Metrics** | نرخ درخواست، latency، سلامت GC و thread-pool |
| **Distributed traces** | مسیر کامل یک درخواست در سراسر سرویس‌ها |
| **Console logs** | stdout/stderr خام هر process |
| **Details** | environment variableها و connection stringهای تزریق‌شده به ازای هر resource |

## 🟩 جدول Resources

```text
Resources                                             [ filter…
 Type      Name          State     Start time   Source              Endpoints
 Project   apiservice    Running   2:34:57 PM   AspireApp7.ApiSer…  https://localhost:7107
 Project   webfrontend   Running   2:34:57 PM   AspireApp7.Web.cs…  https://localhost:7107
 Container postgres      Running   2:34:58 PM   docker               localhost:5432
 Container cache         Running   2:34:58 PM   docker               localhost:6379
```

> [!info] یک نمای زنده از app model است
> dashboard از همان `builder.AddXxx(...)`هایی که در AppHost نوشتید تولید می‌شود. یک resource اضافه کنید → ظاهر می‌شود؛ reference کنید → environment variableهای endpoint آن زیر **Details** ظاهر می‌شوند.

## 🟩 Telemetry از طریق OTLP می‌آید

```text
 YOUR SERVICE                          DASHBOARD
 ────────────                          ─────────
 logs ──────┐
 metrics ───┼──► OTLP (gRPC) ────────► traces · metrics · logs
 traces ────┘        ▲
                     │
   OTEL_EXPORTER_OTLP_ENDPOINT  (injected by the AppHost)
```

> [!tip] dashboard به‌اندازهٔ instrumentation خوب است
> اگر یک trace در API متوقف شود و به دیتابیس ادامه نیابد، قطعهٔ گمشده معمولاً یک **integration** است که instrumentation سمت client را اضافه می‌کند (مثلاً telemetry مربوط به Npgsql / EF Core).

> [!warning] این یک dashboard *developer* است
> این‌جا داستان authentication داخلی‌ای برای استفادهٔ production وجود ندارد. فصل ۱۱ نشان می‌دهد چطور dashboard را **standalone** برای appهایی که توسط AppHost راه‌اندازی نمی‌شوند اجرا کنید.

---

**قبلی:** [[09 - Health Checks]] · **بعدی:** [[11 - Integrating the Developer Dashboard]]

#dotnet-aspire/dashboard
