---
title: Dependency Injection — فهرست
lang: fa
dir: rtl
tags:
  - dependency-injection
  - index
created: 2026-11-15
---

> [!abstract] Dependency Injection — وابستگی‌های یک کلاس را به آن بده، به‌جای اینکه خودش بسازد
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **Dependency Injection**: از تفکیک **principle / pattern / framework** و اینکه **IoC** چطور کار می‌کند، از راه **tight coupling**، **سه نوع injection**، **container داخلی ASP.NET Core** (`IServiceCollection`، `IServiceProvider`، `ServiceDescriptor`)، **lifetimeهای** سرویس، **keyed serviceها**، **singleton در برابر static**، **multi-tenancy**، **scoped resolution** و **resolve کردن یک سرویس در startup**.
>
> **۱۴ یادداشت** (۱۳ فصل + یک ضمیمهٔ استایل) · دقیقاً به ترتیب مطالب اصلی · همهٔ متن‌های فارسی به انگلیسی بازنویسی شده‌اند.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 ۱. مبانی · `01 – 02`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - Dependency Injection Principles]] |
| 02 | [[02 - Inversion of Control and IoC Containers]] |

## 🟦 ۲. Coupling و انواع Injection · `03 – 04`

| # | یادداشت |
| :-: | ---- |
| 03 | [[03 - Tight Coupling and the DI Design Pattern]] |
| 04 | [[04 - Types of Dependency Injection]] |

## 🟩 ۳. DI در ASP.NET Core · `05 – 09`

| # | یادداشت |
| :-: | ---- |
| 05 | [[05 - DI in ASP.NET Core]] |
| 06 | [[06 - Framework Services and Application Services]] |
| 07 | [[07 - Important Interfaces and Classes]] |
| 08 | [[08 - Service Lifecycle]] |
| 09 | [[09 - Keyed Services]] |

## 🟧 ۴. انتخاب‌های طراحی · `10 – 12`

| # | یادداشت |
| :-: | ---- |
| 10 | [[10 - Singleton Class over Static Class]] |
| 11 | [[11 - Multi-Tenancy in DI]] |
| 12 | [[12 - Framework Registered Services]] |

## 🟨 ۵. Runtime Resolution · `13`

| # | یادداشت |
| :-: | ---- |
| 13 | [[13 - Resolve a Service at Startup]] |

## ⬛ Appendix

| # | یادداشت |
| :-: | ---- |
| — | [[Style Snippet]] *(CSS اختیاری برای این پوشه)* |
| — | [[Dependency Injection]] *(مطالب منبع اصلی)* |

---

> [!tip] شیوهٔ خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#dependency-injection/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] استایل‌دهی
> برای دیدن snippet اختیاری CSS به [[Style Snippet]] نگاه کنید — همین حالا در `.obsidian/snippets/dependency-injection-notes.css` نصب شده و palette رنگی DI، headingهای کارت‌مانند، نوارهای رنگی code و palette آرام‌تر برای code را به این پوشه اضافه می‌کند.

> [!note] سیاست ترجمه
> فایل اصلی مقدار کمی متن فارسی داشت و بخشی از آن **دوبار encode شده** بود (بایت‌های UTF-8 که به‌شکل Windows-1252 خوانده شده بودند)، پس glyphهای bullet و dash به‌شکل دنباله‌های به‌هم‌ریخته به‌جای `●`، `—`، `→` ظاهر می‌شدند. در این یادداشت‌ها **هر جملهٔ فارسی به انگلیسی بازنویسی** شده است؛ اصطلاح تخصصی انگلیسی در همه‌جا حفظ می‌شود، حتی داخل code، جدول‌ها و diagramها.
>
> نسخهٔ `-fa` هر یادداشت، ترجمهٔ فارسی همان مطالب است: **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند** و متن به‌صورت راست‌به‌چپ (`dir: rtl`) ارائه می‌شود.

> [!info] پوشه‌های مرتبط
> DI همان چسبی است که **[[04 - The Dependency Rule|Dependency Rule]]** در Clean Architecture را کار می‌اندازد: پروژهٔ WebApi همان *composition root* است که پیاده‌سازی‌ها در آن علیه interfaceهای اعلام‌شده توسط لایه‌های درونی ثبت می‌شوند. همان container داخلی در سراسر یادداشت‌های **[[00 - Index|Clean Architecture]]** و **[[00 - Index|Entity Framework]]** استفاده می‌شود — مثلاً `AddDbContext` در *[[04 - DbContext Lifetime]]*، interceptorها در *[[08 - Interceptors]]*.
> اصول عمومی طراحی پشت این یادداشت‌ها در *[[39 - SOLID Principles]]* است (حرف **D** در SOLID همان Dependency Inversion Principle است).

#dependency-injection/index
