---
title: تاریخ Software Architecture
lang: fa
dir: rtl
chapter: 18
section: تاریخ و تحول
tags:
  - architecture
  - history
  - timeline
created: 2026-11-15
---

> [!abstract] فصل ۱۸ — تاریخ و تحول
> یک خط زمانی از software architecture: از **assembly** در دههٔ ۱۹۵۰، از راه **مفاهیم OO**، **modularity و layering**، **microkernel**، **event-driven programming**، **client/server**، **MVC**، **سبک‌ها و patternهای معماری**، تا **DDD/SOA**، **CQRS**، **Onion**، **microservices** و **Clean Architecture**.

# ۱۸ — تاریخ Software Architecture

## خط زمانی

| سال | نقطهٔ عطف |
| ---- | --------- |
| **دههٔ ۱۹۵۰** | **Assembly** |
| **دههٔ ۱۹۶۰** | **مفاهیم OO** — و معماری **monolithic** از اینجا شروع می‌شود |
| **۱۹۶۸** | **مفاهیم software architecture، modularity و layering، componentها (به‌شکل library)** |
| **دههٔ ۱۹۷۰** | **microkernel architecture** — base code را کوچک کن، بقیه را به‌شکل plug-in اضافه کن |
| **دههٔ ۱۹۷۰** | **Event-driven programming** |
| **۱۹۷۸** | **معماری 2-tier client/server** |
| **۱۹۷۹** | **Model-View-Controller (MVC)** — Model، View، Thing، Editor |
| **۱۹۸۸** | **Command Query Separation** |
| **۱۹۹۰** | **Client/server محبوب می‌شود** |
| **۱۹۹۱** | **نخستین مرورگر وب، message bus** |
| **۱۹۹۲** | **مفهوم architecture style** *(سال مهمی)* |
| **۱۹۹۶** | **مفهوم architecture pattern** |
| **۲۰۰۳** | **Domain-Driven Design، SOA** |
| **۲۰۰۶** | **CQRS** *(مشتق از CQS)* |
| **۲۰۰۸** | **Onion architecture** |
| **۲۰۰۹** | **Microservices** |
| **۲۰۱۲** | **Clean architecture** |

## سال‌های اولیه

> [!quote] دههٔ ۱۹۵۰ — assembly
> در ابتدای نرم‌افزار، چون زبان‌های برنامه‌نویسی به شکل کنونی **وجود نداشتند**، طبیعتاً **معماری** هم وجود نداشت. مفاهیم همیشه **اول** شکل می‌گیرند، و بحث پیاده‌سازی کم‌کم دنبال آن می‌آید.

> [!quote] ۱۹۶۰ — مفاهیم OO
> معماری **monolithic** در همین بازه پدیدار شد. برای اینکه این معماری دقیقاً از چه تاریخی شروع شد **تاریخ مکتوبی وجود ندارد**.

> [!quote] ۱۹۶۸ — ساختار ظاهر می‌شود
> مفاهیم software architecture، **modularity** و **layering**، و **componentها** (به‌شکل library) ایده‌های صریح شدند.

## Microkernel و eventها

> [!quote] دههٔ ۱۹۷۰ — microkernel
> در این دوره تصمیم گرفته شد **base code** نرم‌افزار بسیار کوچک بماند و بقیه به‌عنوان **plug-in** اضافه شود. این سبک به **plug-in architecture** معروف شد.

> [!quote] ۱۹۷۰ — event-driven programming
> سؤال این بود که *kernel و plug-inها چطور با هم ارتباط برقرار کنند؟* — و در همین مسیر مفهوم **event-driven programming** پدیدار شد.

## Client/server و MVC

> [!quote] 1978 — 2-tier client/server
> در این سال واژگان **client/server** رشد کرد — و با آن چالشی: *آیا می‌توان پیچیدگی سمت سرور و سمت client را از هم جدا کرد؟*
>
> دقیقاً همین سؤال به معرفی **MVC** (Model، View، Thing، Editor) انجامید.

## سبک‌ها، patternها و «جنگل کلمات»

> [!quote] ۱۹۹۲ / ۱۹۹۶ — style و pattern
> **۱۹۹۲** سال مهمی بود: مفهوم **architecture style** شکل گرفت. در **۱۹۹۶** مفهوم **architecture patterns** آمد.

> [!quote] چالش یادگیرنده
> چالشی که برای ما به‌عنوان یادگیرنده ایجاد می‌شود این است که با یک **جنگل کلمات** روبه‌رو هستیم — مثلاً *architecture **style** چیست و architecture **pattern** چیست؟* کدام‌یک «بهترین» گفته می‌شود؟ و سؤالاتی از این قبیل.

این «جنگل کلمات» در یادداشت خودش پاسخ داده شده → [[20 - Architecture Pattern vs Architecture Style]].

## دوران مدرن

| سال | سبک | یادداشت |
| ---- | ----- | ---- |
| ۲۰۰۳ | **DDD, SOA** | strategic/tactical design، سرویس‌های سازمانی |
| ۲۰۰۶ | **CQRS** | جداسازی command/query در سطح سرویس → [[27 - CQRS and MediatR]] |
| ۲۰۰۸ | **Onion** | دامنه در مرکز → [[26 - Hexagonal, Onion and Ports and Adapters]] |
| ۲۰۰۹ | **Microservices** | سرویس‌های مستقل قابل deploy → [[28 - Microservices]] |
| ۲۰۱۲ | **Clean architecture** | dependency rule → [[21 - Clean Architecture]] |

> [!info] بعدی
> تمایزی که تمام خط زمانی دور آن می‌چرخد → [[19 - Architecture vs Design]].

---

**قبلی:** [[17 - The Importance of Data in Architecture]] · **فهرست:** [[00 - Index]] · **بعدی:** [[19 - Architecture vs Design]]

#architecture/history
