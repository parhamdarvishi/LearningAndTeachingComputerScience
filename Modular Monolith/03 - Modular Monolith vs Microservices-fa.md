---
title: Modular Monolith در برابر Microservices
lang: fa
dir: rtl
chapter: 3
section: مبانی و مقایسه
tags:
  - modular-monolith
  - microservices
  - comparison
  - deployment
created: 2026-12-19
---

> [!abstract] فصل ۳ — مبانی و مقایسه
> Modular Monolith و Microservices هر دو هدف‌شان **جداسازی مسئولیت‌های business** است. تفاوت اصلی‌شان در **مرزهای deployment و runtime** است: یکی یک اپلیکیشن با چند ماژول، دیگری چند سرویس مستقل روی شبکه.

# ۳ — Modular Monolith در برابر Microservices

## مقایسه

| جنبه | Modular Monolith | Microservices |
|---|---|---|
| Deployment | یک اپلیکیشن | سرویس‌ها مستقلاً deploy می‌شوند |
| Runtime | معمولاً یک process | چند process |
| ارتباط | فراخوانی in-process، contractها یا eventهای in-process | network callها و messaging |
| داده | می‌تواند یک database فیزیکی با مالکیت و isolation در سطح ماژول داشته باشد | هر سرویس باید داده خودش را مالک باشد |
| Scaling | اپلیکیشن را به‌صورت کل scale می‌کنید | سرویس‌ها می‌توانند مستقل scale شوند |
| عملیات | معمولاً ساده‌تر | نیازمند عملیات distributed-system است |
| مرز failure | یک failure در سطح process می‌تواند کل اپلیکیشن را درگیر کند | سرویس‌ها می‌توانند مستقل fail شوند، هرچند failureها می‌توانند propagate کنند |

> [!tip] خلاصهٔ ردیف‌ها
> **Deployment، Runtime، ارتباط و داده** چهار ردیفی هستند که همه‌چیز را از هم جدا می‌کنند. اگر پاسخ‌های شما در این چهار ردیف به «یک اپلیکیشن» نزدیک‌تر است، Modular Monolith را جدی بگیرید.

## چرا Modular Monolith را انتخاب کنیم؟

> [!quote] عیناً
> این معماری می‌تواند **مرزهای داخلی روشن** را بدون اینکه فوراً **network communication، service discovery، distributed tracing، pipelineهای deployment برای چندین سرویس** و سایر دغدغه‌های عملیاتی را وارد کند، فراهم کند.

## آیا Modular Monolith می‌تواند Microservices شود؟

> [!quote] عیناً
> **احتمالاً بله.** مرزهای ماژولیِ به‌خوبی تعریف‌شده می‌توانند استخراج آینده را آسان‌تر کنند. با این حال، استخراج **خودکار نیست**. ممکن است به تغییراتی در **ارتباط، مالکیت داده، تراکنش‌ها، deployment، قابلیت‌اعتماد و observability** نیاز داشته باشد.

```text
 Modular Monolith                       Microservices
 ┌───────────┬───────────┐              ┌───────┐   ┌───────┐
 │  Module   │  Module   │   ──►        │ Svc A │   │ Svc B │
 │  A        │  B        │  استخراج     │ + DB  │   │ + DB  │
 └─────┬─────┴─────┬─────┘              └───┬───┘   └───┬───┘
       │ contract  │                        │  network │
```
> استخراج یک **تصمیم مهندسی** است: مرز خوب شرایط را آماده می‌کند، اما خودش سرویس نمی‌سازد.

## نکتهٔ کلیدی

> [!quote] عیناً
> **Microservices را فقط به این دلیل که اپلیکیشن featureهای زیادی دارد انتخاب نکنید.** **deployment مستقل، scaling، مالکیت تیم و نیازهای عملیاتی** باید پیچیدگی اضافه را توجیه کنند.

> [!danger] تلهٔ رایج
> «feature زیاد = سرویس زیاد» یک استدلال معماری نیست. تعداد featureها **مرز** تعیین نمی‌کند؛ **business capabilityها** و **نیازهای غیرfunctional** تعیین می‌کنند.

## این مسیر به کجا می‌رسد

> [!info] بعدی
> از مقایسهٔ سطح بالا به واحد اصلی این معماری می‌رویم → [[04 - Modules and Module Boundaries]].

> [!info] مرتبط
> - [[10 - Registering Modules in ASP.NET Core]]
> - [[12 - Advantages and Trade-offs]]
> - [[13 - When to Choose a Modular Monolith]]

---

**قبلی:** [[02 - Traditional Monolith vs Modular Monolith]] · **فهرست:** [[00 - Index]] · **بعدی:** [[04 - Modules and Module Boundaries]]

#modular-monolith/foundations
