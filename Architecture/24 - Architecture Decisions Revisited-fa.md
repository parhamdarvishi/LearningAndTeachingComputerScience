---
title: بازبینی Architecture Decisions
lang: fa
dir: rtl
chapter: 24
section: تاریخ و تحول
tags:
  - architecture
  - architecture-decision
  - design-principles
  - trade-offs
created: 2026-11-15
---

> [!abstract] فصل ۲۴ — تاریخ و تحول
> معماری یک **مجموعه trade-off** است. نمی‌توانید هر تیمی را مجبور کنید هر قاعده‌ای را پیاده کند — شما قوانین را می‌نویسید، اما این architect است که تصمیم می‌گیرد **چقدر** اجرا شود، به‌نسبت تیم. سپس **تیم فنی** با **design principleهایی** می‌آید که نشان می‌دهند یک characteristic واقعاً *چطور* محقق می‌شود.

# ۲۴ — بازبینی Architecture Decisions

## Trade-off، نه مطلق

> [!quote] از منبع
> به‌عنوان architect **موظف نیستید هر تک‌مورد را پیاده کنید** — این یک سری **trade-off** است. می‌توانید قوانین و قانون‌ها را بنویسید، اما به‌طور کلی architect است که نسبت را به‌نسبت تیم تعیین می‌کند.

| موقعیت | موضع معقول |
| --------- | ----------------- |
| تیم‌های بزرگ و باتجربه | قوانین را با fitness functionهای خودکار اجرا کن |
| تیم‌های کوچک یا junior | قوانین کمتر، coaching بیشتر |
| محدودیت‌های legacy | varianceهای مستند را بپذیر → [[14 - Asynchronous Capabilities and Variance]] |

## جایگاه design principles

> [!quote] از منبع
> حالا فرض کنید برای یک characteristic مشخص، معماری‌ای انتخاب کرده‌اید. **چطور نشان می‌دهید که این characteristic درست و کامل پیاده می‌شود؟**
>
> اینجاست که **تیم فنی** با **design principleهایی** می‌آید که **رسیدن به آن characteristic را تضمین می‌کنند**. برای مثال: معماری microservice با **performance** در نظر — تیم نشان می‌دهد چطور محقق خواهد شد.

```text
   Architect:  "This system must be performant."      ← characteristic
        │
        ▼
   Team:       "Here is how we guarantee it:"          ← design principles
               • async messaging between services
               • local caches, no chatty calls
               • p95 < 200 ms measured in CI
```

> [!important] تقسیم کار
> Architect بیان می‌کند **چه چیزی باید درست باشد**؛ تیم فنی بیان می‌کند **چطور درست نگه داشته می‌شود**، با design principleها. هیچ‌کدام نمی‌توانند نیمهٔ دیگری را انجام دهند.

> [!info] بعدی
> سبک layered چطور برای پشتیبانی از interfaceها و adapterها تحول یافت → [[25 - Layered Architecture Revisited]].

---

**قبلی:** [[23 - Architecture Characteristics Revisited]] · **فهرست:** [[00 - Index]] · **بعدی:** [[25 - Layered Architecture Revisited]]

#architecture/decisions
