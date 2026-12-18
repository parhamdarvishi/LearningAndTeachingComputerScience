---
title: CQRS و MediatR
lang: fa
dir: rtl
chapter: 27
section: تاریخ و تحول
tags:
  - architecture
  - cqrs
  - cqs
  - mediatr
  - event-sourcing
created: 2026-11-15
---

> [!abstract] فصل ۲۷ — تاریخ و تحول
> **CQS** در سطح *متد* دستور (command) را از query جدا کرد؛ **CQRS** همان ایده را به سطح **service و application** برد — read با یک فناوری و write با فناوری دیگر. این coupling بین مسیر read و write را حذف می‌کند، با **event sourcing** عالی کار می‌کند، و در عمل با یک **mediator** مثل **MediatR** پیاده‌سازی می‌شود.

# ۲۷ — CQRS و MediatR

## از CQS به CQRS

> [!quote] خاستگاه
> چند سال پیش این تفکر **در سطح متد** بود: نمی‌شود هم **query** باشی و هم **command** — یعنی در یک خط دیتا را از پایگاه داده بخوانی و چند خط بعد یک **اکشن** روی پایگاه داده انجام دهی.

> [!quote] سپس بالا رفت
> این تفکر **تا سطح سرویس و application ادامه یافت**، و آنجا به نام **CQRS** معروف شد.

| | CQS | CQRS |
| --- | --- | --- |
| سطح | متد | سرویس / application |
| قاعده | یک متد یا **query** می‌کند یا **command** | یک **مسیر read** و یک **مسیر write** |
| نتیجه | قصد متد روشن | مدل‌ها و فناوری‌های مستقل برای read/write |

```text
   CQRS read path                    CQRS write path
   ──────────────                    ───────────────
   Query ──► read tech / model       Command ──► write tech / model
       ▲                                          │
       └──────────── projection ◄── event ─────────┘
```

## مسئله‌ای که حل می‌کند

> [!important] مسئله
> مسئله‌ای که **CQRS** حل می‌کند این است که **وابستگی بین applicationها را حذف می‌کند**: *read*ها را با یک **tech** و *command*ها را با یک **tech** دیگر انجام می‌دهیم.

> [!success] چرا با event sourcing جفت می‌شود
> **CQRS** با **event sourcing** خیلی خوب کار می‌کند — سمت write رویدادها را اضافه می‌کند، سمت read projectionها را می‌سازد. برای لوله‌کشی async ببینید [[13 - Event-Driven Architecture Style]].

## Materialized pattern

> [!quote] از منبع
> جداسازی این interfaceها در CQRS یک pattern می‌سازد — **Materialized pattern** — و این دقیقاً همان کاری است که MediatR برای ما انجام می‌دهد.

## MediatR

> [!info] در این فرایند
> در این فرایند، naming conventionها از **DTO** به **command** منتقل می‌شوند، و **mediator** همان چیزی است که request را به handler آن وصل می‌کند.

| تکه | نقش |
| ----- | ---- |
| **Command / Query** | شیء request (DTO سابق) |
| **Handler** | تک‌کلاسی که یک request را پردازش می‌کند |
| **Mediator** | request را به handler مسیر می‌دهد — جداکنندهٔ controller از منطق |

> [!example] شکل جریان
> `Controller → mediator.Send(new CreateOrderCommand(...)) → CreateOrderHandler → repository`
> Controller دیگر هیچ اشاره‌ای به کلاس handler ندارد.

> [!warning] هزینه
> CQRS تعداد مدل‌ها را دو برابر می‌کند و indirection اضافه می‌کند. آن را جایی به کار ببرید که **بار کاری read و write واقعاً متفاوت است** (داشبورد در برابر تراکنش‌ها)، نه به‌طور پیش‌فرض در هر صفحهٔ CRUD.

> [!info] بعدی
> سبک distributed به‌سوی که این تاریخ می‌رود → [[28 - Microservices]].

---

**قبلی:** [[26 - Hexagonal, Onion and Ports and Adapters]] · **فهرست:** [[00 - Index]] · **بعدی:** [[28 - Microservices]]

#architecture/cqrs
