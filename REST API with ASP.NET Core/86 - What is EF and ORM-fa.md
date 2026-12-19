---
title: EF و ORM چیست
lang: fa
dir: rtl
chapter: 86
section: Entity Framework
tags:
  - rest-api
  - aspnet-core
  - ef-core
  - orm
created: 2026-12-19
---

> [!abstract] فصل ۸۶ — Entity Framework
> دسترسی به داده در .NET: **EF Core** به‌عنوان کتابخانه، **ORM** به‌عنوان مفهوم.

# ۸۶ — EF و ORM

## EF چیست؟

> **EF** یک **کتابخانه** است که به توسعه‌دهندگان نرم‌افزار اجازه می‌دهد به **databaseها دسترسی داشته باشند**.

کلاس‌های C# را به جدول‌ها map می‌کند و به شما اجازه می‌دهد با LINQ به‌جای SQL دست‌نویس query بزنید:

```csharp
var cheap = await _db.Products
    .Where(p => p.Price < 100)
    .OrderBy(p => p.Name)
    .ToListAsync(ct);
```

## ORM چیست؟

> **ORMها** با **map کردن بین دو دنیا** کار می‌کنند:
> **database رابطه‌ای** با API خودش، و **دنیای نرم‌افزار شیءگرا** از کلاس‌ها و کد.

```text
   Object world                     Relational world
   ────────────                     ────────────────
   class Product { int Id;          TABLE Products (
       string Name; decimal Price;    Id INT PRIMARY KEY,
   }                                  Name NVARCHAR(200),
                                      Price DECIMAL(18,2)
                                    );
        └──────── ORM maps these ────────┘
```

## یک ORM چه کاری برای شما می‌کند

| کار | بدون ORM | با ORM |
| --- | ----------- | -------- |
| Query | رشته‌های `SELECT ... FROM ... JOIN ...` | عبارت‌های LINQ |
| Mapping | `reader.GetInt32(0)` دستی | materialization خودکار |
| Change tracking | شما fieldهای dirty را track می‌کنید | unit of work |
| Migrationها | اسکریپت‌های DDL دست‌نویس | `Add-Migration` |
| تراکنش‌ها | `BEGIN/COMMIT` دستی | `SaveChangesAsync()` |

## یک ORM چه کاری **نمی‌کند**

> [!warning] ORM جای دانش SQL را نمی‌گیرد
> - نمی‌تواند schema بد را درست کند
> - **queryهای N+1** را پنهان می‌کند مگر اینکه متوجهشان شوید
> - index درست را برایتان انتخاب نمی‌کند
> یاد گرفتن اینکه ORM چه SQLی تولید می‌کند، تفاوت بین یک API سریع و یک API کند است.

> [!info] کدام ORM؟
> برای مقایسهٔ EF Core / Dapper به [[87 - EF Core vs Dapper (Part 1)]] نگاه کنید، و برای setup به [[98 - Install EF Core]].

---

**بعدی:** [[87 - EF Core vs Dapper (Part 1)]]

#rest-api/ef-core
