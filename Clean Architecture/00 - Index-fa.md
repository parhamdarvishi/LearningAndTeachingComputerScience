---
title: Clean Architecture — فهرست
lang: fa
dir: rtl
tags:
  - clean-architecture
  - index
created: 2026-11-14
---

> [!abstract] Clean Architecture — ساختاری لایه‌ای با dependency rule
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **Clean Architecture**: از **اینکه architecture pattern چیست** و **چهار لایه**، از راه **مزایا و هزینه‌ها**، **dependency rule** و لایهٔ **Domain** (**Entities**، **Value Objects**، **Aggregates**)، تا لایه‌های **Application**، **Infrastructure** و **Presentation**، پروژهٔ **Contracts** و **اصول package cohesion**.
>
> **۲۰ یادداشت** (۱۸ فصل + یک ضمیمهٔ استایل) · دقیقاً به ترتیب مطالب اصلی · همهٔ متن‌های فارسی به انگلیسی بازنویسی شده‌اند.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 ۱. مبانی · `01 – 04`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - What is Clean Architecture]] |
| 02 | [[02 - The Four Layers]] |
| 03 | [[03 - Advantages and Disadvantages]] |
| 04 | [[04 - The Dependency Rule]] |

## 🟦 ۲. لایهٔ Domain · `05 – 08`

| # | یادداشت |
| :-: | ---- |
| 05 | [[05 - Domain Layer]] |
| 06 | [[06 - Entities]] |
| 07 | [[07 - Value Objects]] |
| 08 | [[08 - Storing Value Objects in the Database]] |

## 🟩 ۳. Aggregateها · `09 – 11`

| # | یادداشت |
| :-: | ---- |
| 09 | [[09 - Aggregate]] |
| 10 | [[10 - Why Aggregates]] |
| 11 | [[11 - Golden Rules]] |

## 🟨 ۴. لایهٔ Application · `12 – 13`

| # | یادداشت |
| :-: | ---- |
| 12 | [[12 - Application Layer]] |
| 13 | [[13 - Application Contracts]] |

## 🟧 ۵. لایه‌های بیرونی · `14 – 15`

| # | یادداشت |
| :-: | ---- |
| 14 | [[14 - Infrastructure Layer]] |
| 15 | [[15 - Presentation Layer]] |

## 🟥 ۶. اصول Package · `16 – 17`

| # | یادداشت |
| :-: | ---- |
| 16 | [[16 - Stable Dependency and Stable Abstraction]] |
| 17 | [[17 - Principle of Package Cohesion]] |

## ⬛ Appendix

| # | یادداشت |
| :-: | ---- |
| 18 | [[18 - Tooling and NDepend]] |
| 19 | [[19 - Style Snippet]] *(CSS اختیاری برای این پوشه)* |
| — | [[Clean Architecture]] *(مطالب منبع اصلی)* |

---

> [!tip] شیوهٔ خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#clean-architecture/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] استایل‌دهی
> برای دیدن snippet اختیاری `clean-architecture-notes.css` به [[19 - Style Snippet]] نگاه کنید — همین حالا در `.obsidian/snippets/` نصب شده و یک palette رنگی Clean Architecture، calloutهای رنگی‌شده بر اساس لایه، headingهای کارت‌مانند و palette آرام‌تر برای code را به این پوشه اضافه می‌کند.

> [!note] سیاست ترجمه
> فایل اصلی انگلیسی و فارسی را با هم ترکیب کرده است (و بخشی از آن راست‌به‌چپ نوشته شده بود). در این یادداشت‌ها **هر جملهٔ فارسی به انگلیسی بازنویسی** شده است؛ اصطلاح تخصصی انگلیسی در همه‌جا حفظ می‌شود، حتی داخل کد، جدول‌ها و diagramها.
>
> نسخهٔ `-fa` هر یادداشت، ترجمهٔ فارسی همان مطالب است: **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند** و متن به‌صورت راست‌به‌چپ (`dir: rtl`) ارائه می‌شود.

> [!info] پوشه‌های مرتبط
> لایهٔ Domain در Clean Architecture با patternهای تاکتیکی Domain-Driven Design ساخته می‌شود: **[[00 - Index|Domain Driven Design]]** — به‌ویژه *[[34 - Entities]]*، *[[35 - Value Objects]]*، *[[36 - Storing Value Objects in DB]]*، *[[38 - Aggregates]]* و *[[41 - Golden Rules]]*.
> persistence لایه‌های بیرونی در **[[00 - Index|Entity Framework]]** پوشش داده شده — به‌ویژه *[[07 - Configuration in EF]]*، *[[10 - Owned Types and Table Splitting]]* و *[[14 - Migrations]]*.

#clean-architecture/index
