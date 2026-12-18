---
title: یکپارچه‌سازی Developer Dashboard
lang: fa
dir: rtl
chapter: 11
section: Developer Dashboard
tags:
  - dotnet-aspire
  - dashboard
  - docker
  - standalone
created: 2026-11-15
---

> [!abstract] فصل ۱۱ — Developer Dashboard
> دو راه برای گرفتن dashboard: **درون یک .NET Aspire AppHost** (خودکار) یا **standalone به‌شکل یک container image** (برای appهای غیر-Aspire).

# ۱۱ — یکپارچه‌سازی Developer Dashboard

## 🟩 گزینهٔ A — Aspire App Host (خودکار)

> [!quote] از اسلاید
> **Standalone .NET Aspire App Host** — AppHost را اجرا کنید و dashboard با آن راه می‌افتد؛ `OTEL_EXPORTER_OTLP_ENDPOINT` به هر resource تزریق می‌شود.

```text
AspireApp7.AppHost (F5)
 ├── AspireApp7.ApiService   ← OTEL_EXPORTER_OTLP_ENDPOINT injected
 ├── AspireApp7.Web          ← OTEL_EXPORTER_OTLP_ENDPOINT injected
 └── dashboard                ← http://localhost:<port>, login token printed to console
```

## 🟩 گزینهٔ B — container مستقل dashboard

> [!quote] از اسلاید
> ```bash
> docker run --rm -it \
>     -p 18888:18888 \
>     -p 4317:18889 \
>     -d \
>     --name aspire-dashboard \
>     mcr.microsoft.com/dotnet/aspire-dashboard:9.0.0
> ```
> (اسلاید همان دستور را برای tag `8.0.0` نشان می‌دهد)

| پورت | هدف |
| ---- | ------- |
| `18888` | **UI مربوط به dashboard** → <http://localhost:18888> را باز کنید |
| `18889` | endpoint ورودی **OTLP/gRPC** داخل container، که به‌شکل `4317` publish می‌شود |

> [!warning] نگاشت پورت را راحت می‌توان برعکس گرفت
> container روی **18889** برای OTLP گوش می‌دهد، و اسلاید آن را روی پورت میزبان **4317** (قرارداد OTLP) publish می‌کند. پس appها به `http://localhost:4317` اشاره می‌کنند.

## 🟩 اشاره دادن یک app به dashboard مستقل

```bash
# PowerShell
$env:OTEL_EXPORTER_OTLP_ENDPOINT = "http://localhost:4317"
```

```json
// appsettings.json — equivalent configuration entry
{
  "OTEL_EXPORTER_OTLP_ENDPOINT": "http://localhost:4317"
}
```

> [!info] چرا این با کد پیش‌فرض کاملاً جفت می‌شود
> exporter فصل ۰۷ فقط **اگر** `OTEL_EXPORTER_OTLP_ENDPOINT` تنظیم شده باشد فعال می‌شود. هیچ تغییری در کد لازم نیست — متغیر را تنظیم کنید و همان سرویس شروع به گزارش به dashboard مستقل می‌کند.

## 🟩 خواندن login token

```text
# the container prints something like:
#   Login to the dashboard at http://localhost:18888/login?t=<token>
docker logs aspire-dashboard
```

> [!tip] به جریان انداختن داده
> 1. container را شروع کنید.
> 2. UI را با URL دارای token باز کنید.
> 3. app خود را با `OTEL_EXPORTER_OTLP_ENDPOINT` تنظیم‌شده راه‌اندازی کنید.
> 4. یک endpoint را hit کنید — resourceها، traceها و metricها در ثانیه‌ها ظاهر می‌شوند.

---

**قبلی:** [[10 - Developer Dashboard]] · **بعدی:** [[12 - Orchestration Before]]

#dotnet-aspire/dashboard
