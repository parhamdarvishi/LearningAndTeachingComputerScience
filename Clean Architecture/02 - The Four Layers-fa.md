---
title: چهار لایه
lang: fa
dir: rtl
chapter: 2
section: مبانی
tags:
  - clean-architecture
  - layers
  - presentation
  - application
  - domain
  - infrastructure
created: 2026-11-14
---

> [!abstract] فصل ۲ — مبانی
> **چهار لایه** و مسئولیت‌هایشان: **Presentation** داده را نشان می‌دهد و دستورهای کاربر را تفسیر می‌کند، **Application** کارها را هماهنگ می‌کند و نازک می‌ماند، **Domain** مالک قوانین business و وضعیت business است، **Infrastructure** قابلیت‌های فنی عمومی را فراهم می‌کند.

# ۲ — چهار لایه

## مسئولیت‌ها

| لایه | مسئولیت |
| ----- | -------------- |
| **User Interface**<br>*(معروف به Presentation Layer)* | مسئول **نشان دادن اطلاعات به کاربر** و **تفسیر دستورهای کاربر** است. actor بیرونی ممکن است گاهی به‌جای یک کاربر انسانی، **یک سیستم کامپیوتری دیگر** باشد. |
| **Application Layer** | **کارهایی که نرم‌افزار باید انجام دهد** را تعریف می‌کند و domain objectهای بیانگر را برای حل مسئله هدایت می‌کند. taskهایی که این لایه مسئول آن‌هاست یا **برای business معنادار** هستند یا **برای تعامل با لایه‌های application سیستم‌های دیگر لازم** هستند. این لایه **نازک نگه داشته می‌شود**: **نه** قوانین business دارد و **نه** دانشی؛ فقط **کارها را هماهنگ می‌کند** و **کار را به collaborationهای domain objectها در لایهٔ زیرین واگذار می‌کند**. stateای که وضعیت business را بازتاب دهد ندارد، اما **می‌تواند** stateای داشته باشد که **پیشرفت یک task** را برای کاربر یا برنامه بازتاب دهد. |
| **Domain Layer**<br>*(معروف به Model Layer)* | مسئول **نمایش مفاهیم business**، **اطلاعات دربارهٔ وضعیت business** و **قوانین business** است. stateای که وضعیت business را بازتاب می‌دهد **اینجا کنترل و استفاده می‌شود**، هرچند جزئیات فنی ذخیره‌سازی آن به infrastructure واگذار شده است. این لایه **قلب نرم‌افزار business** است. |
| **Infrastructure Layer** | **قابلیت‌های فنی عمومی که لایه‌های بالاتر را پشتیبانی می‌کنند** را فراهم می‌کند: ارسال پیام برای application، persistence برای domain، رسم widget برای UI و غیره. لایهٔ infrastructure همچنین ممکن است از طریق یک **architectural framework**، **الگوی تعامل بین چهار لایه** را پشتیبانی کند. |

## خواندن جدول

> [!info] سه تقابل مفید
> - **Domain در برابر Application:** Domain قوانین را *می‌داند*؛ Application *ترتیب مراحل* را می‌داند.
> - **Application در برابر Infrastructure:** Application می‌گوید *«یک ایمیل تأیید بفرست»*؛ Infrastructure می‌داند *چطور*.
> - **Presentation در برابر Application:** Presentation *ورودی/خروجی را شکل می‌دهد*؛ Application *تصمیم می‌گیرد این عملیات چه معنایی دارد*.

> [!warning] لایهٔ نازک Application
> «نازک» یعنی «خالی» **نیست**. یعنی **هیچ قانون business اینجا زندگی نمی‌کند**: اگر یک شرط با تغییر business می‌تواند عوض شود، متعلق به **Domain** است. لایهٔ Application فقط **هماهنگ می‌کند** — بارگذاری، فراخوانی، ذخیره، برگرداندن.

## نمودار کلاسیک Uncle Bob

> [!quote] The Clean Architecture
> ```text
>        ┌─────────────────────────────────────────────────────────┐
>        │  Frameworks & Drivers                                   │
>        │      ┌───────────────────────────────────────────┐      │
>        │      │  Interface Adapters  (Controllers,        │      │
>        │      │      Gateways, Presenters)                │      │
>        │      │      ┌───────────────────────────────┐    │      │
>        │      │      │  Application Business Rules   │    │      │
>        │      │      │      (Use Cases)              │    │      │
>        │      │      │      ┌─────────────────────┐  │    │      │
>        │      │      │      │  Enterprise         │  │    │      │
>        │      │      │      │  Business Rules     │  │    │      │
>        │      │      │      │  (Entities)         │  │    │      │
>        │      │      │      └─────────────────────┘  │    │      │
>        │      │      └───────────────────────────────┘    │      │
>        │      └───────────────────────────────────────────┘      │
>        └─────────────────────────────────────────────────────────┘
>             Web ──► Controller ──► Input Port ──► Use Case ──► Entity
> ```
> نسخهٔ تصویر-به-متنِ منبع از همین شکل: **Web، Controllers، Use Cases، Enterprise Business Rules، Application Business Rules، Interface Adapters، Frameworks & Drivers، Interfaces، Controller، Input Port، Use Case، Use Case Output Port.**

> [!tip] نگاشت به چهار لایهٔ این codebase
> | حلقهٔ Uncle Bob | لایهٔ این مطالب |
> | -------------- | --------------------- |
> | Enterprise Business Rules | **Domain** |
> | Application Business Rules | **Application** |
> | Interface Adapters | **Presentation** (controllerها) + adapterها در **Infrastructure** |
> | Frameworks & Drivers | **Infrastructure** |

> [!info] هر لایه کجا با جزئیات آمده
> Domain → [[05 - Domain Layer]] · Application → [[12 - Application Layer]] · Infrastructure → [[14 - Infrastructure Layer]] · Presentation → [[15 - Presentation Layer]].

---

**قبلی:** [[01 - What is Clean Architecture]] · **فهرست:** [[00 - Index]] · **بعدی:** [[03 - Advantages and Disadvantages]]

#clean-architecture/layers
