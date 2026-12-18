---
title: Microservices — فهرست
lang: fa
dir: rtl
tags:
  - microservices
  - index
created: 2026-11-15
---

> [!abstract] Microservices — طراحی سرویس‌های مستقلاً قابل استقرار
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **microservices**: از **اینکه یک microservice واقعاً چیست**، از راه **کاتالوگ design patternها**، **decomposition** و **مهاجرت Strangler**، تا **resilience patternها** (Bulkhead، Circuit Breaker، Sidecar)، **پایداری سیستم** (Steady State، Fail Fast)، **دغدغه‌های Web API service** که هر microservice به ارث می‌برد، **data integration**، **deployment**، و در پایان **SOA**، **Sharding**، **Correlation ID** و **inter-service communication**.
>
> **۱۷ یادداشت** · دقیقاً به ترتیب مطالب منبع · همه‌ی متن‌های فارسی به انگلیسی بازنویسی شده‌اند.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 ۱. مبانی · `01 – 02`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - What is a Microservice]] |
| 02 | [[02 - Design Patterns Catalog]] |

## 🟦 ۲. Decomposition و مهاجرت · `03 – 05`

| # | یادداشت |
| :-: | ---- |
| 03 | [[03 - Decomposition Pattern]] |
| 04 | [[04 - Decompose by Business Capability]] |
| 05 | [[05 - Strangler Pattern]] |

## 🟩 ۳. Resilience Patternها · `06 – 08`

| # | یادداشت |
| :-: | ---- |
| 06 | [[06 - Bulkhead Pattern]] |
| 07 | [[07 - Circuit Breaker]] |
| 08 | [[08 - Sidecar Pattern]] |

## 🟨 ۴. پایداری سیستم · `09 – 11`

| # | یادداشت |
| :-: | ---- |
| 09 | [[09 - System Stability Factors]] |
| 10 | [[10 - Steady State]] |
| 11 | [[11 - Fail Fast]] |

## 🟧 ۵. ساختن سرویس · `12 – 13`

| # | یادداشت |
| :-: | ---- |
| 12 | [[12 - Web API Service Concerns]] |
| 13 | [[13 - Data Integration]] |

## 🟥 ۶. Deployment و دغدغه‌های توزیع‌شده · `14 – 17`

| # | یادداشت |
| :-: | ---- |
| 14 | [[14 - Monolithic vs Microservice Deployment]] |
| 15 | [[15 - Sharding and Correlation ID]] |
| 16 | [[16 - Service-Oriented Architecture]] |
| 17 | [[17 - Inter-Service Communication]] |

## ⬛ پیوست

| # | یادداشت |
| :-: | ---- |
| — | [[18 - Style Snippet]] *(CSS اختیاری این پوشه)* |
| — | [[Microservice]] *(مطالب منبع اصلی)* |

---

> [!tip] شیوهٔ خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#microservices/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] استایل‌دهی
> برای snippet اختیاری `microservice-notes.css` به [[18 - Style Snippet]] نگاه کنید — این snippet calloutهای رنگی، headingهای کارت‌مانند، جدول‌های زبرا و palette آرام‌تری برای code اضافه می‌کند.

> [!note] سیاست ترجمه
> فایل اصلی انگلیسی و فارسی را ترکیب کرده است (و راست‌به‌چپ نوشته شده بود). در این یادداشت‌ها **هر جملهٔ فارسی به انگلیسی بازنویسی شده است**؛ اصطلاح فارسی فقط جایی نگه داشته شده که کلمهٔ کلیدی‌ای است که ارزش شناختن دارد، و هرگز داخل code، جدول‌ها یا متن انگلیسی جاری نیست.

#microservices/index
