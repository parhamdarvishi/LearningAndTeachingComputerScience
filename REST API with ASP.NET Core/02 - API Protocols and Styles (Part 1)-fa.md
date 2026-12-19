---
title: پروتکل‌ها و سبک‌های API (قسمت ۱)
lang: fa
dir: rtl
chapter: 2
section: مبانی
tags:
  - rest-api
  - aspnet-core
  - protocols
  - api-design
created: 2026-12-19
---

> [!abstract] فصل ۰۲ — مبانی
> مروری بر **رایج‌ترین سبک‌ها و پروتکل‌های API**، با یک شهود یک‌خطی برای هر کدام.

# ۰۲ — پروتکل‌های API (یا سبک‌های API) — قسمت ۱

| # | سبک | شهود یک‌خطی |
| :-: | ----- | ------------------ |
| 1 | **GraphQL** | راهی منعطف برای درخواست *دقیقاً* داده‌ای که می‌خواهید؛ به توسعه‌دهنده اجازه می‌دهد پاسخ‌ها را متناسب کند و performance را بهینه کند. |
| 2 | **Webhooks** | به‌روزرسانی‌ها و notificationهای فوری بین سیستم‌ها با callbackهای HTTP، همه‌چیز هم‌زمان sync می‌ماند. |
| 3 | **REST** | طراحی کلاسیک API، ساخته‌شده بر سادگی و **statelessness** — بنیان بی‌شمار web application و سرویس. |
| 4 | **Server-Sent Events (SSE)** | به‌روزرسانی‌های دادهٔ real-time روی یک پروتکل سبک؛ ایده‌آل برای محتوای پویا و اطلاعات فوری. |
| 5 | **Electronic Data Interchange (EDI)** | تبادل اسناد business را استاندارد می‌کند تا تراکنش‌ها روان‌تر و سریع‌تر شوند. |

> [!tip] انتخاب یک سبک
> - به **فیلدهای دقیق** و شکل‌های تودرتو نیاز دارید؟ → **GraphQL**
> - به **notification رویداد** از یک third party نیاز دارید؟ → **Webhooks**
> - به **CRUD ساده و cacheپذیر** نیاز دارید؟ → **REST**
> - به **streaming یک‌طرفه** از به‌روزرسانی‌ها نیاز دارید؟ → **SSE**
> - به **تبادل سند B2B** نیاز دارید؟ → **EDI**

---

**قبلی:** [[01 - What is an API]] · **بعدی:** [[03 - API Protocols and Styles (Part 2)]]

#rest-api/protocols
