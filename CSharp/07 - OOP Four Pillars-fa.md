---
title: چهار ستون OOP
lang: fa
dir: rtl
chapter: 7
section: چهار ستون OOP
tags:
  - csharp
  - oop
created: 2026-11-14
---

> [!abstract] فصل ۰۷ — چهار ستون OOP
> یک **object** واقعاً چیست، **مفاهیم** OOP، و نقشهٔ هر چیزی که بعد می‌آید.

# ۰۷ — چهار ستون OOP

> [!quote] تعریف
> یک object در دنیای واقعی یک **چیز (thing)** است — مثل یک ماشین یا یک شخص. یک object در برنامه‌نویسی اغلب چیزی در دنیای واقعی را بازنمایی می‌کند (یک محصول، یک حساب بانکی)، اما می‌تواند چیزی **انتزاعی‌تر** هم باشد.

## مفاهیم OOP

| مفهوم | فصل |
| ------- | ------- |
| **Encapsulation** | [[09 - Encapsulation]] |
| **Composition** | [[10 - Composition and Aggregation]] |
| **Aggregation** | [[10 - Composition and Aggregation]] |
| **Inheritance** | [[11 - Inheritance and Polymorphism]] |
| **Abstraction** | [[08 - Abstraction]] |
| **Polymorphism** | [[11 - Inheritance and Polymorphism]] |

## چرا OOP استفاده می‌شود

رویکردی برای طراحی و ساخت applicationهایی که:

- **انعطاف‌پذیر (Flexible)** — نیازمندی‌های جدید با افزودن کلاس اضافه می‌شوند، نه با بازنویسی کد.
- **طبیعی (Natural)** — کد به زبان دامنه حرف می‌زند («یک Customer یک Order ثبت می‌کند»).
- **قابل تست (Testable)** — objectهای کوچک و خوب‌ساخته را می‌توان به‌صورت جداگانه تست کرد.
- **خوب‌ساخته (Well-crafted)** — با **شناسایی کلاس‌ها** و **جداسازی مسئولیت‌ها**، objectها به‌تمیزی با یکدیگر تعامل می‌کنند.
- **قابل استفادهٔ مجدد (Reusable)** — برقراری رابطه‌ها به شما اجازه می‌دهد از آنچه از قبل هست بهره ببرید.

```text
Identify classes → Separate responsibilities → Establish relationships → Leverage reuse
```

## نقشهٔ واژگان

| حوزه | اصطلاحاتی که می‌بینید |
| ---- | ------------------- |
| **Objectها** | Methods & Encapsulation، Attributes، Getters، Access modifiers |
| **ساخت** | Constructors & Destructors، Static classes & Static methods |
| **Abstraction** | Abstraction، Interfaces & Mixins، Polymorphism |
| **رابطه‌ها** | Association، Aggregation & Composition، Delegates |

## بعد چه می‌آید

> [!info] ترتیب خواندن
> ۱. **Abstraction** — فقط آنچه مهم است را نگه دار. ([[08 - Abstraction]])
> ۲. **Encapsulation** — جزئیات درونی را پنهان کن. ([[09 - Encapsulation]])
> ۳. **Composition & Aggregation** — از objectها object بساز. ([[10 - Composition and Aggregation]])
> ۴. **Inheritance & Polymorphism** — reuse و override. ([[11 - Inheritance and Polymorphism]])

---

**قبلی:** [[06 - Object Relationships]] · **بعدی:** [[08 - Abstraction]]

#csharp/oop
