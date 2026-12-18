---
title: لایهٔ Domain
lang: fa
dir: rtl
chapter: 5
section: لایهٔ Domain
tags:
  - clean-architecture
  - domain-layer
  - entities
  - value-object
  - repositories
created: 2026-11-14
---

> [!abstract] فصل ۵ — لایهٔ Domain
> **هستهٔ** Clean Architecture: entityها، value objectها، aggregateها، domain eventها، exceptionها و **interfaceهای** repository. لایهٔ Domain **مجاز نیست** به پروژه‌های دیگر solution ارجاع بدهد.

# ۵ — لایهٔ Domain

## اینجا چه چیزی زندگی می‌کند

> [!quote] Domain Layer
> لایهٔ Domain در **هستهٔ** Clean Architecture قرار دارد. اینجا چیزهایی مثل **entityها**، **value objectها**، **aggregateها**، **domain eventها**، **exceptionها**، **interfaceهای repository** و غیره را تعریف می‌کنیم.
> یک نکته: لایهٔ Domain **مجاز نیست** به پروژه‌های دیگر solution شما ارجاع بدهد.

> [!important] دو خانوادهٔ قانون business
> سؤال اصلی — *«Application Rules، Enterprise Business Rules؟»* — پاسخ دقیقی دارد:
> - **Enterprise business rules** → **Domain** ([[05 - Domain Layer]]). برای کل business درست‌اند، با یا بدون این application.
> - **Application business rules** → **Application** ([[12 - Application Layer]]). فقط برای *این* use case درست‌اند: کدام مراحل اجرا می‌شوند، به چه ترتیبی، و چه کسی مجاز است آن‌ها را trigger کند.

## ساختار پروژه

> [!example] چیدمان پوشه‌های منبع
> ```text
> Domain/
> ├── 📁 Entities        ← entities and aggregate roots
> ├── 📁 Exceptions      ← DomainException, business errors
> ├── 📁 Repositories    ← interfaces only (no implementations)
> ├── 📁 Shared          ← common primitives (base types, guards)
> └── 📁 ValueObjects    ← Money, Address, Email …
> ```

| پوشه | چه چیزی دارد | مثال |
| ------ | -------- | ------- |
| `Entities/` | objectهایی که با **هویت (identity)** تعریف می‌شوند | `Order`، `Customer` → [[06 - Entities]] |
| `Exceptions/` | خطاهای سطح Domain | `OrderAlreadyPaidException` |
| `Repositories/` | **interfaceهایی** که لایه‌های بیرونی پیاده‌سازی می‌کنند | `IOrderRepository` |
| `Shared/` | کلاس‌های پایه و primitiveهای قابل استفادهٔ مجدد | `Entity<TId>`، `AggregateRoot<TId>` |
| `ValueObjects/` | objectهایی که با **مقادیرشان** تعریف می‌شوند | `Money`، `Address` → [[07 - Value Objects]] |

> [!warning] تنها چیزی که ممنوع است
> نه `Microsoft.EntityFrameworkCore`، نه typeهای ASP.NET، نه `HttpContext`، نه `ILogger` از یک framework وب، و **نه ارجاع به هیچ پروژهٔ دیگر**. پروژهٔ Domain به‌تنهایی کامپایل می‌شود.

> [!info] interfaceهای repository در Domain زندگی می‌کنند
> **interface** متعلق به هسته است (به زبان دامنه بیان می‌شود: `IOrderRepository`)؛ **implementation** متعلق به Infrastructure است (با EF Core یا Dapper حرف می‌زند). این همان *Dependency Inversion Principle* است که روی persistence اعمال شده → [[14 - Infrastructure Layer]].

> [!tip] مطالب مرتبط DDD
> همان مفاهیم، با جزئیات مدل‌سازی: *[[34 - Entities]]*، *[[35 - Value Objects]]*، *[[38 - Aggregates]]* و *[[41 - Golden Rules]]*.

---

**قبلی:** [[04 - The Dependency Rule]] · **فهرست:** [[00 - Index]] · **بعدی:** [[06 - Entities]]

#clean-architecture/domain-layer
