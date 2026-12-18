---
title: Steady State
lang: fa
dir: rtl
chapter: 10
section: پایداری سیستم
tags:
  - microservices
  - stability
  - resilience
created: 2026-11-15
---

> [!abstract] فصل ۱۰ — پایداری سیستم
> **برای هر چیزی که به آن فکر می‌کنید، به عکسش هم فکر کنید.** هر مکانیزم رشد به یک مکانیزم تخلیهٔ متناظر نیاز دارد — وگرنه سیستم پایدار نیست، فقط هنوز زود است.

# ۱۰ — Steady State

## قاعده

> [!important] تک‌قاعده
> **هر چه رشد می‌کند باید کاهش هم پیدا کند.** برای هر «پر کردن»، «خالی کردن» را **در همان release** طراحی کنید — نه به‌عنوان یک تیکت بعدی.

## دو ستون

```text
        GROWTH  (what fills the system)          DRAIN  (the opposite)
   ┌────────────────────────────────┐      ┌────────────────────────────────┐
   │ disk filling up                │      │ log rotation                   │
   │ database slowing down          │      │ data purge                     │
   │ I/O errors                     │      │ cache eviction                 │
   │ latency increasing             │      │ queue consumer                 │
   │ server crashing                │      │ (back-pressure, capacity)      │
   └────────────────────────────────┘      └────────────────────────────────┘
      symptom you notice in prod               the mechanism that prevents it
```

| نشانهٔ رشد | واقعاً چه چیزی انباشته می‌شود | تخلیه‌ای که فراموش کردید |
| -------------- | ----------------------------- | -------------------- |
| **پر شدن دیسک** | logها، فایل‌های موقت، snapshotها | **log rotation**، **data purge**، retention policy |
| **کند شدن دیتابیس** | ردیف‌ها، indexها، dead tupleها، جدول‌های بی‌کران | **data purge**، archival، partitioning |
| **خطاهای I/O** | دیسک در سقفش، write amplification | retention + نوشتن‌های کوچک‌تر + capacity limitها |
| **افزایش latency** | queueهای رشدیابنده، poolهای اشباع، cache missها | ببینید [[11 - Fail Fast]] و [[06 - Bulkhead Pattern]] |
| **crash سرور** | حافظه / اتصال‌هایی که هرگز آزاد نمی‌شوند | **cache eviction**، lifetime اتصال، leak detection |

> [!tip] این کجا در microservices گاز می‌گیرد
> سرویسی که event *منتشر* می‌کند اما consumer آماده ندارد، یا cacheی بدون eviction policy، یک **نقض Steady State** است — و معمولاً روز دوشنبه، در production، در بدترین زمان ممکن متوجهش می‌شوید.

> [!warning] «ماه‌ها است اجرا می‌شود» اثبات نیست
> رشد بی‌کران تا وقتی کشنده نشود نامرئی است: ۴۰ گیگ log روی دیسک ۵۰۰ گیگی خوب به نظر می‌رسد تا وقتی یک حادثه نرخ log را دو برابر کند. steady state یک استدلال **نرخ** است (ورودی ≈ خروجی)، نه مشاهده‌ای که «هنوز هیچ چیزی نشکسته».

همچنین ببینید: [[09 - System Stability Factors]] برای فاکتور پایداری دیگر، یعنی fiddling دستی.

---

**قبلی:** [[09 - System Stability Factors]] · **فهرست:** [[00 - Index]] · **بعدی:** [[11 - Fail Fast]]

#microservices/stability
