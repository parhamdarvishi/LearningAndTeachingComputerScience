---
title: Domain-Driven Design — فهرست
lang: fa
dir: rtl
tags:
  - ddd
  - index
created: 2026-11-14
---

> [!abstract] Domain-Driven Design — مقابله با پیچیدگی
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **DDD**: از **تاریخچه و بحران نرم‌افزار**، از راه **domainها و subdomainها**، **Ubiquitous Language**، **Bounded Contextها** و **Context Mapping**، تا **الگوهای business logic**، **Entityها**، **Value Objectها**، **Aggregateها** و **Domain Eventها**.
>
> **۴۵ یادداشت** · دقیقاً به ترتیب مطالب اصلی · همه‌ی متن‌های فارسی به انگلیسی بازنویسی شده‌اند.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 ۱. مبانی · `01 – 05`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - References]] |
| 02 | [[02 - History]] |
| 03 | [[03 - What is DDD]] |
| 04 | [[04 - DDD vs Microservices]] |
| 05 | [[05 - Strategic vs Tactical Design]] |

## 🟦 ۲. Domain · `06 – 12`

| # | یادداشت |
| :-: | ---- |
| 06 | [[06 - What is a Domain]] |
| 07 | [[07 - Business Domain]] |
| 08 | [[08 - Subdomains]] |
| 09 | [[09 - Core Subdomain]] |
| 10 | [[10 - Generic Subdomain]] |
| 11 | [[11 - Supporting Subdomain]] |
| 12 | [[12 - Subdomain Distilling]] |

## 🟩 ۳. Model و Language · `13 – 15`

| # | یادداشت |
| :-: | ---- |
| 13 | [[13 - Communication with Domain Experts]] |
| 14 | [[14 - Ubiquitous Language]] |
| 15 | [[15 - What is a Model]] |

## 🟨 ۴. Bounded Context · `16 – 20`

| # | یادداشت |
| :-: | ---- |
| 16 | [[16 - Bounded Context (Part 1)]] |
| 17 | [[17 - Bounded Context (Definition)]] |
| 18 | [[18 - Bounded Context Criteria]] |
| 19 | [[19 - Bounded Context (Martin Fowler)]] |
| 20 | [[20 - Bounded Context vs Subdomain]] |

## 🟧 ۵. Context Mapping · `21 – 27`

| # | یادداشت |
| :-: | ---- |
| 21 | [[21 - Integration of Bounded Contexts]] |
| 22 | [[22 - Partnership]] |
| 23 | [[23 - Shared Kernel]] |
| 24 | [[24 - Conformist]] |
| 25 | [[25 - Anti-Corruption Layer]] |
| 26 | [[26 - Open-Host Service]] |
| 27 | [[27 - Bubble Context]] |

## 🟥 ۶. Implementing Business Logic · `28 – 32`

| # | یادداشت |
| :-: | ---- |
| 28 | [[28 - Life Cycle of Domain Objects]] |
| 29 | [[29 - Implementing Business Logic]] |
| 30 | [[30 - Transaction Script]] |
| 31 | [[31 - Transaction Script Problems]] |
| 32 | [[32 - Active Record]] |

## 🟪 ۷. Tactical Design · `33 – 37`

| # | یادداشت |
| :-: | ---- |
| 33 | [[33 - Domain Model]] |
| 34 | [[34 - Entities]] |
| 35 | [[35 - Value Objects]] |
| 36 | [[36 - Storing Value Objects in DB]] |
| 37 | [[37 - Value Objects in Clean Architecture]] |

## 🟦 ۸. Aggregateها · `38 – 41`

| # | یادداشت |
| :-: | ---- |
| 38 | [[38 - Aggregates]] |
| 39 | [[39 - Why Aggregates]] |
| 40 | [[40 - Communication between Aggregates]] |
| 41 | [[41 - Golden Rules]] |

## 🟩 ۹. Eventها و Serviceها · `42 – 45`

| # | یادداشت |
| :-: | ---- |
| 42 | [[42 - Domain Events]] |
| 43 | [[43 - Domain Services]] |
| 44 | [[44 - Complexity]] |
| 45 | [[45 - DDD Cycle]] |

## ⬛ پیوست

| # | یادداشت |
| :-: | ---- |
| — | [[46 - Style Snippet]] *(CSS اختیاری این پوشه)* |
| — | [[Domain Driven Design]] *(مطالب منبع اصلی)* |

---

> [!tip] شیوه‌ی خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#ddd/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] استایل‌دهی
> برای snippet اختیاری `ddd-notes.css` به [[46 - Style Snippet]] نگاه کنید — این snippet calloutهای رنگی، headingهای کارت‌مانند، راه‌راه شدن جدول‌ها و palette آرام‌تری برای code اضافه می‌کند.

> [!note] سیاست ترجمه
> فایل اصلی ترکیبی از انگلیسی و فارسی است (و راست‌به‌چپ نوشته شده بود). در این یادداشت‌ها **هر جمله‌ی فارسی به انگلیسی بازنویسی شده است**؛ اصطلاح فارسی فقط جایی که واژه‌ی کلیدی قابل‌شناسایی است حفظ می‌شود، و هرگز داخل code، جدول‌ها یا متن انگلیسی جاری نمی‌آید.
>
> نسخه‌ی `-fa` هر یادداشت، ترجمه‌ی فارسی همان مطالب است: **اصطلاحات تخصصی حوزه‌ی کامپیوتر به انگلیسی نگه داشته شده‌اند** و متن به‌صورت راست‌به‌چپ (`dir: rtl`) ارائه می‌شود.

#ddd/index
