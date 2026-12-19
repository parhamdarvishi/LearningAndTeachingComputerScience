---
title: کاربردهای API (قسمت ۲)
lang: fa
dir: rtl
chapter: 5
section: مبانی
tags:
  - rest-api
  - aspnet-core
  - use-cases
  - soap
  - grpc
created: 2026-12-19
---

> [!abstract] فصل ۰۵ — مبانی
> چه زمانی **SOAP** و **gRPC** ابزار درست‌اند به‌جای REST.

# ۰۵ — کاربردهای API — قسمت ۲

## 🟣 SOAP (Simple Object Access Protocol)

> یک پروتکل برای تبادل اطلاعات ساختاریافته در web serviceها، با استفاده از **XML**.

**برای این کارها استفاده کنید:**

- web serviceهایی که به **امنیت بالا** و **قابلیت‌اعتماد تراکنشی** نیاز دارند.
- سرویس‌های **سطح enterprise** که **ACID compliance** و مقاومت در آن‌ها الزامی است.

> [!warning] SOAP نمرده است
> بانکداری، بیمه و integrationهای دولتی همچنان به SOAP تکیه می‌کنند چون **WS-Security**، **WS-AtomicTransaction** و یک contract سخت‌گیرانهٔ ماشین‌خوان (WSDL) دارند.

## 🟣 gRPC (gRPC Remote Procedure Calls)

> یک framework RPC همه‌منظوره و open-source با عملکرد بالا که توسط **Google** توسعه داده شده.

**برای این کارها استفاده کنید:**

- معماری‌های **microservic**ی که ارتباط کارآمد بین سرویس‌ها در آن‌ها حیاتی است.
- **Streaming** داده بین client و server در اپلیکیشن‌های real-time.

## مقایسهٔ contract-first

| نگرانی | SOAP | gRPC |
| ------- | ---- | ---- |
| Contract | WSDL (XML) | فایل `.proto` |
| Payload | XML (پرحجم) | Protocol Buffers (binary فشرده) |
| Transport | HTTP (معمولاً) | HTTP/2 (الزامی) |
| پشتیبانی مرورگر | بله | محدود (نیازمند gRPC-Web) |
| Streaming | بومی نیست | Unary، server، client و bidirectional |

---

**قبلی:** [[04 - API Use Cases (Part 1)]] · **بعدی:** [[06 - API Use Cases (Part 3)]]

#rest-api/use-cases
