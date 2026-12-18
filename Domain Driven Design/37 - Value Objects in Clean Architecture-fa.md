---
title: Value Objectها در Clean Architecture
lang: fa
dir: rtl
chapter: 37
section: Tactical Design
tags:
  - ddd
  - value-object
  - clean-architecture
  - layers
created: 2026-11-14
---

> [!abstract] فصل ۳۷ — Tactical Design
> جای یک Value Object در یک معماری لایه‌ای: **Domain** تعریفش می‌کند، **Application** استفاده‌اش می‌کند، **Infrastructure** persistش می‌کند. تغییرناپذیر، مقدار-برابر و خوداعتبارسنج به‌حکم طراحی.

# ۳۷ — Value Objectها در Clean Architecture

## اصول

> [!quote] Value Object در Clean Architecture
> یک **Value Object** در Clean Architecture از اصول **تغییرناپذیری**، **برابری بر اساس مقادیر**، و **خوداعتبارسنجی** تبعیت می‌کند. معمولاً در **Domain-Driven Design (DDD)** برای کپسوله‌کردن **منطق خاص domain** استفاده می‌شود.

| اصل | معنا | اعمال‌شونده توسط |
| --------- | ------- | ----------- |
| **تغییرناپذیری** | بدون setter؛ فقط جایگزینی | `readonly record struct`، propertyهای get-only |
| **برابری مقداری** | دو مقدار مساوی، یک چیزند | `record`، `IEquatable<T>` |
| **خوداعتبارسنجی** | نمی‌تواند در وضعیت نامعتبر وجود داشته باشد | Constructor / factory method |

## کجا زندگی می‌کند

> [!important] قاعدهٔ لایه
> در Clean Architecture، Value Objectها در **Domain Layer** — هسته — زندگی می‌کنند.
>
> - **Domain Layer** → شامل **Entityها** و **Value Objectها**.
> - **Application Layer** → از آن‌ها در use caseها (command / query) استفاده می‌کند.
> - **Infrastructure Layer** → آن‌ها را به **Owned Typeهای** EF Core map می‌کند.

```text
      ┌───────────────────────────────────────────────┐
      │  Presentation / API                           │  DTOs (anemic)
      ├───────────────────────────────────────────────┤
      │  Application                                  │  use cases: commands / queries
      │      uses ▼                                   │
      ├───────────────────────────────────────────────┤
      │  Domain  ◄──── Value Objects + Entities        │  ← the core, no dependencies
      ├───────────────────────────────────────────────┤
      │  Infrastructure                               │  EF Core Owned Types, ACLs, clients
      └───────────────────────────────────────────────┘
```

## جهت وابستگی

تمام هدف لایه‌بندی **جهت فلش** است:

| قاعده | چرا |
| ---- | --- |
| Domain به **هیچ چیز** وابسته نیست | model باید بدون دیتابیس یا وب‌سرور قابل تست باشد |
| Application به Domain وابسته است | use caseها را روی model هماهنگ می‌کند |
| Infrastructure به Domain وابسته است (نه برعکس) | Domain interfaceها را تعریف می‌کند (`IPriceProvider`)، Infrastructure پیاده‌شان می‌کند |
| API به Application وابسته است | API یک مکانیزم تحویل است |

> [!example] Value Objectی که مجاز نیست از EF Core خبر داشته باشد
> ```csharp
> // ✅ Domain — knows nothing about persistence
> public readonly record struct Money(decimal Amount, string Currency)
> {
>     public Money
>     {
>         if (Amount < 0) throw new DomainException("Amount cannot be negative.");
>         Currency = Currency?.ToUpperInvariant() ?? throw new DomainException("Currency required.");
>     }
> }
>
> // ✅ Infrastructure — this is the only place that knows how it is stored
> modelBuilder.Entity<Order>().OwnsOne(o => o.Total, m =>
> {
>     m.Property(x => x.Amount).HasColumnName("Total_Amount").HasPrecision(18, 2);
>     m.Property(x => x.Currency).HasColumnName("Total_Currency").HasMaxLength(3);
> });
> ```
> نه `[Column]`، نه `[Key]` و نه `DbContext` درون `Money` — mapping در حلقهٔ بیرونی زندگی می‌کند.

> [!warning] نشتی‌ای که باید از آن پرهیز کرد
> همان لحظه که یک type از Domain به `Microsoft.EntityFrameworkCore` ارجاع دهد (یک attribute، یک کلاس پایه، یک `DbContext`)، حلقهٔ درونی به بیرونی وابسته می‌شود، و architecture دیگر clean نیست — هر چه نام پوشه‌ها بگویند.

## قواعد عملی

| قاعده | جزئیات |
| ---- | ------ |
| **DTOها آنمیک می‌مانند** | یک قرارداد request/response یک Value Object نیست |
| **VO را به‌عنوان DTO دوباره استفاده نکنید** | قرارداد سیم و مفهوم domain جدا تکامل می‌یابند |
| **در constructor اعتبارسنجی کنید** | آن‌گاه Application layer نیازی به اعتبارسنجی دوباره ندارد |
| **در مرز map کنید** | API → Application → Domain، هر کدام در شکل خودش |
| **برای مقادیر کوچک از `record struct` استفاده کنید** | `Money`، `Quantity`، `Sku` — ارزان و مقدار-برابر |

> [!tip] آزمون لایه‌بندی خوب
> پروژهٔ Infrastructure را حذف کنید و تلاش کنید پروژه‌های Domain + Application را کامپایل کنید. اگر هنوز build می‌شوند، جهت وابستگی درست است.

> [!info] مرتبط
> - Value Objectها به‌طور کلی: [[35 - Value Objects]]
> - ذخیره‌سازی‌شان: [[36 - Storing Value Objects in DB]]

---

**قبلی:** [[36 - Storing Value Objects in DB]] · **فهرست:** [[00 - Index]] · **بعدی:** [[38 - Aggregates]]
