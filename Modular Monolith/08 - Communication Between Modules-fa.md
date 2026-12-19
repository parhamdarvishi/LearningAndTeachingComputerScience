---
title: ارتباط بین ماژول‌ها
lang: fa
dir: rtl
chapter: 8
section: پیاده‌سازی
tags:
  - modular-monolith
  - communication
  - integration-events
  - domain-events
created: 2026-12-19
---

> [!abstract] فصل ۸ — پیاده‌سازی
> ماژول‌ها باید **با هم همکاری کنند**، اما ارتباط‌شان باید **مرزها را حفظ کند**. دو رویکرد رایج عبارت‌اند از **فراخوانی همگام (synchronous) contract** و **ارتباط مبتنی بر event**. انتخاب درست به **نیاز business** بستگی دارد، نه به ترجیح سلیقه‌ای.

# ۸ — ارتباط بین ماژول‌ها

> [!quote] عیناً
> ماژول‌ها باید با هم همکاری کنند، اما ارتباط باید **مرزهای آن‌ها را حفظ کند**.
>
> دو رویکرد رایج عبارت‌اند از **فراخوانی همگام از طریق contract** و **ارتباط مبتنی بر event**.

## ۱. ارتباط همگام (synchronous) از طریق contractها

> [!quote] عیناً
> وقتی یک ماژول برای **ادامهٔ عملیات فعلی‌اش به پاسخ** نیاز دارد، از contract استفاده کنید.
>
> مثال: پیش از ساخت یک رزرو، **Appointment Management** باید بداند که آیا doctor **فعال** است یا نه.

```text
Appointment Module
       |
       | GetDoctorStatus(doctorId)
       v
Doctor Module
       |
       | returns status
       v
Appointment Module
```

> [!quote] عیناً
> فراخواننده پاسخ را دریافت می‌کند و تصمیم می‌گیرد که **بعدش چه کند**.

## ۲. ارتباط مبتنی بر event

> [!quote] عیناً
> وقتی یک ماژول **اعلام می‌کند اتفاقی افتاده** و سایر ماژول‌های علاقه‌مند **ممکن است واکنش نشان دهند**، از event استفاده کنید.

> [!example] مثال
> ۱. **Doctor Management** تخصص یک doctor را تغییر می‌دهد.
> ۲. `DoctorSpecialtyChanged` را publish می‌کند.
> ۳. ماژول‌های علاقه‌مند، اگر لازم باشد دادهٔ خودشان را به‌روز کنند یا کار دیگری انجام دهند، event را handle می‌کنند.

```text
Doctor Module
      |
      | publishes
      v
DoctorSpecialtyChanged
      |
      +--------------------+
      |                    |
      v                    v
Appointment Module    Notification Module
```

> [!quote] عیناً
> در یک Modular Monolith، eventها می‌توانند **درون process (in-process)** dispatch شوند. این کار به **message broker بیرونی مثل RabbitMQ** نیاز ندارد.

> [!info] مزیت بزرگ در-process
> dispatch در-process **ساده‌تر** و **debugپذیرتر** است: خطاستک در همان process است، نه در یک log توزیع‌شده. تنها هزینه‌اش این است که پس از **restart** یا **crash**، رویدادهای در صف از دست می‌روند — پس لازم است دقیقاً بدانیم eventها فقط برای **کار پس از وقوع** استفاده می‌شوند، نه به‌عنوان **منبع حقیقت**.

## Domain Event در برابر Integration Event

> [!quote] عیناً
> - **Domain Event:** چیزی معنادار را که **درون domain یک ماژول** رخ داده نمایندگی می‌کند. معمولاً **داخل همان ماژول** استفاده می‌شود.
> - **Integration Event:** **واقعیتی را در مرز ماژول‌ها** منتقل می‌کند تا سایر ماژول‌ها بتوانند واکنش نشان دهند.
>
> نام‌گذاری و پیاده‌سازی دقیق به **معماری** بستگی دارد. یک domain event ممکن است پیش از publish شدن به سایر ماژول‌ها به یک **integration event ترجمه شود**.

| | Domain Event | Integration Event |
|---|---|---|
| دامنه | **داخل** یک ماژول | **بین** ماژول‌ها |
| مصرف‌کننده | handlerهای همان ماژول | ماژول‌های دیگر |
| Contract | داخلی؛ آزادانه بی‌رود | عمومی؛ پایدار و نسخه‌پذیر |
| نام | زبان domain | زبان integration |

## کدام رویکرد را انتخاب کنیم؟

> [!quote] جدول راهنما
> | موقعیت | رویکرد مناسب |
> |---|---|
> | **پاسخ فوری لازم است** | synchronous contract/query |
> | **اعلام این‌که اتفاقی افتاد** | event |
> | **ماژول دیگری باید مستقل واکنش نشان دهد** | integration event |
> | **هماهنگی یک workflow با پاسخ روشن** | contract یا یک workflow صریح در application |
>
> **eventها همیشه بهتر نیستند.** بر اساس **نیاز business** انتخاب کنید.

> [!tip] سه سؤال تصمیم
> ۱. آیا فراخواننده **به پاسخ برای ادامهٔ کار** نیاز دارد؟ → contract.
> ۲. آیا می‌خواهیم **چند مصرف‌کننده مستقل** مطلع شوند؟ → event.
> ۳. اگر handler بعداً شکست بخورد، **business** چه می‌خواهد؟ → این تعیین می‌کند synchronous یا asynchronous.

## in-process بودن، *خودکار* قابل‌اعتماد نمی‌شود

> [!quote] عیناً
> یک event dispatcher در-process از یک **message broker توزیع‌شده ساده‌تر** است، اما همچنان به تصمیم‌های روشن دربارهٔ **failure handlerها، مرزهای transaction، ترتیب، و اینکه handlerها به‌صورت synchronous یا asynchronous اجرا شوند** نیاز دارد.

> [!warning] این‌ها را باید تصمیم بگیرید
> - **شکست handler**: exception باعث rollback می‌شود، یا در log ثبت و نادیده گرفته می‌شود؟
> - **مرز transaction**: event درون همان transaction publish می‌شود یا پس از commit؟
> - **ترتیب**: آیا handler با ترتیب خاصی باید اجرا شود؟
> - **همگامی**: handlerها inline اجرا می‌شوند یا بعداً؟

## این مسیر به کجا می‌رسد

> [!info] بعدی
> ماژول‌ها با هم حرف می‌زنند — حالا ببینیم **داده** را چطور مالک می‌شوند → [[09 - Data Ownership and EF Core]].

---

**قبلی:** [[07 - Encapsulation and Dependencies]] · **فهرست:** [[00 - Index]] · **بعدی:** [[09 - Data Ownership and EF Core]]

#modular-monolith/implementation
