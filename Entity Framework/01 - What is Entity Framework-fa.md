---
title: Entity Framework چیست
lang: fa
dir: rtl
chapter: 1
section: مبانی
tags:
  - entity-framework
  - ef-core
  - orm
  - foundations
created: 2026-11-14
---

> [!abstract] فصل ۰۱ — مبانی
> **Entity Framework** یک object-relational mapper است که به توسعه‌دهندگان .NET اجازه می‌دهد با یک دیتابیس از طریق **objectهای .NET** کار کنند. بیشتر کدهای data-access را که وگرنه دستی می‌نوشتید حذف می‌کند و **LINQ + expression tree** را به SQL تبدیل می‌کند.

# ۰۱ — Entity Framework چیست

## تعریف

> [!quote] از منبع
> Entity Framework یک **object-relational mapper (O/RM)** است که به توسعه‌دهندگان .NET اجازه می‌دهد با یک دیتابیس از طریق **objectهای .NET** کار کنند. نیاز به بیشتر کدهای data-access را که توسعه‌دهندگان معمولاً باید بنویسند از بین می‌برد.

> [!info] Expression tree همان ترفند است
> Entity Framework از **expression treeها** برای تبدیل lambda expressionها به **queryهای SQL خام** استفاده می‌کند. شما queryها را در C# می‌نویسید که روی سرور دیتابیس اجرا می‌شوند — بدون نوشتن حتی یک رشتهٔ SQL خام.

```text
   LINQ / lambda  ──►  expression tree  ──►  SQL  ──►  database server
   context.Books          Expression<           SELECT         SQL Server
     .Where(b => b.Price > 10)  Func<...>>       …
```

## ORM چیست؟

> [!quote] از منبع
> **Object Relational Mapping (ORM)** یک تکنیک است که برای ساختن یک **«پل»** میان برنامه‌های شیءگرا و — در بیشتر موارد — **دیتابیس‌های relational** استفاده می‌شود.

مسئله‌ای که حل می‌کند *impedance mismatch* است: objectها reference، inheritance و رفتار دارند؛ جدول‌ها سطر، ستون و foreign key دارند. یک ORM یک جهان را روی دیگری نگاشت می‌کند:

| جهان object (C#) | جهان relational (SQL Server) |
| ----------------- | ----------------------------- |
| `class` | `table` |
| نمونهٔ object | `row` |
| property | `column` |
| reference / navigation property | foreign key |
| inheritance | TPH / TPT / TPC |
| `DbContext.SaveChanges()` | `INSERT` / `UPDATE` / `DELETE` |

## ابزارهای محبوب ORM

> [!example] اکوسیستم‌های دیگر (فهرست عیناً از منبع)
> **Java**
> - Hibernate
> - Apache OpenJPA
> - EclipseLink
> - Oracle TopLink
> - jOOQ
>
> **Python**
> - Django (ORM)
> - web2py
> - SQLObject
> - SQLAlchemy
>
> **PHP**
> - Laravel (Eloquent)
> - CakePHP
> - Qcodo
> - RedBeanPHP

## ORMهای .NET

> [!example] چهار موردی که در .NET با آن‌ها روبه‌رو می‌شوید
> 1. **Entity Framework** — یک **object-database mapper چند-دیتابیسی**. از SQL Server، SQLite، MySQL، PostgreSQL و Azure Cosmos DB پشتیبانی می‌کند.
> 2. **NHibernate** — یک object-relational mapper متن‌باز با مجموعه‌ای بزرگ از pluginها و ابزارها که توسعه را راحت‌تر و سریع‌تر می‌کنند.
> 3. **Dapper** — یک **micro-ORM**. عمدتاً برای نگاشت queryها به objectها به کار می‌رود. بیشتر کارهایی که یک ORM کامل می‌کند را **نمی‌کند**: بدون تولید SQL، بدون cache نتیجه، بدون lazy loading و غیره.
> 4. **Base One Foundation Component Library (BFC)** — یک framework برای ساخت برنامه‌های دیتابیسی شبکه‌ای با Visual Studio و یک DBMS (نرم‌افزار Microsoft، Oracle، IBM، Sybase، MySQL).

| | Entity Framework Core | NHibernate | Dapper |
| --- | --- | --- | --- |
| نوع | O/RM کامل | O/RM کامل | micro-ORM |
| SQL تولید می‌کند | ✅ | ✅ | ❌ (خودت می‌نویسی) |
| Change tracking | ✅ | ✅ | ❌ |
| Lazy loading | ✅ (با proxyها) | ✅ | ❌ |
| Migrationها | ✅ | ✅ | ❌ |
| سرعت SQL دست‌نویس | کندتر | کندتر | ✅ سریع‌ترین |

## کمی تاریخچه

> [!quote] تاریخچهٔ نسخه‌ها (عیناً)
> - Entity Framework **1** و **Entity Framework 4** کاملاً درون **.NET Framework** هستند.
> - Entity Framework **4.1، 4.2، 4.3 و 5.0** بخشی از کدشان در .NET Framework و بخشی به‌شکل **بسته‌های NuGet** عرضه می‌شوند.
> - Entity Framework **6.0 – 6.5** **کاملاً به‌شکل بسته‌های NuGet** عرضه می‌شوند.
> - **Entity Framework Core** (همهٔ نسخه‌ها) یک **codebase کاملاً جدا** است و به‌شکل بسته‌های NuGet عرضه می‌شود.

```text
2008  EF 1  ─┐
      EF 4  ─┼── inside .NET Framework
2011  EF 4.1 ─┤
      EF 5.0 ─┘  part framework, part NuGet
2013  EF 6.0 ──── NuGet only  ──►  6.5 (maintenance)
2016  EF Core 1 ── brand-new codebase ──► EF Core 10 (today)
```

> [!warning] EF6 ≠ EF Core
> EF6 **فقط** روی .NET Framework اجرا می‌شود (به‌همراه پشتیبانی محدود .NET Core 3.x) و از نظر feature فریز شده است. EF Core یک **بازنویسی** است: APIهای متفاوت (`DbContextOptions`، `IEntityTypeConfiguration`، `Migrations`) و همانی که برای پروژه‌های جدید باید یاد بگیرید.

---

**فهرست:** [[00 - Index]] · **بعدی:** [[02 - Databases and SQL]]

#ef/foundations/orm
