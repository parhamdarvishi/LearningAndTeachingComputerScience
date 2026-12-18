---
title: Inheritance Mapping - TPH و TPT
lang: fa
dir: rtl
chapter: 11
section: Relationshipها
tags:
  - entity-framework
  - ef-core
  - inheritance
  - tph
  - tpt
created: 2026-11-14
---

> [!abstract] فصل ۱۱ — Relationshipها
> یک **سلسله‌مراتب وراثت** در C# چطور به جدول تبدیل می‌شود: **TPH** کل سلسله‌مراتب را در **یک جدول** با یک ستون discriminator می‌گذارد، **TPT** به **هر کلاس جدول خودش** را می‌دهد که با هم join می‌شوند، و **TPC** به هر کلاس *concrete* جدول خودش را می‌دهد.

# ۱۱ — Inheritance Mapping — TPH و TPT

## Table Per Hierarchy (TPH)

> [!quote] از منبع
> **TPH** یک **استراتژی inheritance mapping** در EF Core است که در آن:
> - یک **جدول واحد** در دیتابیس داده را برای **کل سلسله‌مراتب وراثت** entityها ذخیره می‌کند.
> - EF یک **ستون discriminator** اضافه می‌کند تا تشخیص دهد هر سطر متعلق به کدام subtype است.
> - همهٔ propertyهای کلاس‌های پایه و مشتق **در یک جدول تخت می‌شوند**.

> [!quote] از منبع — همان ایده در یک جمله
> Table per Hierarchy (TPH) استراتژی‌ای است که در آن **همهٔ کلاس‌های سلسله‌مراتب به یک جدول واحد نگاشت می‌شوند**. جدول شامل ستون‌هایی برای **همهٔ propertyهای همهٔ کلاس‌ها** است، به‌همراه یک **ستون discriminator** که type هر سطر را تعیین می‌کند.

```text
   C#                           TPH — one table
   ──                           ───────────────
   Payment (abstract)           ┌─────────── Payments ─────────────────────────┐
   ├── CardPayment              │ Id │ Discriminator │ Amount │ CardNumber │ Iban │
   └── BankTransfer             ├────┼───────────────┼────────┼────────────┼──────┤
                                │  1 │ CardPayment   │ 120.00 │ **** 4242  │ NULL │
                                │  2 │ BankTransfer  │ 900.00 │ NULL       │ DE…  │
                                └────┴───────────────┴────────┴────────────┴──────┘
```

```csharp
public abstract class Payment { public int Id { get; set; } public decimal Amount { get; set; } }
public class CardPayment  : Payment { public string CardNumber { get; set; } = ""; }
public class BankTransfer : Payment { public string Iban { get; set; } = ""; }

modelBuilder.Entity<Payment>().HasDiscriminator<string>("Discriminator")
    .HasValue<CardPayment>("CardPayment")
    .HasValue<BankTransfer>("BankTransfer");
```

| مزیت‌ها | معایب |
| ---- | ---- |
| ✅ یک جدول — سریع‌ترین queryها، بدون JOIN | ❌ ستون‌های مشتق باید **nullable** باشند |
| ✅ ساده‌ترین migrationها | ❌ بدون `NOT NULL` روی ستون‌های subtype |
| ✅ استراتژی پیش‌فرض در EF Core | ❌ جدولی پهن و تُنُک با رشد سلسله‌مراتب |

## Table Per Type (TPT)

> [!quote] از منبع
> **TPT** یک استراتژی inheritance mapping است که در آن:
> - **هر کلاس** در سلسله‌مراتب وراثت **جدول خودش** را می‌گیرد.
> - جدول یک **کلاس مشتق** فقط **propertyهای خاص خودش** را ذخیره می‌کند.
> - **propertyهای مشترک** در **جدول پایه** ذخیره می‌شوند.
> - EF هنگام query کردن entityهای مشتق از **JOINها** استفاده می‌کند.

