---
title: سبک Service-Based Architecture
lang: fa
dir: rtl
chapter: 12
section: سبک‌های اصلی معماری
tags:
  - architecture
  - architecture-style
  - service-based
  - shared-database
created: 2026-11-15
---

> [!abstract] فصل ۱۲ — سبک‌های اصلی معماری
> **Service-based architecture** یک **ترکیبی از microservices architecture style** و یکی از **عمل‌گراترین** سبک‌هاست: distributed، اما بدون پیچیدگی و هزینهٔ microservices یا event-driven architecture. معمولاً از یک **پایگاه دادهٔ مرکزی مشترک** استفاده می‌کند.

# ۱۲ — سبک Service-Based Architecture

## سبک

> [!important] تعریف
> **Service-based architecture** ترکیبی از microservices architecture style است و یکی از **عمل‌گراترین** سبک‌های معماری به حساب می‌آید، تا حد زیادی به‌خاطر **انعطاف‌پذیری معماری‌اش**. گرچه یک معماری **distributed** است، همان سطح از پیچیدگی و هزینهٔ سایر معماری‌های distributed مثل microservices یا event-driven architecture را ندارد، که آن را به انتخابی بسیار محبوب برای بسیاری از **applicationهای business** تبدیل کرده است.
>
> **یک جنبهٔ مهم** service-based architecture این است که معمولاً از یک **پایگاه دادهٔ مرکزی مشترک** استفاده می‌کند.

```text
                     ┌────────────────────┐
                     │   User Interface   │
                     └─────────┬──────────┘
              ┌──────────────┬─┴────────────┬──────────────┐
        ┌─────▼─────┐  ┌─────▼─────┐  ┌─────▼─────┐  ┌─────▼─────┐
        │ Service 1 │  │ Service 2 │  │ Service 3 │  │ Service 4 │
        │ (domain)  │  │ (domain)  │  │ (domain)  │  │ (domain)  │
        └─────┬─────┘  └─────┬─────┘  └─────┬─────┘  └─────┬─────┘
              └──────────────┴───────┬──────┴──────────────┘
                              ┌──────▼──────┐
                              │  Database   │  ← centrally shared
                              └─────────────┘
```

## Trade-offها

| نقطهٔ قوت | هزینه |
| -------- | ---- |
| **سرویس‌های کمتر** → hops شبکه کمتر، استدلال آسان‌تر | **پایگاه دادهٔ مشترک** = schema مشترک = coupling |
| deployment توزیع‌شده و autonomy coarse-grained | تغییر پایگاه داده نیاز به **هماهنگی بین سرویس‌ها** دارد |
| بسیار ارزان‌تر از microservices | در سطح داده مستقل قابل deploy نیست |
| آشنا برای تیم‌های application business | می‌تواند به یک *«distributed monolith»* منحرف شود |

> [!warning] پایگاه دادهٔ مشترک همان تصمیم واقعی است
> چون هر سرویس همان schema را می‌خواند، تغییر نام یک ستون به یک رخداد **چندتیمی** تبدیل می‌شود. این دقیقاً همان مسئلهٔ مالکیت است که microservices با [[31 - Microservice Design Concerns|data isolation]] حل می‌کنند — با قیمتی بسیار بالاتر.

> [!tip] قاعدهٔ سرانگشتی
> **service-based** را انتخاب کنید وقتی به *مقداری* distribution نیاز دارید (scaling مستقل چند بخش، autonomy تیم) اما characteristic **time/budget** هنوز هزینهٔ عملیاتی microservices را رد می‌کند.

> [!info] بعدی
> سبک distributed async → [[13 - Event-Driven Architecture Style]].

---

**قبلی:** [[11 - Microkernel Architecture Style]] · **فهرست:** [[00 - Index]] · **بعدی:** [[13 - Event-Driven Architecture Style]]

#architecture/styles
