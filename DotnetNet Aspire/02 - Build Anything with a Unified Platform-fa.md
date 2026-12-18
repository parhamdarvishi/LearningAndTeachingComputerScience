---
title: با یک Platform یکپارچه هر چیزی بسازید
lang: fa
dir: rtl
chapter: 2
section: مقدمه و Platform
tags:
  - dotnet-aspire
  - platform
  - dotnet-9
created: 2026-11-15
---

> [!abstract] فصل ۰۲ — مقدمه و Platform
> **یک platform** برای cloud، web، desktop، mobile، gaming، IoT و AI — و اینکه **.NET 9** از قبل چه چیزی برای observability، resiliency، scalability و manageability ارائه می‌دهد.

# ۰۲ — با یک Platform یکپارچه هر چیزی بسازید

## 🟪 تصویر platform

```text
                    ┌──────────────────────── .NET ────────────────────────┐
                    │  Cloud   Web   Desktop   Mobile   Gaming   IoT   AI  │
                    └──────────────────────────┬───────────────────────────┘
                                               │
        + Windows   + Linux   + macOS          + NuGet   + GitHub
                                               │
   Visual Studio · Visual Studio Code · CLI    Integrations, tools, library vendors
                 Tools                          Operating system           Ecosystem
```

| لایه | چه چیزی به شما می‌دهد |
| ----- | ----------------- |
| **Platform** | یک runtime + یک SDK برای هر نوع اپ |
| **Tools** | Visual Studio، VS Code و .NET CLI |
| **Operating system** | Windows، Linux، macOS |
| **Ecosystem** | NuGet، GitHub، integrationها، فروشندگان tool و کتابخانه |

> [!info] چرا این اسلاید اول اسلایدها است
> Aspire یک platform تازه نیست — یک **stack روی همان platformی است که از قبل دارید**. همه چیز این‌جا همچنان معتبر است؛ Aspire فقط لایهٔ *distributed app* را اضافه می‌کند.

## 🟪 .NET 9 شامل این‌هاست

> [!quote] از اسلاید
> **Observability** — Built in metrics with dimensions (increased density), DI integration for metrics, better logging support, enrichment, redaction, testing fakes for logging & metrics.
> **Resiliency** — New **Polly** based **AOT** resiliency packages.
> **Scalability** — **SignalR** stateful reconnect, performance improvements (faster, object serialization), **Chiseled Ubuntu** images.
> **Manageability** — Certificate auto-rotation support in **Kestrel**.

| نیاز | قابلیت .NET 9 |
| ---- | -------------- |
| Observability | metricها با dimension، DI integration، enrichment، **redaction**، test fakeها |
| Resiliency | بسته‌های resilience مبتنی بر Polly و **سازگار با AOT** |
| Scalability | **stateful reconnect** در SignalR، object serialization سریع‌تر، **Chiseled Ubuntu** |
| Manageability | **auto-rotation** گواهی در **Kestrel** |

> [!tip] ستون‌ها را مثل چک‌لیست بخوانید
> **Smart Defaults** در Aspire (فصل ۳) دقیقاً همین چهار ستون‌اند که به کد تبدیل شده‌اند و مجانی به دست می‌آیند. وقتی فصل ۰۷ را می‌خوانید، `AddOpenTelemetry`، `AddStandardResilienceHandler` و `AddDefaultHealthChecks` را همین‌جا خواهید شناخت.

> [!warning] هنوز آسان نیست
> حتی با همهٔ این‌ها در جعبه، سیم‌کشی دستی‌اش به *هر* پروژه تکراری و خطاپذیر است — که پلی است به سوی اسلاید بعدی، **«It’s Still Not Easy»**.

---

**قبلی:** [[01 - What is .NET Aspire]] · **بعدی:** [[03 - Quick Start]]

#dotnet-aspire/platform
