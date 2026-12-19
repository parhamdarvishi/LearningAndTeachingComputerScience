---
title: SSL در برابر TLS (قسمت ۱)
lang: fa
dir: rtl
chapter: 76
section: Security
tags:
  - rest-api
  - aspnet-core
  - security
  - tls
  - ssl
created: 2026-12-19
---

> [!abstract] فصل ۷۶ — Security
> چطور یک اتصال امن برقرار می‌شود — گام‌های **۱ تا ۲** از handshake.

# ۷۶ — SSL در برابر TLS — قسمت ۱

## تفاوت در یک جمله

> **SSL** (Secure Sockets Layer) و **TLS** (Transport Layer Security) **پروتکل‌های رمزنگاری** هستند که برای **ارتباط امن روی شبکه** طراحی شده‌اند. **TLS جانشین SSL است** و **آسیب‌پذیری‌های** موجود در SSL را برطرف کرده است.

برای فهم تفاوت‌ها، بیایید جریان ارسال داده با این پروتکل‌ها را طی کنیم:

## ۱) شروع ارتباط

> **SSL و TLS:** پیش از فرستادن داده، باید ابتدا یک اتصال برقرار شود. هر دو پروتکل در این مرحله بسیار مشابه کار می‌کنند. client و server یک اتصال برقرار می‌کنند، معمولاً روی **پورت 443** برای ترافیک وب (پورت پیش‌فرض HTTPS).

```text
Client                                Server
  │ ── TCP connect (port 443) ───────► │
  │ ◄──────── TCP ack ─────────────── │
```

## ۲) پیام‌های ClientHello و ServerHello

> بعد از برقراری اتصال، client و server باید روی **تنظیمات امنیتی توافق کنند**.

| پروتکل | client می‌فرستد | server پاسخ می‌دهد |
| -------- | ------------ | --------------- |
| **SSL** | فهرستی از **cipher suiteهای** پشتیبانی‌شده و تنظیمات دیگر | پاسخی که **نسخهٔ SSL**، cipher suiteها و تنظیمات دیگر را انتخاب می‌کند |
| **TLS** | همراه با cipher suiteها و تنظیمات پشتیبانی‌شده، client می‌تواند یک **«key share»** هم برای **Diffie-Hellman (DH)** یا **Elliptic Curve Diffie-Hellman (ECDH)** بفرستد (اگر پشتیبانی شود) | پاسخی که **نسخهٔ TLS**، cipher suiteها و تنظیمات دیگر را انتخاب می‌کند |

> [!info] چرا key share مهم است
> در TLS 1.3، client گروه key-exchange را حدس می‌زند و کلید عمومی DH/ECDH خودش را فوراً می‌فرستد — همین چیزی است که handshake یک-RTT را ممکن می‌کند. SSL چنین مکانیزمی نداشت، پس round-tripهای اضافه لازم داشت.

> [!warning] SSL منسوخ است
> SSL 2.0 و 3.0 شکسته‌اند (POODLE، DROWN). هرگز آن‌ها را فعال نکنید؛ سرورهای مدرن فقط **TLS 1.2 و TLS 1.3** صحبت می‌کنند.

---

**قبلی:** [[73 - HTTPS, TLS and HSTS]] · **بعدی:** [[77 - SSL vs TLS (Part 2)]]

#rest-api/tls
