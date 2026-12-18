---
title: پیاده‌سازی Business Logic
lang: fa
dir: rtl
chapter: 29
section: Implementing Business Logic
tags:
  - ddd
  - business-logic
  - persistence
created: 2026-11-14
---

> [!abstract] فصل ۲۹ — Implementing Business Logic
> سه راه برای گذاشتن business logic در کد — **Transaction Script**، **Active Record**، **Domain Model** — و قاعدهٔ انتخاب میانشان: **پیچیدگی**.

# ۲۹ — پیاده‌سازی Business Logic

## سه گزینه

> [!important] کاتالوگ
> 1. **Transaction Script** — یک procedure به ازای هر use case → [[30 - Transaction Script]]
> 2. **Active Record** — یک کلاس به ازای هر سطر، که می‌داند چطور خودش را ذخیره کند → [[32 - Active Record]]
> 3. **Domain Model** — یک گراف شیء غنی با رفتار و invariant → [[33 - Domain Model]]

خاستگاهشان کتاب *Patterns of Enterprise Application Architecture* مارتین فاولر است؛ DDD **واژگان** (Entity، Value Object، Aggregate) و بستر **راهبردی** (کدام context کدام را سزاوار است) را اضافه می‌کند.

## انتخاب بر اساس پیچیدگی

```text
   complexity  ▲
               │                            ┌──────────────────────┐
               │                            │  Domain Model        │
               │                            │  (tactical DDD)      │
               │        ┌───────────────────┴──────────────────────┘
               │        │  Active Record  (ORM object per row)
               │  ┌─────┴──────────────────────────────────────────┐
               │  │  Transaction Script  (one proc per use case)   │
               └──┴────────────────────────────────────────────────┴──►
                                                              time / size
```

| پیچیدگی | انتخاب درست | چرا |
| ---------- | -------------- | --- |
| کم، پایدار | **Transaction Script** | چیزی برای محافظت نیست؛ یک procedure صادق است |
| کم، CRUD با یک ORM | **Active Record** | object *همان* سطر است؛ boilerplate را ذخیره می‌کند |
| بالا، قواعد غنی، کسب‌وکار اصلی | **Domain Model** | invariantها باید در یک جا برقرار شوند |

## قاعده

> [!warning] قاعده‌ای که میان‌بُرها را ممنوع می‌کند
> تا وقتی دربارهٔ پیاده‌سازی **Business Logic** حرف می‌زدیم، راه‌هایی که آموختیم خوب بودند — **آن modelها وقتی پیچیدگی ما کم است اعمال می‌شوند**. از این‌جا به بعد، **وقتی پیچیدگی مسئله افزایش یابد، باید روش پیاده‌سازی model را عوض کنیم**.

| نشانه | معنا | اقدام |
| ------- | ------- | ------ |
| همان قاعده در سه سرویس ظاهر می‌شود | صاحب واحدی برای invariant نیست | به Domain Model بروید |
| یک کلاس «service» با ۲۰۰۰ خط | منطق رویه‌ای در لباس مبدل | تقسیم یا بازطراحی |
| باگ بعد از هر تغییر کوچک | قواعد ضمنی | model را صریح کنید |
| public setter همه‌جا | model آنمیک | کپسوله کنید ([[37 - Value Objects in Clean Architecture]]) |

## دو واژگان، یک ایده

> [!quote] نام‌گذاری
> زیر این ادبیات و این الگوها، **Eric Evans** و عبارت **Tactical Domain-Driven Design** را می‌شناسیم. در دنیای نرم‌افزار، به پیروی از **Martin Fowler**، این مفهوم را **Domain Model** می‌شناسیم.
>
> **هر دو نام‌گذاری و ارجاع دربارهٔ این مفاهیم درست‌اند.**

| Evans (DDD راهبردی + taktیکی) | Fowler (PoEAA) |
| -------------------------------- | -------------- |
| Entity | domain object دارای identity |
| Value Object | (Fowler: الگوهای *Value Object* / *Money*) |
| Aggregate | واحد consistency حول یک root |
| Domain Service | service object / همسایهٔ *Service Layer* |
| Repository | Repository / *Data Mapper* |

> [!tip] از واژگان مخاطب‌تان استفاده کنید
> افراد کسب‌وکار *Tactical Domain-Driven Design* را می‌فهمند؛ معماران .NET اغلب *Domain Model + Repository + EF Core* را. هر دو همان شکل کد را توصیف می‌کنند — یک جلسه را صرف بحث بر سر برچسب نکنید.

---

**قبلی:** [[28 - Life Cycle of Domain Objects]] · **فهرست:** [[00 - Index]] · **بعدی:** [[30 - Transaction Script]]
