---
title: Clean Architecture چیست
lang: fa
dir: rtl
chapter: 1
section: مبانی
tags:
  - clean-architecture
  - architecture-pattern
  - architecture-style
  - layers
created: 2026-11-14
---

> [!abstract] فصل ۱ — مبانی
> **Pattern** (problem + context → solution) در برابر **style** (یک ساختار که به کار می‌بندید). **Clean Architecture** یک **layered architecture** است که پروژه را به چهار لایه می‌شکند — **Domain**، **Application**، **Infrastructure**، **Presentation** — و pattern فراتر از این می‌رود: به‌اندازهٔ یک *pattern*، یک *style* هم هست.

# ۱ — Clean Architecture چیست

## Pattern در برابر Style

دو واژه تقریباً به‌جای هم در مطالب استفاده می‌شوند، اما به سؤال‌های متفاوتی پاسخ می‌دهند:

| اصطلاح | فرمول | به چه سؤالی پاسخ می‌دهد | مثال |
| ---- | ------- | ------------------- | ------- |
| **Architecture Pattern** | `{ problem, context } → architecture approach` | *در این context به یک مسئلهٔ مشخص برخوردم — راه‌حل چیست؟* | CQRS، Repository، Unit of Work |
| **Architecture Style** | `architecture structure` | *کل پروژه چه شکلی دارد؟* | Layered، Clean، Hexagonal، Vertical-Slice |

> [!quote] pattern، در یک جمله
> در یک فضای مشخص به یک مسئلهٔ خاص برخوردیم و دنبال راه‌حل گشتیم. در این مسیر از یک **pattern** استفاده می‌کنیم تا آن را در آن حوزه حل کنیم.
>
> **Clean Architecture** ممکن است در جاهایی **فراتر از یک pattern** برود — اما در نهایت هنوز یک **architecture approach** است: به شما می‌گوید راه‌حل *چطور ساختار می‌یابد*، نه فقط کدام کلاس را بنویسید.

> [!tip] خوانش عملی
> وقتی می‌پرسید *«چطور پایگاه داده را از قوانین business بیرون نگه دارم؟»* آن را به‌عنوان **pattern** به کار ببرید.
> وقتی می‌پرسید *«چهار پروژهٔ این solution چطور باید به هم وابسته باشند؟»* آن را به‌عنوان **style** به کار ببرید.
> Clean Architecture به هر دو پاسخ می‌دهد، و به همین دلیل مطالب این دو واژه را کنار هم نگه می‌دارد.

## معماری لایه‌ای

> [!important] تعریف
> **Clean Architecture** یک **layered architecture** است که پروژه را به چهار لایه می‌شکند:
> **● Domain · ● Application · ● Infrastructure · ● Presentation**

```text
        ┌───────────────────────────────────────────────┐
        │  Presentation   (UI / Web API)                │  ← entry point
        ├───────────────────────────────────────────────┤
        │  Infrastructure (EF Core, e-mail, queues)     │  ← adapters
        ├───────────────────────────────────────────────┤
        │  Application    (use cases, contracts)        │  ← orchestration
        ├───────────────────────────────────────────────┤
        │  Domain         (entities, value objects,     │  ← the core,
        │                  aggregates, rules)           │    no dependencies
        └───────────────────────────────────────────────┘
```

فصل بعد هر لایه را با جزئیات توصیف می‌کند: [[02 - The Four Layers]].

> [!info] تصویر کامل
> diagram اصلی منبع — *The Clean Architecture، Controllers، Use Cases، Enterprise Business Rules، Application Business Rules، Interface Adapters، Frameworks & Drivers، Input Port، Use Case* — در [[02 - The Four Layers#The classic Uncle Bob diagram]] بازتولید شده است.

> [!info] بعدی
> کدام لایه‌ها وجود دارند، و هر کدام مسئول چه چیزی است؟ → [[02 - The Four Layers]].

---

**فهرست:** [[00 - Index]] · **بعدی:** [[02 - The Four Layers]]

#clean-architecture/foundations
