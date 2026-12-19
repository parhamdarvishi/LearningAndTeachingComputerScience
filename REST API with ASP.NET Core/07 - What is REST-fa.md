---
title: REST چیست
lang: fa
dir: rtl
chapter: 7
section: مبانی REST
tags:
  - rest-api
  - aspnet-core
  - rest
created: 2026-12-19
---

> [!abstract] فصل ۰۷ — مبانی REST
> **REST** واقعاً چیست — و مهم‌تر از آن، چه **نیست**.

# ۰۷ — REST چیست!

## تعریف

> REST یک **مفهوم معماری برای بازنمایی داده** است.

واژهٔ **REST** کوته‌نوشت **Representational State Transfer** است — تحت‌اللفظی *انتقال وضعیت یک بازنمایی*.

> [!important] REST یک پروتکل و نه یک استاندارد نیست
> REST یک **مجموعه از قیدهای معماری (architectural constraints)** است. نمی‌توان آن را به‌عنوان یک پروتکل یا استاندارد توصیف کرد. طراحان API ممکن است REST را از راه‌های بسیار متفاوت اعمال کنند.

## قیدهای پشت این سبک

| قید | معنا |
| ---------- | ------- |
| **Client–Server** | دغدغه‌های UI را از دغدغه‌های ذخیره‌سازی داده جدا کن |
| **Stateless** | هر request همه‌چیز لازم برای فهم خودش را حمل می‌کند |
| **Cacheable** | پاسخ‌ها باید اعلام کنند قابل cache کردن هستند یا نه |
| **Uniform Interface** | resourceها با URI شناسایی و از طریق بازنمایی‌ها دستکاری می‌شوند |
| **Layered System** | واسطه‌ها (proxyها، gatewayها) برای client نامرئی‌اند |
| **Code on Demand** *(اختیاری)* | سرورها می‌توانند کد اجرایی به client بفرستند |

## REST در برابر RESTful API

`REST API` — که **RESTful API** هم نامیده می‌شود — یک API است که **با سبک معماری REST مطابقت دارد** و به شما امکان می‌دهد با web serviceهای RESTful ارتباط بگیرید.

> [!tip] خوانش عملی
> در کار روزمره، «RESTful» بیشتر یعنی: **اسم‌ها در URL، فعل‌ها از HTTP، کدهای وضعیت برای نتایج، JSON برای بازنمایی**.

---

**قبلی:** [[06 - API Use Cases (Part 3)]] · **بعدی:** [[08 - What is a RESTful API]]

#rest-api/rest
