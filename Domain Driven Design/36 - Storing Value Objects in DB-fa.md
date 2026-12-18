---
title: ذخیره‌سازی Value Objectها در دیتابیس
lang: fa
dir: rtl
chapter: 36
section: Tactical Design
tags:
  - ddd
  - value-object
  - persistence
  - ef-core
created: 2026-11-14
---

> [!abstract] فصل ۳۶ — Tactical Design
> چرا دادن یک **جدول جداگانه با Id** به یک Value Object، DDD را می‌شکند — دو نقض مشخص — و به‌جایش چه کنیم.

# ۳۶ — ذخیره‌سازی Value Objectها در دیتابیس

## طراحی وسوسه‌انگیز

`Address` را در **جدول خودش** با یک کلید اصلی بگذارید، و از `Person` با `AddressId` ارجاع دهید. از دید **دیتابیس** کاملاً نرمال‌شده است. از دید **DDD** **دو نقص عمده** دارد.

## نقص ۱ — Value Object هویت می‌گیرد

> [!warning] مسئلهٔ اول
> اول اینکه جدول address یک **Id** دارد، یعنی برای کار درست با چنین جدولی **باید یک فیلد `Id` به کلاس `Address` معرفی کنیم**. و آن تعریف **برای Address یک هویت مشخص فراهم می‌کند** — که **تعریف Value Object را نقض می‌کند**.

```text
   ❌ What the table forces on the model
   ┌──────────────────────────┐
   │ Address                  │
   │  Id        : Guid   ◄────┼── identity — not allowed for a VO
   │  City      : string      │
   │  Street    : string      │
   └──────────────────────────┘
```

وقتی `Address` یک `Id` دارد، در واقع یک **Entity** ([[34 - Entities]]) در لباس مبدل است: دو آدرس یکسان «متفاوت» می‌شوند، برابری از کار می‌افتد، و model شروع به دروغ گفتن دربارهٔ domain می‌کند.

## نقص ۲ — Value Object چرخهٔ حیات می‌گیرد

> [!warning] مسئلهٔ دوم
> نقص دیگر این است که با این راه‌حل می‌توانیم **به‌طور بالقوه Value Objectها را از Entityها جدا کنیم**. یک `Address` حالا می‌تواند **به‌تنهایی زندگی کند**، چون می‌توانیم **یک سطر در `Address` را حذف کنیم** بدون حذف سطر متناظر `Person`.
>
> این **قاعدهٔ دیگری را نقض می‌کند**: قاعده‌ای که می‌گوید **عمر Value Objectها باید کاملاً وابسته به عمر Entityهای صاحبشان باشد**.

```text
   ❌ Orphan possible
   PERSON              ADDRESS
   ─────────           ─────────
   (deleted)  ──────►  Id = 42, "Main St"   ← still there, owned by nobody
```

> [!danger] قاعده‌ای که باید به یاد بسپارید
> **عمر یک Value Object به عمر صاحبش گره خورده است.** اگر والد حذف شود، مقدار با آن ناپدید می‌شود. اگر بتواند از والد بیشتر عمر کند، Value Object نیست.

## رویکردهای درست

| رویکرد | چطور | چه وقت |
| -------- | --- | ---- |
| **تخت‌کردن در جدول صاحب** (owned type) | ستون‌های `City`، `Street`، `PostalCode` روی `Person` | یک value object به ازای هر entity — ساده‌ترین |
| **Owned type با جدول جداگانه** | EF Core `OwnsOne(...).ToTable("PersonAddress")`، **بدون ستون Id**، حذف آبشاری | چند VO nullable / اختیاری، یا ستون‌های زیاد |
| **سریال‌سازی در یک ستون** | ستون JSON | شکل پیچیده، بدون query جداگانه |

> [!example] EF Core — owned type، بدون هویت
> ```csharp
> public sealed class Person
> {
>     public Guid Id { get; private set; }
>     public Address? Address { get; private set; }
> }
>
> // Configuration
> modelBuilder.Entity<Person>().OwnsOne(p => p.Address, a =>
> {
>     a.Property(x => x.City).HasColumnName("Address_City");
>     a.Property(x => x.Street).HasColumnName("Address_Street");
>     a.Property(x => x.StreetNumber).HasColumnName("Address_StreetNumber");
>     a.Property(x => x.PostalCode).HasColumnName("Address_PostalCode");
> });
> ```
> `Person` مالک آدرس است: بدون کلید جداگانه، بدون سطر یتیم، و VO معنای مقداری‌اش را درون model حفظ می‌کند.

> [!tip] آبشار را بررسی کنید
> با جدول جداگانه برای یک owned type، **cascade delete** را تنظیم کنید — وگرنه حذف `Person` آدرس را جا می‌گذارد، که دقیقاً همان نقص #۲ است.

## چک‌لیست

| پرسش | پاسخ درست |
| -------- | -------------- |
| آیا VO یک `Id` دارد؟ | **نه** |
| آیا سطر VO می‌تواند بدون صاحبش وجود داشته باشد؟ | **نه** |
| آیا حذف صاحب، VO را حذف می‌کند؟ | **بله** |
| آیا می‌توانید VOها را مستقل query کنید؟ | فقط از طریق صاحب |
| آیا دو VO یکسان برابر مقایسه می‌شوند؟ | **بله** |

> [!info] مرتبط
> - Value Object چیست: [[35 - Value Objects]]
> - VOها در یک معماری لایه‌ای کجا زندگی می‌کنند: [[37 - Value Objects in Clean Architecture]]

---

**قبلی:** [[35 - Value Objects]] · **فهرست:** [[00 - Index]] · **بعدی:** [[37 - Value Objects in Clean Architecture]]
