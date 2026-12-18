---
title: طراحی راهبردی در برابر طراحی taktیکی
lang: fa
dir: rtl
chapter: 5
section: مبانی
tags:
  - ddd
  - foundations
  - strategic-design
  - tactical-design
created: 2026-11-14
---

> [!abstract] فصل ۰۵ — مبانی
> دو نیمهٔ DDD: **طراحی راهبردی** دربارهٔ *چه* و *چرا* نسبت به کسب‌وکار تصمیم می‌گیرد، **طراحی taktیکی** دربارهٔ *چطور* پیاده‌سازی در کد.

# ۰۵ — طراحی راهبردی در برابر طراحی taktیکی

## دو خانوادهٔ الگو

> [!info] تقسیم
> **الگوهای راهبردی** — *چه* و *چرا* نسبت به کسب‌وکار.
> **الگوهای taktیکی** — *چطور* پیاده‌سازی را انجام می‌دهیم.

| | **راهبردی** | **taktیکی** |
| --- | ------------ | ------------ |
| پرسش | کسب‌وکار چیست و چرا مهم است؟ | چطور در کد نوشته می‌شود؟ |
| تولید می‌کند | مرزها و واژگان | کلاس‌ها، interfaceها و قواعد |
| مشارکت‌کنندگان | domain expertها **و** توسعه‌دهندگان | توسعه‌دهندگان |
| مصنوعات | Domain، Subdomain، Core / Generic / Supporting، Bounded Context، Ubiquitous Language، Context Map، الگوهای integration | Entity، Value Object، Aggregate، Domain Event، Domain Service، Repository، Factory |
| چه وقت | قبل از یک خط کد | بعد از توافق بر مرزها |
| هزینهٔ یک اشتباه | بسیار بالا — کل سامانه پیرامونش ساخته می‌شود | متوسط — قابل بازآرایی |

## تصویر کشف

فاز راهبردی، چنان‌که در کتاب Evans کشیده شده، دو فعالیت موازی است:

```text
   ┌─────────────────────────────┐        ┌─────────────────────────────┐
   │  Identifying the boundaries │        │  Finding the ubiquitous     │
   │  of subdomains              │        │  language                   │
   └──────────────┬──────────────┘        └──────────────┬──────────────┘
                  │                                      │
                  └──────────► using patterns ◄──────────┘
                              from Evans' book
```

> [!abstract] فاز راهبردی در یک خط
> **شناسایی مرزهای subdomainها** و **یافتن ubiquitous language** — با استفاده از الگوهای کتاب Evans.

## نردبان کتاب

مطالب از این نردبان بالا می‌رود، و الگوهای taktیکی فقط وقتی معنا پیدا می‌کنند که الگوهای راهبردی جا افتاده باشند:

| مرحله | پرسش | نکته‌ها |
| ----- | -------- | ----- |
| Domain و subdomainها | در چه کسب‌وکاری هستیم؟ | [[06 - What is a Domain]] → [[12 - Subdomain Distilling]] |
| Ubiquitous Language | واژه‌ها چه معنایی دارند؟ | [[14 - Ubiquitous Language]] |
| Bounded Context | model کجا معتبر است؟ | [[16 - Bounded Context (Part 1)]] |
| Context Map / integration | contextها چطور حرف می‌زنند؟ | [[21 - Integration of Bounded Contexts]] |
| Implementing business logic | model چقدر باید غنی باشد؟ | [[29 - Implementing Business Logic]] |
| الگوهای taktیکی | چطور می‌نویسیمش؟ | [[38 - Aggregates]] به بعد |

> [!tip] نردبان را وارونه نکنید
> تیمی که از الگوهای taktیکی شروع می‌کند («بیا aggregate بنویسیم») در واقع **طراحی از پایین به بالا** انجام می‌دهد: aggregateها را دیتابیس شکل می‌دهد، مرزها را aggregateها، و domain را هیچ چیز.

> [!warning] الگوهای taktیکی اجباری نیستند
> اگر مسئله ساده است، **Transaction Script** یا **Active Record** پاسخ درست است و DDD taktیکی over-engineering است. ببینید [[30 - Transaction Script]] و [[32 - Active Record]].

---

**قبلی:** [[04 - DDD vs Microservices]] · **فهرست:** [[00 - Index]] · **بعدی:** [[06 - What is a Domain]]
