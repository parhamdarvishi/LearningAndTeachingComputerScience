---
title: Value Objects
lang: fa
dir: rtl
chapter: 7
section: لایهٔ Domain
tags:
  - clean-architecture
  - value-object
  - immutability
  - ddd
created: 2026-11-14
---

> [!abstract] فصل ۷ — لایهٔ Domain
> یک **Value Object** به‌جای یک *چیز*، یک *ویژگی از یک چیز* را توصیف می‌کند: **بدون هویت**، **تغییرناپذیر (immutable)**، **برابری بر اساس مقدار** و **خوداعتبارسنج**. در Clean Architecture در لایهٔ **Domain** زندگی می‌کند — توسط Application استفاده و توسط Infrastructure ذخیره می‌شود.

# ۷ — Value Objects

## مرجع

> [!info] همراه بخوانید
> [Value Objects در .NET — مبانی DDD](https://www.milanjovanovic.tech/blog/value-objects-in-dotnet-ddd-fundamentals)

## تعریف

> [!quote] Value Object در Clean Architecture
> یک **Value Object** در Clean Architecture از اصول **immutability**، **برابری بر اساس مقادیر** و **خوداعتبارسنجی** پیروی می‌کند. معمولاً در **Domain-Driven Design (DDD)** برای کپسوله‌کردن **منطق خاص دامنه** استفاده می‌شود.

| اصل | معنا | اجراکننده |
| --------- | ------- | ----------- |
| **بدون هویت (Identity-less)** | دو VO با دادهٔ یکسان *برابر* در نظر گرفته می‌شوند | `record`، `IEquatable<T>` |
| **Immutable** | پس از ساخت نمی‌تواند تغییر کند — با یک نمونهٔ جدید جایگزینش می‌کنید | `readonly record struct`، propertyهای get-only |
| **خوداعتبارسنجی** | invariantهای خودش را اجرا می‌کند — یک VO از نوع `Email` همیشه یک ایمیل معتبر نگه می‌دارد | constructor / factory method |

## بسیاری از objectها هویت مفهومی ندارند

> [!info] چرا وجود دارند
> بسیاری از objectها **هویت مفهومی ندارند**. می‌توانید آن‌ها را یک **ویژگی پیچیده** از یک entity در نظر بگیرید: با **ویژگی‌هایشان** تعریف می‌شوند، نه با یک **شناسه**.

به بیان دیگر، **Value Objectها objectهایی هستند که فقط با ویژگی‌ها و مقادیرشان شناخته می‌شوند.**

## مثال `Address`

> [!example] یک دانشجو و یک آدرس
> دانشجوی فصل Entities را بردارید ([[06 - Entities]]). یک دانشجو می‌تواند یک **آدرس** داشته باشد که از *نام شهر*، *خیابان*، *شمارهٔ خیابان*، *کدپستی* و غیره ساخته شده است.
> در دامنهٔ application، **آدرس یک Value Object است** — به‌جای یک نوع دادهٔ اولیه مثل `string`، `bool` و غیره.
> **تغییر یکی از ویژگی‌ها آدرس متفاوتی تولید می‌کند**: یک آدرس بیشتر شبیه یک **ویژگی پیچیده** از دانشجو است تا یک چیز که بتوان به آن اشاره کرد.

```csharp
public readonly record struct Address(string City, string Street, int Number, string PostalCode)
{
    public Address
    {
        if (string.IsNullOrWhiteSpace(City))       throw new DomainException("City is required.");
        if (string.IsNullOrWhiteSpace(Street))     throw new DomainException("Street is required.");
        if (Number <= 0)                           throw new DomainException("Street number must be positive.");
        if (string.IsNullOrWhiteSpace(PostalCode)) throw new DomainException("Postal code is required.");
    }
}

var a = new Address("Berlin", "Hauptstr.", 12, "10115");
var b = new Address("Berlin", "Hauptstr.", 12, "10115");
// a == b  → true   (value equality, no Id, no reference comparison)
```

## Value Objects در Clean Architecture

> [!important] قاعدهٔ لایه
> در Clean Architecture، Value Objectها در لایهٔ **Domain** (هسته) زندگی می‌کنند.
> - **لایهٔ Domain** → شامل **Entityها** و **Value Objectها**.
> - **لایهٔ Application** → آن‌ها را در use caseها استفاده می‌کند (command / query).
> - **لایهٔ Infrastructure** → آن‌ها را به **Owned Typeهای** EF Core map می‌کند.

> [!warning] چطور آن‌ها را ذخیره نکنیم
> دادن یک جدول جداگانه به `Address` با یک `Id`، یک Value Object را به Entity تبدیل می‌کند و قاعده‌ای را می‌شکند که می‌گوید *Value Objectها باید کاملاً در مالکیت entityهایشان باشند*. → [[08 - Storing Value Objects in the Database]]

> [!tip] مطالب مرتبط DDD
> *[[35 - Value Objects]]*، *[[36 - Storing Value Objects in DB]]* و *[[37 - Value Objects in Clean Architecture]]*.

---

**قبلی:** [[06 - Entities]] · **فهرست:** [[00 - Index]] · **بعدی:** [[08 - Storing Value Objects in the Database]]

#clean-architecture/domain-layer
