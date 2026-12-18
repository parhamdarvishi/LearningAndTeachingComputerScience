---
title: Owned Typeها و Table Splitting
lang: fa
dir: rtl
chapter: 10
section: Relationshipها
tags:
  - entity-framework
  - ef-core
  - owned-types
  - table-splitting
  - ddd
created: 2026-11-14
---

> [!abstract] فصل ۱۰ — Relationshipها
> دو راه برای نگه‌داشتن **بیش از یک کلاس در هر جدول**: یک **Owned Type** هویت خودش را ندارد و در جدول صاحبش تخت می‌شود، در حالی که **Table Splitting** دو *entity* (با هویت) را روی یک سطر نگاشت می‌کند.

# ۱۰ — Owned Typeها و Table Splitting

## Owned type چیست

> [!quote] از منبع
> یک **Owned Type** در EF Core یک type است که **هویت خود (primary key) را ندارد** و **نمی‌تواند بدون entity صاحبش وجود داشته باشد**.
>
> - معمولاً یک **Value Object** است (الگوی DDD).
>   - a. اگر چیزی بخشی از یک entity باشد و **چرخهٔ حیات مستقل نداشته باشد**.
>   - b. برای اعمال **کپسوله‌سازی قوی‌تر**.
>   - c. به‌جای ساختن جدول تازه برای هر شیء کوچک، می‌توانید **ستون‌هایش را درون جدول والد inline کنید**.
> - EF آن را در **همان جدول صاحبش** ذخیره می‌کند (`OwnsOne`) یا در یک **جدول جدا مرتبط با FK** (`OwnsMany`).

| | `OwnsOne` | `OwnsMany` |
| --- | --------- | ---------- |
| تعداد | یک نمونه | یک collection |
| ذخیره‌سازی | ستون‌ها **درون جدول صاحبش** (`ShippingAddress_Street`) | یک **جدول جدا** با FK به صاحب |
| هویت | ندارد | ندارد (صاحب + ordinal/key) |
| کاربرد معمول | `Address`، `Money`، `Email` | لیستی از value objectهای `OrderLine` |

## مثال

> [!example] از منبع
> ```csharp
> [Owned]
> public class StreetAddress
> {
>     public string Street { get; set; } = "";
>     public string City   { get; set; } = "";
> }
>
> public class Order
> {
>     public int Id { get; set; }
>     public StreetAddress ShippingAddress { get; set; } = null!;
> }
> ```

```sql
-- the generated table: the value object's columns were flattened
CREATE TABLE Orders (
    Id                       int           NOT NULL PRIMARY KEY,
    ShippingAddress_Street   nvarchar(max) NULL,
    ShippingAddress_City     nvarchar(max) NULL
);
```

> [!tip] Fluent API را به `[Owned]` ترجیح دهید
> `[Owned]` یک attribute مربوط به EF را درون کلاس domain شما می‌گذارد. همان کار، بدون جفت‌شدگی:
>
> ```csharp
> modelBuilder.Entity<Order>().OwnsOne(o => o.ShippingAddress, owned =>
> {
>     owned.Property(a => a.Street).HasMaxLength(200).IsRequired();
>     owned.Property(a => a.City).HasMaxLength(100).IsRequired();
> });
> ```

> [!warning] Owned ≠ Value Object مجانی
> یک owned type همچنان یک **کلاس قابل‌تغییر** است مگر آنکه آن را `record` بنویسید یا setterها را حذف کنید. و query کردن آن به `EF.Property` نیاز دارد: `db.Orders.Where(o => EF.Property<string>(o.ShippingAddress, "City") == "Paris")`. برای یک value object *خالص*، آن را `record` کنید و اعتبارسنجی را به type صاحب بسپارید.

## Table splitting چیست؟

> [!quote] از منبع
> در EF Core، **table splitting** یعنی:
> - دو (یا بیشتر) **entity type** در model دامنهٔ شما به **همان سطر جدول دیتابیس** نگاشت می‌شوند.
> - **همان primary key** را به اشتراک می‌گذارند (relationship از نوع one-to-one).
> - EF Core آن‌ها را به‌شکل **objectهای جدا در C#** materialize می‌کند، اما داده در **یک جدول واحد** ذخیره می‌شود.

```text
   ┌───────────────────────── Orders ──────────────────────────┐
   │ Id │ CustomerId │ Total │ Shipping_Street │ Shipping_City │
   └────┴────────────┴───────┴─────────────────┴───────────────┘
        ▲                                 ▲
        │                                 │
      Order  ◄──── shares the PK ────►  OrderDetails
      (Id, CustomerId, Total)            (Id, ShippingAddress)
```

```csharp
public class Order        { public int Id { get; set; } public decimal Total { get; set; } public OrderDetails Details { get; set; } = null!; }
public class OrderDetails { public int Id { get; set; } public string ShippingStreet { get; set; } = ""; }

modelBuilder.Entity<Order>().ToTable("Orders");
modelBuilder.Entity<OrderDetails>().ToTable("Orders");          // same table
modelBuilder.Entity<Order>()
    .HasOne(o => o.Details).WithOne().HasForeignKey<OrderDetails>(d => d.Id);
modelBuilder.Entity<Order>().Navigation(o => o.Details).IsRequired();
```

## چرا از table splitting استفاده کنیم؟

> [!quote] از منبع
> - برای **جدا کردن دغدغه‌ها** در model دامنه (مثلاً propertyهای core در برابر detail).
> - وقتی می‌خواهید **یک جدول در DB** نگه دارید (برای پرفورمنس، schema قدیمی، یا سادگی).
> - وقتی بعضی بخش‌های یک entity **اختیاری‌اند** و می‌خواهید **فقط وقتی نیاز دارد** بارشان کنید.
> - وقتی از **DDD** پیروی می‌کنید، گاهی یک Aggregate Root را به چند کلاس تقسیم می‌کنید در حالی که DB **یک جدول** می‌ماند.

| پرسش | Owned type | Table splitting |
| -------- | ---------- | --------------- |
| کلاس دوم هویت دارد؟ | ❌ بدون PK | ✅ PK مشترک |
| جداگانه قابل load است؟ | ❌ همیشه با صاحب | ✅ lazy / explicit loading |
| یک Value Object از DDD است؟ | ✅ | ❌ (یک entity است) |
| ستون‌ها | پیشونددار در جدول صاحب | در همان جدول، همان سطر |

> [!info] یک جدول را به دو entity نگاشت کنید
> نمای معکوس همان قابلیت: `ToTable("Orders")` روی هر دو type باعث می‌شود EF سطر را دو object بداند — مفید برای پنهان‌کردن یک ستون detail بزرگ `nvarchar(max)` پشت یک entity دوم که فقط وقتی لازم شد include می‌کنید.

---

**قبلی:** [[09 - Relations]] · **فهرست:** [[00 - Index]] · **بعدی:** [[11 - Inheritance Mapping - TPH and TPT]]

#ef/relationships/owned-table-splitting
