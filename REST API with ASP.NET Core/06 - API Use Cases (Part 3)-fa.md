---
title: کاربردهای API (قسمت ۳)
lang: fa
dir: rtl
chapter: 6
section: مبانی
tags:
  - rest-api
  - aspnet-core
  - use-cases
  - websockets
  - mqtt
created: 2026-12-19
---

> [!abstract] فصل ۰۶ — مبانی
> پروتکل‌های real-time، دوطرفه و شبکه‌های محدود: **WebSockets** و **MQTT**.

# ۰۶ — کاربردهای API — قسمت ۳

## 🟣 WebSockets

> یک پروتکل ارتباطی که کانال‌های ارتباطی **full-duplex** را روی **یک اتصال TCP واحد** فراهم می‌کند.

**برای این کارها استفاده کنید:**

- ساخت اپلیکیشن‌های **real-time و تعاملی** مثل سیستم‌های chat و به‌روزرسانی‌های زندهٔ ورزشی.
- پیاده‌سازی **notificationها** و **feedهای real-time** در web applicationها.

## 🟣 MQTT (Message Queuing Telemetry Transport)

> یک پروتکل messaging سبک که برای شبکه‌های **کم‌پهنای‌باند، پرlatency یا نامطمئن** طراحی شده.

**برای این کارها استفاده کنید:**

- اپلیکیشن‌های **Internet of Things (IoT)**، که در آن‌ها دستگاه‌ها باید زیر محدودیت پهنای باند ارتباط برقرار کنند.
- **Messaging در اپ‌های موبایل** که پهنای باند شبکه در آن‌ها محدود یا متغیر است.

## تفاوت handshake

```text
WebSockets                        MQTT
──────────                        ────
TCP connect                       TCP/TLS connect
HTTP Upgrade: websocket    ──►    CONNECT packet (client id, credentials)
101 Switching Protocols           CONNACK (session present)
Bidirectional frames         ◄─►  PUBLISH / SUBSCRIBE on topics
```

> [!info] چرا دو پروتکل و نه یکی؟
> **WebSockets** یک اتصال پایدار مرورگر با شبکهٔ قابل‌اعتماد را فرض می‌کنند. **MQTT** پیوندهای شکننده و مصرف‌محور (سنسورها، سیم‌کارت‌ها) را فرض می‌کند — پس سطح‌های QoS، پیام‌های retained و last-will را اضافه می‌کند تا از قطع ارتباط جان سالم به در ببرد.

---

**قبلی:** [[05 - API Use Cases (Part 2)]] · **بعدی:** [[07 - What is REST]]

#rest-api/use-cases
