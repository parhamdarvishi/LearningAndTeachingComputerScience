---
title: Clean Architecture
lang: fa
dir: rtl
chapter: 21
section: تاریخ و تحول
tags:
  - architecture
  - clean-architecture
  - layered
  - dependency-rule
created: 2026-11-15
---

> [!abstract] فصل ۲۱ — تاریخ و تحول
> **Clean architecture** یک **pattern** معماری است که مجموعه‌ای از **راهنماها و اصول** برای طراحی سیستم‌های نرم‌افزاری که **ماژولار، قابل نگهداری و قابل تست** هستند فراهم می‌کند.

# ۲۱ — Clean Architecture

## تعریف

> [!important] تعریف
> **Clean architecture** یک **pattern** معماری است که مجموعه‌ای از **راهنماها و اصول** برای طراحی سیستم‌های نرم‌افزاری که **ماژولار، قابل نگهداری و قابل تست** هستند فراهم می‌کند.

## چهار لایه

```text
        ┌───────────────────────────────────────────────┐
        │  Presentation   (UI / Web API)                │
        ├───────────────────────────────────────────────┤
        │  Infrastructure (EF Core, e-mail, queues)     │
        ├───────────────────────────────────────────────┤
        │  Application    (use cases, contracts)        │
        ├───────────────────────────────────────────────┤
        │  Domain         (entities, value objects,     │
        │                  aggregates, rules)           │
        └───────────────────────────────────────────────┘
              dependencies point inwards only ▲
```

| لایه | مسئولیت |
| ----- | -------------- |
| **Domain** | قوانین business سازمان — entityها، value objectها، aggregateها. **بدون وابستگی.** |
| **Application** | use caseها / orchestration؛ قراردادهایی که دنیای بیرون باید پیاده‌سازی کند را تعریف می‌کند. |
| **Infrastructure** | adapterها: persistence، messaging، e-mail، سیستم‌های خارجی. |
| **Presentation** | نقاط ورود: Web API، UI، workerها. |

> [!important] dependency rule
> وابستگی‌های source-code **فقط به سمت داخل** اشاره می‌کنند. دامنه از پایگاه داده، وب یا framework هیچ نمی‌داند.

## چرا اینجا یک *pattern* است

> [!info] Pattern در برابر style
> در [[20 - Architecture Pattern vs Architecture Style]]، Clean Architecture به‌عنوان یک **architecture pattern / approach** طبقه‌بندی می‌شود — به شما می‌گوید راه‌حل **چطور ساختار می‌یابد**، نه کدام کلاس را بنویسید. **style** آن **layered** است؛ **pattern** آن dependency rule به‌علاوهٔ ایدهٔ ports-and-adapters است.

> [!tip] خوانش عملی
> وقتی می‌پرسید *«چطور پایگاه داده را از قوانین business بیرون نگه دارم؟»* آن را به‌عنوان **pattern** به کار ببرید.
> وقتی می‌پرسید *«چهار پروژهٔ این solution چطور باید به هم وابسته باشند؟»* آن را به‌عنوان **style** به کار ببرید.

> [!info] مطالب کامل
> این vault پوشهٔ اختصاصی دارد که این pattern را فصل‌به‌فصل پوشش می‌دهد: **[[00 - Index|Clean Architecture]]** — لایه‌ها، entityها، value objectها، aggregateها، قراردادها و اصول package cohesion.

> [!info] بعدی
> anti-patternی که Clean Architecture برای جلوگیری از آن است → [[22 - Frozen Caveman Antipattern]].

---

**قبلی:** [[20 - Architecture Pattern vs Architecture Style]] · **فهرست:** [[00 - Index]] · **بعدی:** [[22 - Frozen Caveman Antipattern]]

#architecture/history
