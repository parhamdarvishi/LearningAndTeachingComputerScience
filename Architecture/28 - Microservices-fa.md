---
title: Microservices
lang: fa
dir: rtl
chapter: 28
section: Microservices
tags:
  - architecture
  - microservices
  - martin-fowler
created: 2026-11-15
---

> [!abstract] فصل ۲۸ — Microservices
> در microservices یک **service call** جای یک **method call** را می‌گیرد. یک microservice یک **component مستقلِ قابل deploy با دامنهٔ محدود** است که از طریق **ارتباط پیام‌محور** قابلیت هم‌کاری را پشتیبانی می‌کند؛ این معماری سبکی از مهندسی سیستم‌های نرم‌افزاری **به‌شدت خودکار و تحول‌پذیر** است که از سرویس‌های **هم‌راستا با قابلیت‌ها** ساخته شده.

# ۲۸ — Microservices

## Service call به‌جای method call

> [!important] تغییر
> در این معماری یک **method call** را به یک **service call** تبدیل کردیم.

```text
   Monolith                          Microservices
   ────────                          ─────────────
   order.Place()       ──►           POST /orders  (or OrderPlaced event)
   in-process, instant               over the network, may fail, may be slow
```

همین یک جمله، منشأ همهٔ مسائل microservice در این مطالب هم است — latency، خطای جزئی، سازگاری داده:

## تعریف‌ها

> [!quote] Martin Fowler
> رویکردی برای توسعهٔ یک application واحد به‌عنوان **مجموعه‌ای از سرویس‌های کوچک**، که هر کدام در **پردازش خودش** اجرا می‌شود و با **مکانیزم‌های lightweight** ارتباط برقرار می‌کند […] گرد **قابلیت‌های business** ساخته شده و توسط ماشین‌آلات deployment کاملاً خودکار **مستقل قابل deploy** است.

> [!quote] تعریف دوم
> یک microservice یک **component مستقلِ قابل deploy با دامنهٔ محدود** است که **هم‌کاری از طریق ارتباط پیام‌محور** را پشتیبانی می‌کند. Microservice architecture سبکی از مهندسی سیستم‌های نرم‌افزاری **به‌شدت خودکار و تحول‌پذیر** است که از microserviceهای **هم‌راستا با قابلیت‌ها** ساخته شده.

| عبارت | پیامد عینی |
| ------ | -------------------- |
| *مجموعه‌ای از سرویس‌های کوچک* | deployableهای بسیار، نه یک |
| *پردازش خودش* | جداسازی خرابی — و مرزهای شبکه |
| *مکانیزم‌های lightweight* | HTTP/REST، gRPC، messaging → **[[00 - Index\|ASP.net Core gRPC]]** |
| *قابلیت‌های business* | هم‌راستا با دامنه، نه با لایه‌ها |
| *مستقل قابل deploy* | خط لولهٔ CI/CD برای هر سرویس |
| *deployment کاملاً خودکار* | خودکارسازی یک **پیش‌نیاز** است، نه امتیاز اضافه |
| *تحول‌پذیر* | می‌توانید یک سرویس را بدون release بزرگ تغییر دهید |

> [!warning] چه چیزی می‌خرید
> Microservices **deploy مستقل و مقیاس** را می‌خرند، و از شما بهای **یک سیستم distributed** را می‌گیرند: network latency، خطای جزئی، سازگاری نهایی، observability و operations. ببینید [[16 - Laws of Software Architecture]].

> [!info] بعدی
> پیش‌نیازها قبل از نوشتن نخستین سرویس → [[29 - Up and Running Steps]].

---

**قبلی:** [[27 - CQRS and MediatR]] · **فهرست:** [[00 - Index]] · **بعدی:** [[29 - Up and Running Steps]]

#architecture/microservices