```text
   TPT — a table per type
   ─────────────────────
   Payments     Id │ Amount
                ───┼────────
   CardPayments Id │ CardNumber     ← PK = FK to Payments
   BankTransfers Id │ Iban          ← PK = FK to Payments

   SELECT p.*, c.*
   FROM Payments p
   JOIN CardPayments c ON c.Id = p.Id   ← every query joins
```

```csharp
modelBuilder.Entity<Payment>().UseTptMappingStrategy();

modelBuilder.Entity<Payment>().ToTable("Payments");
modelBuilder.Entity<CardPayment>().ToTable("CardPayments");
modelBuilder.Entity<BankTransfer>().ToTable("BankTransfers");
```

| مزیت‌ها | معایب |
| ---- | ---- |
| ✅ schema نرمال، `NOT NULL` در هر جدول | ❌ هر query به JOIN نیاز دارد |
| ✅ تمیز برای reporting / review توسط DBA | ❌ خواندن کندتر، planهای پیچیده‌تر |
| ✅ جدول پایه کوچک می‌ماند | ❌ migrationهای پیچیده‌تر |

## TPH در برابر TPT در برابر TPC

> [!quote] از منبع — سه استراتژی
> - **TPH** (Table Per Hierarchy): همهٔ typeهای سلسله‌مراتب در **یک جدول با ستون discriminator** ذخیره می‌شوند.
> - **TPT** (Table Per Type): **هر type** در سلسله‌مراتب **جدول خودش** را دارد.
> - **TPC** (Table Per Concrete Class): هر type **concrete** **جدول خودش** را بدون هیچ جدول کلاس پایهٔ مشترکی دارد.

```text
   TPH                          TPT                          TPC
   ┌──────────────────┐         ┌──────────┐                 ┌──────────────┐ ┌────────────────┐
   │   Payments       │         │ Payments │                 │ CardPayments │ │ BankTransfers  │
   │ Id │ Type │ …    │         └────┬─────┘                 │ Id │ Amount  │ │ Id │ Amount    │
   └──────────────────┘              │                       │    │ Card…   │ │    │ Iban      │
                              ┌──────┴──────┐                └──────────────┘ └────────────────┘
                        CardPayments  BankTransfers          (Amount duplicated, no base table)
```

| | TPH | TPT | TPC |
| --- | --- | --- | --- |
| جدول‌ها | ۱ | ۱ + تعداد typeها | ۱ به ازای هر type **concrete** |
| هزینهٔ query | ارزان‌ترین | JOINها | `UNION ALL` |
| ستون‌های subtype قابل null | ناگزیر | نه | نه |
| `NOT NULL` روی ستون‌های subtype | ❌ | ✅ | ✅ |
| پیش‌فرض در EF Core | ✅ | opt-in (`UseTptMappingStrategy`) | opt-in (`UseTpcMappingStrategy`) |

> [!tip] پیش‌فرض عمل‌گرایانه
> با **TPH** شروع کنید. به **TPT** بروید وقتی ستون‌های subtype زیادند، به‌شدت `NOT NULL` هستند یا جداگانه توسط سامانه‌های دیگر خوانده می‌شوند. **TPC** وقتی سود می‌دهد که سلسله‌مراتب بزرگ است و تقریباً هرگز به‌شکل polymorphic query نمی‌شود.

> [!warning] در یک سلسله‌مراتب نمی‌توانید استراتژی‌ها را قاطی کنید
> یک سلسله‌مراتب دقیقاً از یک استراتژی استفاده می‌کند. انتخاب `UseTptMappingStrategy()` برای `Payment` یعنی `CardPayment` و `BankTransfer` هم TPT هستند — نمی‌توانید یکی از آن‌ها را TPH کنید.

---

**قبلی:** [[10 - Owned Types and Table Splitting]] · **فهرست:** [[00 - Index]] · **بعدی:** [[12 - Keys, Views and Hierarchies]]

#ef/relationships/inheritance
