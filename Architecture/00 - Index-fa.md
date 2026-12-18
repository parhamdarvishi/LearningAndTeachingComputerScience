---
title: Software Architecture — فهرست
lang: fa
dir: rtl
tags:
  - architecture
  - index
created: 2026-11-15
---

> [!abstract] Software Architecture — چیزهای مهم، هر چه که هستند
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **Architecture**: از **اینکه architecture واقعاً یعنی چه** (structure + characteristics + decisions + principles)، از راه **architectural thinking**، **modularity** و **architecture characteristics**، سبک‌های **monolithic** (Layered، Pipeline، Microkernel)، سبک‌های **distributed** (Service-Based، Event-Driven، Microservices)، و در پایان **طراحی microservice**: data isolation، orchestration در برابر choreography، sagaها، resilience، service discovery.
>
> **۳۳ یادداشت** · دقیقاً به ترتیب مطالب اصلی · همهٔ متن‌های فارسی به انگلیسی بازنویسی شده‌اند.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 ۱. مبانی · `01 – 06`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - What is Software Architecture]] |
| 02 | [[02 - Architecture Decisions]] |
| 03 | [[03 - Architectural Thinking]] |
| 04 | [[04 - Technical Breadth vs Technical Depth]] |
| 05 | [[05 - Modularity]] |
| 06 | [[06 - Architecture Characteristics]] |

## 🟦 ۲. Characteristics و Styleها · `07 – 09`

| # | یادداشت |
| :-: | ---- |
| 07 | [[07 - Architecture Characteristics Types]] |
| 08 | [[08 - Architecture Style Catalog]] |
| 09 | [[09 - Layered Architecture Style]] |

## 🟩 ۳. سبک‌های اصلی معماری · `10 – 14`

| # | یادداشت |
| :-: | ---- |
| 10 | [[10 - Pipeline Architecture Style]] |
| 11 | [[11 - Microkernel Architecture Style]] |
| 12 | [[12 - Service-Based Architecture Style]] |
| 13 | [[13 - Event-Driven Architecture Style]] |
| 14 | [[14 - Asynchronous Capabilities and Variance]] |

## 🟨 ۴. نقش Architect · `15 – 17`

| # | یادداشت |
| :-: | ---- |
| 15 | [[15 - Expectations of an Architect]] |
| 16 | [[16 - Laws of Software Architecture]] |
| 17 | [[17 - The Importance of Data in Architecture]] |

## 🟧 ۵. تاریخ و تحول · `18 – 27`

| # | یادداشت |
| :-: | ---- |
| 18 | [[18 - Software Architecture History]] |
| 19 | [[19 - Architecture vs Design]] |
| 20 | [[20 - Architecture Pattern vs Architecture Style]] |
| 21 | [[21 - Clean Architecture]] |
| 22 | [[22 - Frozen Caveman Antipattern]] |
| 23 | [[23 - Architecture Characteristics Revisited]] |
| 24 | [[24 - Architecture Decisions Revisited]] |
| 25 | [[25 - Layered Architecture Revisited]] |
| 26 | [[26 - Hexagonal, Onion and Ports and Adapters]] |
| 27 | [[27 - CQRS and MediatR]] |

## 🟥 ۶. Microservices · `28 – 33`

| # | یادداشت |
| :-: | ---- |
| 28 | [[28 - Microservices]] |
| 29 | [[29 - Up and Running Steps]] |
| 30 | [[30 - Good Decision Attributes]] |
| 31 | [[31 - Microservice Design Concerns]] |
| 32 | [[32 - Orchestration vs Choreography]] |
| 33 | [[33 - Resilience, Service Discovery and Scaling]] |

## ⬛ Appendix

| # | یادداشت |
| :-: | ---- |
| — | [[34 - Style Snippet]] *(CSS اختیاری برای این پوشه)* |
| — | [[Architecture]] *(مطالب منبع اصلی)* |

---

> [!tip] شیوهٔ خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#architecture/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] استایل‌دهی
> برای دیدن snippet اختیاری `architecture-notes.css` به [[34 - Style Snippet]] نگاه کنید — همین حالا در `.obsidian/snippets/` نصب شده و یک palette رنگی Architecture، calloutهای رنگی، headingهای کارت‌مانند و palette آرام‌تر برای codeها به این پوشه اضافه می‌کند.

> [!note] سیاست ترجمه
> فایل اصلی انگلیسی و فارسی را با هم ترکیب کرده است (و بخشی از آن راست‌به‌چپ نوشته شده بود). در این یادداشت‌ها **هر جملهٔ فارسی به انگلیسی بازنویسی** شده است؛ اصطلاح تخصصی انگلیسی در همه‌جا حفظ می‌شود، حتی داخل جدول‌ها، diagramها و متن جاری.
>
> نسخهٔ `-fa` هر یادداشت، ترجمهٔ فارسی همان مطالب است: **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند** و متن به‌صورت راست‌به‌چپ (`dir: rtl`) ارائه می‌شود.

> [!info] پوشه‌های مرتبط
> **[[00 - Index|Clean Architecture]]** — لایهٔ هسته، dependency rule و الگوی *[[21 - Clean Architecture]]* که اینجا بحث می‌شود.
> **[[00 - Index|Domain Driven Design]]** — bounded contextها، aggregateها و domain eventهای پشت *[[33 - Microservices]]*.
> **[[00 - Index|Entity Framework]]** و **[[00 - Index|Database]]** — persistence و سؤال «پایگاه دادهٔ مشترک» در *[[12 - Service-Based Architecture Style]]*.
> **[[00 - Index|ASP.net Core gRPC]]** — ارتباط lightweight و قراردادمحور سرویس‌ها در microserviceها.
> **[[00 - Index|REST API with ASP.NET Core]]** — لایهٔ API و مشخصات OpenAPI از *[[29 - Up and Running Steps]]*.

#architecture/index
