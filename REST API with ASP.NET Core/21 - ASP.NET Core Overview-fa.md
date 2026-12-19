---
title: مرور کلی ASP.NET Core
lang: fa
dir: rtl
chapter: 21
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
created: 2026-12-19
---

> [!abstract] فصل ۲۱ — ASP.NET Core
> ASP.NET Core چیست و **کجا می‌توان hosting کرد** — پلتفرمی برای همه‌چیز بعدی.

# ۲۱ — ASP.NET Core

## تعریف

> **ASP.NET Core** یک framework cross-platform، با عملکرد بالا و open-source برای ساخت اپلیکیشن‌های مدرن، cloud-enabled و متصل به اینترنت است.

| ویژگی | معنا |
| -------- | ------- |
| **Cross-platform** | روی Windows، Linux و macOS اجرا می‌شود |
| **High-performance** | همراه با **Kestrel** می‌آید، یکی از سریع‌ترین web serverهای موجود |
| **Open-source** | به‌صورت باز روی GitHub توسعه داده می‌شود |
| **Cloud-enabled** | container-friendly، configuration-driven، health-check aware |
| **Internet-connected** | طراحی‌شده برای APIها، real-time، gRPC و background serviceها |

## گزینه‌های Hosting

> امکان hosting روی موارد زیر:

| سرور | یادداشت |
| ------ | ----- |
| **Kestrel** | web server پیش‌فرض و cross-platform |
| **IIS** | Windows، معمولاً همراه با Kestrel |
| **HTTP.sys** | سرور فقط-Windows |
| **Nginx** | reverse proxy لینوکسی جلوی Kestrel |
| **Apache** | reverse proxy لینوکسی جلوی Kestrel |
| **Docker** | میزبان container image — رایج‌ترین هدف deployment |

```text
Internet ──► Nginx / Apache ──► Kestrel ──► ASP.NET Core app
Internet ──► IIS (reverse proxy) ──► Kestrel ──► ASP.NET Core app
Internet ──► Docker container (Kestrel) ──► ASP.NET Core app
```

> [!tip] قاعدهٔ سرانگشتی
> در production، یک **reverse proxy** (Nginx، Apache، IIS) جلوی **Kestrel** بگذارید برای TLS termination، compression و rate limiting.

---

**قبلی:** [[20 - Response Headers]] · **بعدی:** [[22 - ASP.NET Core Contents]]

#rest-api/aspnet-core
