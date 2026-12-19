---
title: Modular Monolith چیست؟
lang: fa
dir: rtl
chapter: 1
section: مبانی و مقایسه
tags:
  - architectural-style
  - modular-monolith
  - foundations
  - definition
created: 2026-12-19
---

> [!abstract] فصل ۱ — مبانی و مقایسه
> یک **Modular Monolith** یک **سبک معماری** است که در آن اپلیکیشن به‌صورت **یک واحد** ساخته و deploy می‌شود، در حالی که **سورس‌کد آن به ماژول‌های جداگانه** سازمان‌دهی شده است. هر ماژول یک **business capability** را نمایندگی می‌کند و مسئول **قواعد و جزئیات پیاده‌سازی خودش** است.

# ۱ — Modular Monolith چیست؟

## تعریف

> [!quote] عیناً
> یک **Modular Monolith** یک **سبک معماری** است که در آن اپلیکیشن به‌صورت یک **واحد واحد** ساخته و deploy می‌شود، در حالی که **سورس‌کد آن به ماژول‌های جداگانه** سازمان‌دهی شده است.
>
> هر ماژول یک **business capability** را نمایندگی می‌کند و مسئول **قواعد و جزئیات پیاده‌سازی خودش** است.

> [!tip] مدل ذهنی
> **یک اپلیکیشن deployable، با مرزهای داخلیِ صریح.**
>
> تفاوت با مونولیت سنتی اینجا است: مرزها **عمدی** و **قابل‌اعمال** هستند — نه فقط چند folder در کنار هم.

## ویژگی‌های مهم

- اپلیکیشن معمولاً در **یک process** اجرا می‌شود.
- ماژول‌ها **با هم** ساخته و deploy می‌شوند.
- هر ماژول یک **مسئولیت به‌وضوح تعریف‌شده** دارد.
- ماژول‌ها یک **public API کوچک** یا مجموعه‌ای از **contractها** را بیرون می‌دهند.
- **جزئیات پیاده‌سازی داخلی** باید از سایر ماژول‌ها پنهان بماند.
- ماژول‌ها باید از **دسترسی مستقیم به داده و کلاس‌های داخلی یکدیگر** پرهیز کنند.

## مثال

در یک سیستم نوبت‌دهی پزشک:

| ماژول | مسئولیت |
| ----- | ------- |
| **Doctor Management** | مدیریت پروفایل پزشک و اطلاعات حرفه‌ای |
| **Appointment Management** | مدیریت availability، رزروها و وضعیت نوبت |
| **Payment Management** | مدیریت پرداخت‌ها و بازپرداخت‌ها |
| **Notification Management** | ارسال پیام‌ها و notificationها |

این ماژول‌ها به **یک اپلیکیشن** تعلق دارند، اما هر کدام **یک مسئولیت متمایز** دارند.

## چه چیزی آن را modular می‌کند؟

> [!warning] پوشه‌سازی کافی نیست
> ساختن پوشه‌ها یا projectهای جداگانه به‌طور خودکار یک Modular Monolith نمی‌سازد. معماری تنها زمانی modular می‌شود که مرزها از طریق **dependency ruleها، public contractها، کپسوله‌سازی و مالکیت داده** اعمال شوند.

| نشانهٔ «فقط پوشه‌ای» | نشانهٔ «واقعاً modular» |
| --------------------- | ------------------------ |
| folderها با نام موضوع | project/assembly جدا برای هر ماژول |
| همه‌چیز `public` | `internal` برای جزئیات پیاده‌سازی |
| هر ماژول به `DbContext` دیگری دست می‌زند | هر ماژول فقط `DbContext` خودش را می‌بیند |
| وابستگی‌ها تصادفی‌اند | وابستگی‌ها با ruleها و architecture testها اعمال می‌شوند |

## در .NET

یک Modular Monolith را می‌توان با ASP.NET Core و با استفاده از **چند project یا assembly** پیاده‌سازی کرد. اپلیکیشن ASP.NET Core نقش **host** را بازی می‌کند و ماژول‌ها را در زمان startup **compose** می‌کند.

```text
ASP.NET Core Host
   ├── references DoctorManagement.Contracts
   ├── references AppointmentManagement.Contracts
   └── composes modules at startup
        ├── AddDoctorModule()        •  AddAppointmentModule()
        ├── MapDoctorModule()        •  MapAppointmentModule()
```

> [!info] Host، ماژول‌ها را compose می‌کند
> Host خودِ ماژول‌ها را نمی‌شناسد؛ فقط **entry pointهای عمومی** آن‌ها را صدا می‌زند. جزئیات در [[10 - Registering Modules in ASP.NET Core]].

## این مسیر به کجا می‌رسد

> [!info] بعدی
> تفاوت این معماری با مونولیت سنتی → [[02 - Traditional Monolith vs Modular Monolith]] · سپس مقایسه با Microservices → [[03 - Modular Monolith vs Microservices]].

> [!info] مرتبط
> - [[04 - Modules and Module Boundaries]]
> - [[06 - Organizing Modules in .NET]]
> - [[07 - Encapsulation and Dependencies]]

---

**فهرست:** [[00 - Index]] · **بعدی:** [[02 - Traditional Monolith vs Modular Monolith]]

#modular-monolith/foundations
