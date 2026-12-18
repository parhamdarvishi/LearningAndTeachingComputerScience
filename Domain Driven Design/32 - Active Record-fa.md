---
title: Active Record
lang: fa
dir: rtl
chapter: 32
section: Implementing Business Logic
tags:
  - ddd
  - active-record
  - orm
  - martin-fowler
created: 2026-11-14
---

> [!abstract] فصل ۳۲ — Implementing Business Logic
> کلاسی که **یک سطر** دیتابیس را نمایان می‌کند و می‌داند چطور خودش را ذخیره کند. معروف از Ruby on Rails، امروز همه‌جا از طریق ORMها — و فقط تا وقتی domain ساده بماند، امن.

# ۳۲ — Active Record

## ایده در یک خط

> [!quote] Active Record
> می‌توان این‌طور فهمیدش که **کلاسی است که یک سطر دیتابیس را نمایان می‌کند**.

```csharp
public class Customer : ActiveRecordBase          // Rails: class Customer < ApplicationRecord
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Email { get; set; }

    public void Save() => Persist(this);          // the object persists itself
}
```

## داستان الگو

> [!quote] Martin Fowler، 2003
> الگوی طراحی **Active Record** توسط **Martin Fowler** در سال 2003 در کتابش ***Patterns of Enterprise Application Architecture*** نام‌گذاری شد.

| عنصر | جزئیات |
| ------- | ------ |
| **نام‌گذاری توسط** | Martin Fowler، 2003 |
| **کتاب** | *Patterns of Enterprise Application Architecture* (PoEAA) |
| **نخستین پذیرش انبوه** | **Ruby on Rails** — Active Record به‌عنوان مکانیزم پیش‌فرض persistence |
| **امروز** | هر جا که ORM هست استفاده می‌شود (EF Core، Hibernate، Django ORM…) |

> [!info] چرا محبوب شد
> Active Recordها معمولاً در Ruby برای **persist کردن داده** به کار می‌روند — ذخیره‌اش می‌کنند تا بعداً قابل فراخوانی باشد، حتی بعد از آنکه برنامه را بستید و کامپیوتر را خاموش کردید.

## چه چیزی برایتان می‌خرد

> [!quote] CRUD بی‌نگرانی دربارهٔ دیتابیس
> دقیق‌تر، الگوی Active Record برای دسترسی به دادهٔ ذخیره‌شده در **دیتابیس‌های relational** استفاده می‌شود — به شما اجازه می‌دهد **عملیات CRUD را بدون نگرانی دربارهٔ فناوری دیتابیس زیرین** (SQLite، MySQL، PostgreSQL، SQL Server، Oracle، …) انجام دهید.

```csharp
// EF Core — the same idea, with a data-mapper flavour
var customer = await db.Customers.FirstAsync(c => c.Email == email);
customer.Name = "Parham";
await db.SaveChangesAsync();
```

## مسئله‌ای که حل می‌کند: impedance mismatch

> [!important] دو نیمهٔ استدلال
> - **بیشتر برنامه‌های نرم‌افزاری امروز** به یک زبان شیءگرا نوشته می‌شوند، و اغلب لازم است objectهای مرتبط با این برنامه‌ها را **persist** کرد.
> - **مشکلی بزرگ وجود دارد:** **کلاس‌ها و objectهای** یک زبان شیءگرا با **ساختار دیتابیس‌های relational ناسازگارند**.
> - **Active Record به نجات می‌آید:** این الگوی طراحی آن ایده را به‌شکل یک **object-relational mapping (ORM)** کپسوله می‌کند — نگاشتی بین سازه‌های زبان شیءگرا و سازه‌های دیتابیس relational.
> - ORM **به‌طور خودکار objectها را به سازه‌های قابل‌ذخیره در دیتابیس تبدیل می‌کند** — و هنگام بازیابی برمی‌گرداند.
> - این عملاً یک **«دیتابیس مجازی object»** می‌سازد که از درون یک زبان شیءگرا قابل استفاده است.

```text
   OO world                          Relational world
   ────────                          ────────────────
   Customer (object)   ──ORM──►      CUSTOMERS (row)
   Order (object)      ──ORM──►      ORDERS   (row)
   order.Lines (list)  ──ORM──►      ORDER_LINES (rows, FK)
```

## چه وقت Active Record انتخاب درستی است

> [!important] شرط
> این رویکرد وقتی مؤثر است که **domain ما ساده باشد و کسب‌وکار پیچیده‌ای پشتش نباشد**.

| ✅ تناسب خوب | ❌ تناسب بد |
| ---------- | ---------- |
| برنامه‌های CRUD | invariantهایی که چند سطر را در بر می‌گیرند |
| قواعد ساده و پایدار | قواعدی که هرگز نباید دور زده شوند |
| یک object ↔ یک جدول | aggregateهایی با مرز محافظت‌شده |
| ابزارهای درونی، پنل‌های ادمین | Core Domain ([[09 - Core Subdomain]]) |

> [!warning] کجا می‌شکند
> Active Record هر property را **از بیرون قابل‌تنظیم** می‌کند. همان لحظه که کسب‌وکار به یک invariant نیاز پیدا می‌کند («موجودی نمی‌تواند زیر صفر برود»)، این الگو جایی برای اعمالش ندارد — object *همان* سطر است، و سطر نظری ندارد. ببینید [[35 - Value Objects]] و [[38 - Aggregates]].

## Legacy: هشدار تراکنش توزیع‌شده

دیاگرام معماری منبع برای این دوره چیدمان کلاسیک **لایه‌ای** را نشان می‌دهد: Web → Presentation → Business Logic → Data Access → Data، با کلاینت‌ها و وب‌سرورها دورش. ارزش شناختنش را دارد، چون EF Core همان شکل را حفظ می‌کند در حالی که یک گزینهٔ data-mapper رویش ارائه می‌دهد.

| لایه | مسئولیت | در یک اپ .NET مدرن |
| ----- | -------------- | -------------------- |
| Web | HTTP، میزبانی | ASP.NET Core |
| Presentation | Viewها / JSON | Controllerها، minimal APIها |
| Business Logic | قواعد | سرویس‌ها **یا** یک Domain Model |
| Data Access | SQL / ORM | EF Core `DbContext`، repositoryها |
| Data | ذخیره‌سازی | SQL Server، PostgreSQL |

> [!tip] ترکیب درست
> از ORM (EF Core) به‌عنوان مکانیزم **data access** استفاده کنید، اما **domain objectها را غنی** نگه دارید و وقتی domain پیچیده می‌شود آن‌ها را جدا map کنید. این همان رویکرد **Domain Model** فصل بعدی است — ببینید [[33 - Domain Model]].

---

**قبلی:** [[31 - Transaction Script Problems]] · **فهرست:** [[00 - Index]] · **بعدی:** [[33 - Domain Model]]
