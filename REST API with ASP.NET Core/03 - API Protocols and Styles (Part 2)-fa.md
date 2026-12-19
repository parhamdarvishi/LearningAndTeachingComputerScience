---
title: پروتکل‌ها و سبک‌های API (قسمت ۲)
lang: fa
dir: rtl
chapter: 3
section: مبانی
tags:
  - rest-api
  - aspnet-core
  - protocols
  - api-design
created: 2026-12-19
---

> [!abstract] فصل ۰۳ — مبانی
> نیمهٔ دوم فهرست سبک‌های API: پروتکل‌های **event-driven**، **real-time**، **RPC** و **messaging**.

# ۰۳ — پروتکل‌های API (یا سبک‌های API) — قسمت ۲

| # | سبک | شهود یک‌خطی |
| :-: | ----- | ------------------ |
| 6 | **Event-Driven Architecture (EDA)** | سیستم‌ها از طریق eventها ارتباط برقرار می‌کنند، که آن‌ها را loosely coupled و scalable نگه می‌دارد. |
| 7 | **WebSockets** | chat real-time یا ویرایش مشارکتی — ارتباط دوطرفه بین client و server روی یک اتصال. |
| 8 | **Simple Object Access Protocol (SOAP)** | مجموعه‌ای از قواعد ساختاریافته برای ارتباط؛ قابل‌اعتماد و امن برای سناریوهای خاص. |
| 9 | **gRPC (Remote Procedure Calls)** | با عملکرد بالا و کارآمد؛ از **Protocol Buffers** برای ارتباط سریع‌تر service-to-service استفاده می‌کند. |
| 10 | **Message Queuing Telemetry Transport (MQTT)** | پروتکل سبک که با دستگاه‌های IoT و ارتباط کم‌latency عالی است. |
| 11 | **Advanced Message Queuing Protocol (AMQP)** | چندمنظوره و پرارزش؛ ایده‌آل برای سیستم‌های messaging قابل‌توسعه و مقاوم. |

## مقایسهٔ سریع

| سبک | جهت | فرمت payload | تناسب بهتر |
| ----- | --------- | -------------- | -------- |
| **EDA** | Event → subscriber | متغیر | microserviceهای decoupled |
| **WebSockets** | دوطرفه (full-duplex) | فریم‌ها (متن/binary) | chat، همکاری زنده |
| **SOAP** | Request/Response | XML | enterprise، ACID، WS-Security |
| **gRPC** | Unary / streaming | Protocol Buffers (binary) | سرویس‌های داخلی پرthroughput |
| **MQTT** | Pub/Sub | binary، بسته‌های ریز | IoT، شبکه‌های محدود |
| **AMQP** | Pub/Sub + queueها | binary | message brokerهای enterprise |

---

**قبلی:** [[02 - API Protocols and Styles (Part 1)]] · **بعدی:** [[04 - API Use Cases (Part 1)]]

#rest-api/protocols
