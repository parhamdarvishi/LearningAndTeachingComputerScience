---
title: تست یک Modular Monolith
lang: fa
dir: rtl
chapter: 11
section: کیفیت و تصمیم‌گیری
tags:
  - modular-monolith
  - testing
  - architecture-tests
  - integration-tests
created: 2026-12-19
---

> [!abstract] فصل ۱۱ — کیفیت و تصمیم‌گیری
> یک Modular Monolith را می‌توان در **چند سطح** تست کرد: از **unit test** برای قواعد domain، تا **integration test** برای زیرساخت، **module test** از طریق public API، و در نهایت **architecture test** برای اعمال **قواعد معماری**. سطح آخر مزیت ویژهٔ این معماری است.

# ۱۱ — تست یک Modular Monolith

> [!quote] عیناً
> یک Modular Monolith را می‌توان در **چند سطح** تست کرد.

## ۱. Unit testها

> [!quote] عیناً
> **قواعد domain و application logic** را به‌صورت مجزا تست کنید.
>
> مثال: بررسی کنید که یک بیمار **نمی‌تواند یک slot نوبتِ در دسترس نبوده را رزرو کند**.

## ۲. Integration testها

> [!quote] عیناً
> تعامل با **زیرساخت** مثل **EF Core، database و سرویس‌های بیرونی** را تست کنید.

## ۳. Module testها

> [!quote] عیناً
> یک ماژول را از طریق **public API یا contractهایش** تست کنید. این تست‌ها کمک می‌کنند تأیید شود که ماژول برای **مصرف‌کننده‌هایش** درست رفتار می‌کند.

## ۴. Architecture testها

> [!quote] عیناً
> **قواعد معماری** را بررسی کنید، مثل:
>
> - **Appointment Management نباید به project مربوط به Infrastructure ماژول Doctor Management رفرنس بدهد.**
> - **پیاده‌سازی داخلی یک ماژول نباید public باشد.**
> - **وابستگی‌ها باید از جهت موردنظر پیروی کنند.**
> - **ماژول‌ها نباید به database context یک ماژول دیگر دسترسی داشته باشند.**

```text
   کجا تست می‌کنیم؟
   ┌──────────────────────────────────────────────────────────┐
   │  Architecture tests   ← قواعد مرز را در CI اعمال می‌کنند │
   ├──────────────────────────────────────────────────────────┤
   │  Module tests         ← رفتار از دید مصرف‌کننده          │
   ├──────────────────────────────────────────────────────────┤
   │  Integration tests    ← EF Core / DB / سرویس بیرونی      │
   ├──────────────────────────────────────────────────────────┤
   │  Unit tests           ← قواعد domain و application logic │
   └──────────────────────────────────────────────────────────┘
```

> [!tip] Architecture test، بهترین ابزار نگهبانی
> این تست‌ها در هر اجرای CI **ruleهای مرزی** را بررسی می‌کنند و مانع **بازگشت مرزها** می‌شوند. معمولاً با کتابخانه‌ای مثل `NetArchTest` یا `ArchUnitNET` نوشته می‌شوند.

## مهم

> [!quote] عیناً
> یک **تک deployment** می‌تواند برخی **end-to-end testها و local development** را از یک سیستم توزیع‌شده **ساده‌تر** کند، اما **به‌طور خودکار هر تست را آسان نمی‌کند**. Testability همچنان به **طراحی خوب، مرزهای روشن و وابستگی‌های قابل‌مدیریت** بستگی دارد.

## این مسیر به کجا می‌رسد

> [!info] بعدی
> همه‌چیز کار می‌کند و تست می‌شود — اما **بهای** این معماری چیست؟ → [[12 - Advantages and Trade-offs]].

---

**قبلی:** [[10 - Registering Modules in ASP.NET Core]] · **فهرست:** [[00 - Index]] · **بعدی:** [[12 - Advantages and Trade-offs]]

#modular-monolith/quality
