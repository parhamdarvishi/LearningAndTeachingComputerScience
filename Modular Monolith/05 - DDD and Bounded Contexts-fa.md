---
title: DDD و Bounded Contextها
lang: fa
dir: rtl
chapter: 5
section: طراحی مرزها
tags:
  - modular-monolith
  - ddd
  - bounded-context
  - domain-model
created: 2026-12-19
---

> [!abstract] فصل ۵ — طراحی مرزها
> **Domain-Driven Design (DDD)** مفاهیم و تکنیک‌هایی برای **فهم domainهای پیچیدهٔ business** و **مدل‌سازی حول business ruleها** فراهم می‌کند. یکی از مفاهیم مهم DDD، **Bounded Context** است: مرزی صریح که درون آن یک **domain model** و **اصطلاحاتش** معنای یکدستی دارند.

# ۵ — DDD و Bounded Contextها

## مقدمه

> [!quote] عیناً
> **Domain-Driven Design (DDD)** مفاهیم و تکنیک‌هایی برای **فهم domainهای پیچیدهٔ business** و **مدل‌سازی آن‌ها حول business ruleها** فراهم می‌کند.
>
> یکی از مفاهیم مهم DDD، **Bounded Context** است.

## Bounded Context چیست؟

> [!quote] عیناً
> یک **Bounded Context** مرزی صریح است که درون آن یک **domain model مشخص و اصطلاحاتش** معنای **یکدستی** دارند.
>
> **یک کلمهٔ یکسان** می‌تواند در contextهای مختلف **مفاهیم متفاوتی** را نمایندگی کند. یک Bounded Context روشن می‌کند که در یک ناحیهٔ مشخص، **کدام مدل و کدام ruleها** اعمال می‌شوند.

> [!example] یک کلمه، دو معنا — «Appointment»
> در **Appointment Management**، «Appointment» یک **رزرو با وضعیت** است: `Requested → Confirmed → Cancelled`، با قواعد availability.
> در **Payment Management**، همان «Appointment» فقط یک **شناسه برای ارجاع** است؛ آنجا «پرداخت» و «بازپرداخت» مدل واقعی‌اند.
> هر context مدل خودش را دارد — و همان کلمه معنای متفاوتی می‌گیرد.

## نسبت آن با ماژول چیست؟

> [!quote] عیناً
> یک Bounded Context و یک ماژول نرم‌افزاری **دقیقاً یک چیز نیستند**:
>
> - **Bounded Context** یک **مرز domain-model** است.
> - **Module** یک **مرز پیاده‌سازی** در نرم‌افزار است.
>
> در یک Modular Monolith، یک Bounded Context **اغلب نقطهٔ شروع قوی** برای تعریف یک ماژول است. نگاشت باید همچنان در برابر **مسئولیت‌ها و وابستگی‌های واقعی سیستم** اعتبارسنجی شود.

| | Bounded Context | Module |
|---|---|---|
| ماهیت | مرز **مدل domain** | مرز **پیاده‌سازی** |
| از کجا می‌آید | از زبان و ruleهای business | از تصمیم‌های مهندسی |
| چه چیزی را می‌گوید | کدام مدل و اصطلاحات معتبرند | کدام کد و contract کجاست |
| رابطه | نقطهٔ شروع قوی | پیاده‌سازی مرز |

## مثال: سیستم نوبت‌دهی پزشک

> [!quote] عیناً
> contextهای ممکن می‌توانند شامل این‌ها باشند:
>
> - **Doctor Management:** پروفایل پزشک و جزئیات حرفه‌ای.
> - **Appointment Management:** availability، رزرو، تأیید و لغو.
> - **Payment Management:** قواعد پرداخت و بازپرداخت.
> - **Notification Management:** تحویل notificationهای SMS و email.
>
> این‌ها **مرزهای کاندید** هستند، نه قاعده‌ای که **هر اسم باید به یک context یا module جدا تبدیل شود**.

## یک توالی عملی

> [!quote] عیناً
> ۱. **نیازها و workflowهای business** را بفهمید.
> ۲. **مفاهیم، ruleها و زبان domain** را شناسایی کنید.
> ۳. نواحی‌ای با **مدل‌ها و مسئولیت‌های متمایز** پیدا کنید.
> ۴. **Bounded Contextها و روابط بین‌شان** را تعریف کنید.
> ۵. از این مرزها برای **طراحی ماژول‌ها** استفاده کنید.
> ۶. با بهتر فهمیدن domain، **مرزها را بازبینی کنید**.

> [!info] DDD مرز را کشف می‌کند، سرویس نمی‌سازد
> DDD به کشف مرزها کمک می‌کند؛ اما مقرر نمی‌کند که **هر Bounded Context باید به یک deployable service جدا تبدیل شود**.

## این مسیر به کجا می‌رسد

> [!info] بعدی
> حالا که دربارهٔ مرزها تصمیم گرفتیم، ببینیم در .NET چطور سازمان‌دهی می‌شوند → [[06 - Organizing Modules in .NET]].

---

**قبلی:** [[04 - Modules and Module Boundaries]] · **فهرست:** [[00 - Index]] · **بعدی:** [[06 - Organizing Modules in .NET]]

#modular-monolith/boundaries
