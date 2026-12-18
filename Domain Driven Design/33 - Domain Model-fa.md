---
title: Domain Model
lang: fa
dir: rtl
chapter: 33
section: Tactical Design
tags:
  - ddd
  - domain-model
  - tactical-design
  - entities
  - value-objects
created: 2026-11-14
---

> [!abstract] فصل ۳۳ — Tactical Design
> مصنوع **Domain Model**: یک گراف شیء غنی ساخته‌شده از **Entityها** و **Value Objectها** (و بالای آن‌ها، aggregateها). این‌جا جایی است که DDD taktیکی شروع می‌شود.

# ۳۳ — Domain Model

## چیست

> [!quote] Domain Model
> **Domain Model** یک **مصنوع** است. در آن **کامپوننت‌هایی** داریم.

## کامپوننت‌ها

> [!important] درون یک Domain Model
> - **Entity** → [[34 - Entities]]
> - **Value Object** → [[35 - Value Objects]]
>
> پیرامونشان، وقتی consistency مهم شد: **Aggregate** ([[38 - Aggregates]])، **Domain Event** ([[42 - Domain Events]])، **Domain Service** ([[43 - Domain Services]]).

```text
                     Domain Model
        ┌───────────────────────────────────────┐
        │   Aggregate (consistency boundary)    │
        │  ┌───────────┐    ┌─────────────────┐ │
        │  │  Entity   │───►│  Value Object   │ │
        │  │  (root)   │    │  Address, Money │ │
        │  └───────────┘    └─────────────────┘ │
        │         │                             │
        │         ▼                             │
        │  ┌───────────┐                        │
        │  │  Entity   │  (inside the boundary) │
        │  └───────────┘                        │
        └───────────────────────────────────────┘
                   │  raised
                   ▼
             Domain Event ──► other contexts
```

## Entity در برابر Value Object در یک جدول

| پرسش | **Entity** | **Value Object** |
| -------- | ---------- | ---------------- |
| هویت دارد؟ | **بله** | نه |
| برابری | با **Id** | با **همهٔ مقادیر** |
| قابل‌تغییر؟ | بله، از طریق رفتار | **نه — تغییرناپذیر** |
| چرخهٔ حیات ردیابی می‌شود؟ | بله | نه (جایگزین می‌شود) |
| مثال | `Customer`، `Order` | `Address`، `Money`، `Email` |

> [!tip] قاعدهٔ تصمیم
> *«اگر دو تا از این‌ها دادهٔ یکسان داشته باشند، آیا همان چیزند؟»*
> **نه** → Entity. **بله** → Value Object. یک customer با نامی همسان با customer دیگر همچنان customer دیگری است؛ یک آدرس با همان خیابان و کدپستیِ آدرس دیگر **همان** آدرس است.

## چرا یک Domain Model غنی

| | آنمیک | **Domain Model غنی** |
| --- | ------ | --------------------- |
| داده | public setterها | کپسوله‌شده |
| قواعد | در سرویس‌ها | در model |
| Invariantها | «امیدوارم» | تضمین‌شده |
| آزمون‌پذیری | به دیتابیس نیاز دارد | به یک object نیاز دارد |
| مناسب برای | domainهای بی‌اهمیت | **domainهای پیچیده** |

> [!warning] رایج‌ترین شکست در DDD
> **anemic domain model**: کلاس‌هایی فقط با property، و سرویس‌هایی با تمام منطق. شبیه DDD است (entity و value object دارد!)، اما model از هیچ چیز محافظت نمی‌کند. ببینید [[28 - Life Cycle of Domain Objects]] و [[35 - Value Objects]].

> [!info] یادآوری اصطلاحات
> **Tactical Domain-Driven Design** (Evans) ≈ **Domain Model** (Fowler). هر دو نام همین کامپوننت‌ها را توصیف می‌کنند؛ هر دو ارجاع درست‌اند — ببینید [[29 - Implementing Business Logic]].

---

**قبلی:** [[32 - Active Record]] · **فهرست:** [[00 - Index]] · **بعدی:** [[34 - Entities]]
