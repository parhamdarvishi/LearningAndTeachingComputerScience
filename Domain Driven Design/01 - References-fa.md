---
title: منابع
lang: fa
dir: rtl
chapter: 1
section: مبانی
tags:
  - ddd
  - foundations
  - references
created: 2026-11-14
---

> [!abstract] فصل ۰۱ — مبانی
> کتاب‌ها، repositoryها و سایت‌هایی که تمام این مطالب بر آن‌ها بنا شده — منابع اصلی Domain-Driven Design.

# ۰۱ — منابع

## کتاب‌ها

| # | کتاب | نویسنده | نقش در این مطالب |
| :-: | ---- | ------ | --------------------- |
| 1 | **Domain-Driven Design — Tackling Complexity in the Heart of Software** | Eric Evans | **کتابِ** اصلی. منبع واژگان راهبردی *و* taktیکی (Ubiquitous Language، Bounded Context، Entity، Value Object، Aggregate، Domain Event) — که اغلب *Blue Book* نامیده می‌شود. |
| 2 | **Patterns, Principles and Practices of Domain-Driven Design** | Scott Millett & Nick Tune | همراه عملی. نشان می‌دهد الگوها در کدهای واقعی C# / .NET چطور به کار می‌روند. |
| 3 | **Patterns of Enterprise Application Architecture** | Martin Fowler | خاستگاه **Transaction Script**، **Active Record**، **Domain Model**، ORM و لایه‌بندی — سمت «چطور business logic را پیاده‌سازی کنیم» ماجرا. |

> [!info] چرا سه کتاب، نه یکی
> Evans **رویکرد طراحی** (چه چیزی / چرا) را به شما می‌دهد، Millett & Tune **پیاده‌سازی** را، و Fowler **الگوهای enterprise application architecture** را که DDD روی آن‌ها سوار است. خواندن DDD بدون Fowler یعنی بی‌آنکه بدانید بین چه گزینه‌هایی انتخاب می‌کنید.

## سایت‌ها و repositoryها

| منبع                | چیست                                                                                                               |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `www.dddheuristics.com` | فهرستی از **heuristicهای** DDD — قواعد سرانگشتی کوتاه و عملی برای modelling، تقسیم contextها و نام‌گذاری. |
| **ddd-crew** (GitHub)   | **ابزارهای بصری** اجتماعی: Context Map canvas، Bounded Context canvas، برگه‌های Domain Storytelling.           |
|                         |                                                                                                                          |

> [!tip] چطور از سایت heuristicها استفاده کنیم
> از `dddheuristics.com` به‌عنوان یک **چک‌لیست هنگام modelling** استفاده کنید، نه به‌عنوان مطلب خواندنی. وقتی یک model «تقریباً درست» به نظر می‌رسد، معمولاً یکی از heuristicها قطعهٔ گمشده را نام می‌برد.

> [!quote] زیرعنوان همان تز است
> *«Tackling Complexity in the Heart of Software»* — همه چیز در DDD برای مدیریت **پیچیدگی در قلب نرم‌افزار** وجود دارد، نه پیچیدگی در ابزارها، frameworkها یا زیرساخت.

## نقشه‌ی اصطلاحات

در مطالب منبع دو سنت نام‌گذاری دیده می‌شود؛ هر دو درست‌اند، فقط از کتاب‌های متفاوتی می‌آیند.

| مفهوم | Evans (DDD) | Fowler (PoEAA) |
| ------- | ----------- | -------------- |
| مدل غنی شیءگرا با رفتار | **Domain Model** | **Domain Model** |
| نگاشت سطر به شیء | — | **Active Record** |
| یک procedure به ازای هر use case | — | **Transaction Script** |
| زبان کسب‌وکار | **Ubiquitous Language** | — |
| مرز model | **Bounded Context** | — |

---

**فهرست:** [[00 - Index]] · **بعدی:** [[02 - History]]
