---
title: گام‌به‌گام اپلیکیشن اولیه (Demo)
lang: fa
dir: rtl
chapter: 5
section: شروع کار
tags:
  - dotnet-aspire
  - demo
  - workshop
created: 2026-11-15
---

> [!abstract] فصل ۰۵ — شروع کار
> اسلاید **Demo**: اپلیکیشن starter را از repository کارگاه اجرا کنید و dashboard را با چشم خودتان بخوانید.

# ۰۵ — گام‌به‌گام اپلیکیشن اولیه (Demo)

> [!example] DEMO — Initial App Walkthrough
> **Clone:** <https://github.com/dotnet-presentations/dotnet-aspire-workshop>

## 🟦 در demo چه کنیم

```bash
# 1. clone the workshop material
git clone https://github.com/dotnet-presentations/dotnet-aspire-workshop
cd dotnet-aspire-workshop

# 2. make sure a container runtime is up (Docker Desktop or Podman)
docker info

# 3. run the AppHost - this starts every resource
dotnet run --project MyWeatherHub/MyWeatherHub.AppHost
```

## 🟦 هنگام اجرا به چه چیزهایی نگاه کنیم

| کجا | چه چیزی باید ببینید |
| ----- | ------------------- |
| Console | آدرس dashboard، چاپ‌شده به‌شکل `Login to the dashboard at http://localhost:…` |
| صفحهٔ **Resources** | هر resource: نوع، نام، **state**، زمان شروع، endpointها |
| **Structured logs** | جریان log هر resource، قابل فیلتر |
| **Traces** | یک distributed trace که از web → api → database می‌گذرد |
| **Metrics** | instrumentهای runtime / ASP.NET Core / HttpClient |
| **Console logs** | خروجی خام stdout هر process |

> [!tip] بررسی سلامت ۳۰ ثانیه‌ای
> اگر همهٔ resourceها **Running** باشند و یک trace بیش از یک span نشان دهد، *Smart Defaults* کار می‌کنند — هیچ configurationی با دست نوشته نشده.

## 🟦 توپولوژی معمول starter

```text
MyWeatherHub.AppHost          ← orchestration entry point
 ├── MyWeatherHub.Web          (Blazor / front-end)
 ├── MyWeatherHub.ApiService   (API)
 └── MyWeatherHub.ServiceDefaults (shared extensions)
```

> [!info] چرا demo الان، قبل از تئوری
> فصل‌های بعدی فایل *ServiceDefaults* را که همین demo تولید کرد باز می‌کنند. دیدن dashboard اول، `AddServiceDefaults()` در فصل‌های ۰۶ تا ۰۹ را به‌جای انتزاعی، ملموس می‌کند.

---

**قبلی:** [[04 - Terminology]] · **بعدی:** [[06 - Smart Defaults Overview]]

#dotnet-aspire/demo
