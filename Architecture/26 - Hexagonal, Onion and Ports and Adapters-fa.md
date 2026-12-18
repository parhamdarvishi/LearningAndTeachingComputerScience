---
title: Hexagonal، Onion و Ports and Adapters
lang: fa
dir: rtl
chapter: 26
section: تاریخ و تحول
tags:
  - architecture
  - hexagonal
  - onion
  - clean-architecture
  - ports-and-adapters
  - ddd
created: 2026-11-15
---

> [!abstract] فصل ۲۶ — تاریخ و تحول
> **Hexagonal architecture** **core** application را در مرکز می‌گذارد و هر چیز دیگر را به‌شکل adapterهای **primary (driving)** یا **secondary (driven)** می‌بیند. **Onion** همان ایده را به لایه‌هایی گرد یک **مرکز دامنه** تبدیل می‌کند. **Clean architecture** همان خانواده است که **dependency rule** و **use caseها** را اضافه می‌کند.

# ۲۶ — Hexagonal، Onion و Ports and Adapters

## Hexagonal architecture

```text
          Primary / Driving                    Secondary / Driven
          ─────────────────                    ──────────────────
     User / Interface                     Data Access
            │                                   ▲
            ▼                                   │
      ┌─────────────────────────────────────────────┐
      │                Application Core             │
      │  Command / API · Domain logic · Services    │
      └─────────────────────────────────────────────┘
            ▲                                   │
            │                                   ▼
           SMS                              Line / DB
```

| سمت | معنا | مثال‌ها |
| ---- | ------- | -------- |
| **Primary / Driving** | چیزهایی که **به core صدا می‌زنند** | رابط کاربری، API command |
| **Secondary / Driven** | چیزهایی که core **به آن‌ها صدا می‌زند** | data access، SMS، خط خارجی |

> [!important] نکته
> **core** هیچ adapterی را نمی‌شناسد. Adapterها **قابل جایگزینی** هستند — ارائه‌دهندهٔ SMS یا پایگاه داده را عوض کنید و core دست‌نخورده می‌ماند. همان قاعدهٔ *interface-where-it-is-used* از [[25 - Layered Architecture Revisited]] است.

## Onion architecture

> [!quote] از منبع
> معماری **Onion** حول همین موضوع می‌چرخد، با این تفاوت که می‌گوید: *«می‌خواهم **همه‌چیز را دسته‌بندی کنم**، حتی **core** را.»*

```text
        ┌──────────────────────────────────────┐
        │  Infrastructure / UI                 │
        │  ┌────────────────────────────────┐  │
        │  │  Application services          │  │
        │  │  ┌──────────────────────────┐  │  │
        │  │  │  Domain services         │  │  │
        │  │  │  ┌────────────────────┐  │  │  │
        │  │  │  │      Domain        │  │  │  │  ← centre
        │  │  │  └────────────────────┘  │  │  │
        │  │  └──────────────────────────┘  │  │
        │  └────────────────────────────────┘  │
        └──────────────────────────────────────┘
```

> [!important] هدف اصلی
> هدف اصلی این است که **تمرکز و مرکزیت روی دامنه قرار گیرد** — که دقیقاً ایدهٔ **Domain-Driven Design** است.

## Onion در برابر Clean

> [!quote] Onion در برابر Clean Architecture
> اولین کاری که Onion architecture متفاوت از معماری من کرد این بود که در لایهٔ **Domain** دیدم **Domain Serviceها کاملاً به Domain وابسته‌اند**.
>
> در **Clean architecture** اما، لایه **وابسته به DI** (dependency injection) است.

| | Onion | Clean |
| --- | ----- | ----- |
| مرکز | **Domain** | **Domain / entityها** |
| Domain services | در لایهٔ دامنه زندگی می‌کنند | در لایهٔ **application** زندگی می‌کنند، به DI و abstractionها وابسته‌اند |
| مدیریت وابستگی | لایه‌های درونی فقط به عمق بیشتر وابسته‌اند | همان قاعده، بیان‌شده با **interface + DI** |

> [!info] یادداشت‌های مرتبط
> چهار لایهٔ Clean Architecture → [[21 - Clean Architecture]].
> همان ایده درون یک سرویس → پوشهٔ **[[00 - Index|Clean Architecture]]**.
> patternهای تاکتیکی مرکز دامنه → **[[00 - Index|Domain Driven Design]]**.

> [!info] بعدی
> جداسازی خواندن از نوشتن در سطح سرویس → [[27 - CQRS and MediatR]].

---

**قبلی:** [[25 - Layered Architecture Revisited]] · **فهرست:** [[00 - Index]] · **بعدی:** [[27 - CQRS and MediatR]]

#architecture/layers
