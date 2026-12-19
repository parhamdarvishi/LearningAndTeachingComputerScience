---
title: Modular Monolith — فهرست
lang: fa
dir: rtl
tags:
  - architecture
  - modular-monolith
  - index
created: 2026-12-19
---

> [!abstract] Modular Monolith — مرزی که قابل‌دفاع است
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **Modular Monolith**: از **اینکه یک Modular Monolith چیست** و با مونولیت سنتی و Microservices چه تفاوتی دارد، از طریق **ماژول‌ها و مرزهایشان**، **DDD و Bounded Contextها**، **سازمان‌دهی ماژول‌ها در .NET**، **کپسوله‌سازی و وابستگی‌ها**، تا **ارتباط بین ماژول‌ها**، **مالکیت داده و EF Core**، **ثبت ماژول‌ها در ASP.NET Core**، **تست**، و در پایان **مزایا، بده‌بستان‌ها و اینکه چه زمانی این معماری را انتخاب کنیم**.
>
> **۱۴ یادداشت** · دقیقاً به ترتیب مطالب اصلی · همهٔ متن‌های فارسی به انگلیسی بازنویسی شده‌اند.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟦 ۱. مبانی و مقایسه · `01 – 04`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - What is a Modular Monolith]] |
| 02 | [[02 - Traditional Monolith vs Modular Monolith]] |
| 03 | [[03 - Modular Monolith vs Microservices]] |
| 04 | [[04 - Modules and Module Boundaries]] |

## 🟩 ۲. طراحی مرزها · `05 – 07`

| # | یادداشت |
| :-: | ---- |
| 05 | [[05 - DDD and Bounded Contexts]] |
| 06 | [[06 - Organizing Modules in .NET]] |
| 07 | [[07 - Encapsulation and Dependencies]] |

## 🟧 ۳. پیاده‌سازی · `08 – 10`

| # | یادداشت |
| :-: | ---- |
| 08 | [[08 - Communication Between Modules]] |
| 09 | [[09 - Data Ownership and EF Core]] |
| 10 | [[10 - Registering Modules in ASP.NET Core]] |

## 🟪 ۴. کیفیت و تصمیم‌گیری · `11 – 13`

| # | یادداشت |
| :-: | ---- |
| 11 | [[11 - Testing a Modular Monolith]] |
| 12 | [[12 - Advantages and Trade-offs]] |
| 13 | [[13 - When to Choose a Modular Monolith]] |

---

> [!tip] شیوهٔ خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#modular-monolith/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!note] سیاست ترجمه
> در این یادداشت‌ها همهٔ متن‌های فارسی به انگلیسی بازنویسی شده‌اند؛ اصطلاح تخصصی انگلیسی در همه‌جا حفظ می‌شود، حتی داخل جدول‌ها، diagramها و متن جاری.
>
> نسخهٔ `-fa` هر یادداشت، ترجمهٔ فارسی همین مطالب است: **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند** و متن به‌صورت راست‌به‌چپ (`dir: rtl`) ارائه می‌شود.

> [!info] مسیر یادگیری
> ۱. معماری را بفهمید و تفاوتش با مونولیت سنتی را درک کنید.
> ۲. business capabilityها و مرزهای ماژول را شناسایی کنید.
> ۳. از مفاهیم DDD، به‌ویژه Bounded Contextها، برای شکل‌دادن به مرزها استفاده کنید.
> ۴. هر ماژول را سازمان دهید و کپسوله‌سازی را اعمال کنید.
> ۵. استراتژی مناسب برای ارتباط و مالکیت داده انتخاب کنید.
> ۶. ماژول‌ها را در host مربوط به ASP.NET Core ثبت و تست کنید.

> [!info] سیستم نمونه
> یک سیستم نوبت‌دهی پزشک می‌تواند ماژول‌هایی مثل **Doctor Management**، **Appointment Management**، **Payment Management** و **Notification Management** داشته باشد. این‌ها مرزهای نمونه‌اند؛ طراحی نهایی باید بر اساس business ruleها و domain model واقعی شکل بگیرد.

> [!info] پوشه‌های مرتبط
> **[[00 - Index|Architecture]]** — الگوهای معماری در سطح بالا.
> **[[00 - Index|Clean Architecture]]** — طراحی داخل هر ماژول.
> **[[00 - Index|Domain Driven Design]]** — مفاهیم عمیق‌تر DDD، از جمله Bounded Context.
> **[[00 - Index|Microservice]]** — طرف دیگر این مقایسه.

#modular-monolith/index
