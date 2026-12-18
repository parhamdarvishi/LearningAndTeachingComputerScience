---
title: سبک Event-Driven Architecture
lang: fa
dir: rtl
chapter: 13
section: سبک‌های اصلی معماری
tags:
  - architecture
  - architecture-style
  - event-driven
  - broker
  - mediator
created: 2026-11-15
---

> [!abstract] فصل ۱۳ — سبک‌های اصلی معماری
> **event-driven architecture style** یک سبک **distributed و async** محبوب است که برای ساخت applicationهای **به‌شدت قابل scaling و پرperformance** استفاده می‌شود. از **componentهای پردازش event جدا از هم** ساخته شده که eventها را به‌صورت **async** دریافت و پردازش می‌کنند، و در دو topology می‌آید: **broker** و **mediator**.

# ۱۳ — سبک Event-Driven Architecture

## سبک

> [!important] تعریف
> **event-driven architecture style** یک سبک معماری **distributed و async** محبوب است که برای ساخت applicationهای **به‌شدت قابل scaling و پرperformance** استفاده می‌شود.
>
> Event-driven architecture از **componentهای پردازش event جدا از هم** ساخته شده است که eventها را به‌صورت **async** دریافت و پردازش می‌کنند.

بیشتر applicationها در عوض از مدلی به نام **request-based** پیروی می‌کنند:

```text
   REQUEST-BASED (most applications)          EVENT-DRIVEN
   ─────────────────────────────────          ────────────
   Request Orchestrator                       Producer ──► [broker] ──► Processor
        │                                                        └────► Processor
   ┌────┼────┐                                                      └─► Processor
   ▼    ▼    ▼                                (fire and forget / react)
 Processor Processor Processor
   │      │      │
  State  State  State
   └──────┼──────┘
       Database
```

| | Request-based | Event-driven |
| --- | --- | --- |
| Coupling | صداکننده، صداگیرنده را می‌شناسد | Producer فقط event را می‌شناسد |
| جریان | Orchestrated، sync | Choreographed، async |
| Scaling | صداکننده را scale می‌کند | processorها را مستقل scale می‌کند |
| Debugging | از stack trace پیروی می‌کند | از زنجیرهٔ event پیروی می‌کند |

## دو topology

| Topology | controller مرکزی؟ | مناسب برای |
| -------- | ------------------- | -------- |
| **Broker** | ندارد | جریان‌های سادهٔ پردازش event — [[13 - Event-Driven Architecture Style]] |
| **Mediator** | دارد — یک event mediator | workflowهای پیچیده با مراحل بسیار |

## Broker topology

> [!info] Broker
> **هیچ event mediator مرکزی وجود ندارد**. این topology وقتی مفید است که جریان پردازش event نسبتاً ساده دارید و به orchestration و هماهنگی مرکزی event **نیاز ندارید** (مثل **RabbitMQ، ActiveMQ، HornetQ، …**).

**componentهای معماری:**

- Initiating event
- Event broker
- Event processor
- Processing event

> [!example] جریان Broker
> مشتری سفارشی ثبت می‌کند → `OrderPlaced` منتشر می‌شود → processorهای *invoice*، *inventory* و *e-mail* هر کدام مستقل واکنش می‌دهند. هیچ‌کس هماهنگ‌شان نمی‌کند.

| مزیت Broker | trade-off Broker |
| ---------------- | ---------------- |
| به‌شدت قابل scaling، بدون گلوگاه | **بدون کنترل workflow** — هیچ‌کس مالک کل جریان نیست |
| coupling به‌شدت کم | سخت می‌شود فهمید *«همه‌چیز»* کِی تمام شد |
| افزودن processor آسان | خطاگیری باید محلی هر processor باشد |

## Mediator topology

> [!info] Mediator
> مرکز این topology یک **event mediator** است که **workflow را برای initiating eventهایی که نیازمند هماهنگی چند event processor هستند مدیریت و کنترل می‌کند**.

**componentهای معماری:**

- Initiating event
- Event queue
- Event mediator
- Event channels
- Event processors

```text
  Initiating event ──► [ Event queue ] ──► ( Event mediator )
                                             ├─► channel ─► Processor
                                             ├─► channel ─► Processor
                                             └─► channel ─► Processor
```

### Trade-offهای mediator topology

| به دست می‌آورید | می‌پردازید |
| -------- | ------- |
| **کنترل workflow** | **coupling بیشتر event processorها** |
| **خطاگیری** | **scalability کمتر** |
| **Recoverability** | **performance کمتر** |
| **قابلیت restart** | **fault tolerance کمتر** |
| **سازگاری دادهٔ بهتر** | |
| **مدل‌سازی workflowهای پیچیده** | |

> [!tip] انتخاب بین این دو
> با **broker** شروع کنید — ارزان‌ترین و مقیاس‌پذیرترین است. تنها وقتی به **mediator** بروید که باید *یک workflow را مدل کنید*: compensation، ordering، نقاط restart و سازگاری داده.

> [!info] بعدی
> چه چیزی این سبک متمایز است، و وقتی یک characteristic برآورده نمی‌شود چه کنیم → [[14 - Asynchronous Capabilities and Variance]].

---

**قبلی:** [[12 - Service-Based Architecture Style]] · **فهرست:** [[00 - Index]] · **بعدی:** [[14 - Asynchronous Capabilities and Variance]]

#architecture/styles
