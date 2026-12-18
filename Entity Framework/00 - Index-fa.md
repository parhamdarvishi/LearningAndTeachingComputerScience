---
title: EF Core — فهرست
lang: fa
dir: rtl
tags:
  - entity-framework
  - ef-core
  - index
created: 2026-11-14
---

> [!abstract] Entity Framework Core — object-relational mapping برای .NET
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **Entity Framework**: از **ORM چیست** و اینکه SQL Server داده را چطور ذخیره می‌کند، از طریق **اولین `DbContext`**، **conventionها و configuration**، **relationshipها**، **owned typeها**، **استراتژی‌های inheritance** و **change tracking**، تا **migrationها** و **بهینه‌سازی query**.
>
> **۱۷ یادداشت** · دقیقاً به ترتیب مطالب اصلی · همه‌ی متن‌های فارسی به انگلیسی بازنویسی شده‌اند.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 ۱. مبانی · `01 – 02`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - What is Entity Framework]] |
| 02 | [[02 - Databases and SQL]] |

## 🟩 ۲. شروع کار · `03 – 05`

| # | یادداشت |
| :-: | ---- |
| 03 | [[03 - Create First App With EF]] |
| 04 | [[04 - DbContext Lifetime]] |
| 05 | [[05 - Saving Data]] |

## 🟦 ۳. Modelling · `06 – 08`

| # | یادداشت |
| :-: | ---- |
| 06 | [[06 - Conventions in EF]] |
| 07 | [[07 - Configuration in EF]] |
| 08 | [[08 - Interceptors]] |

## 🟧 ۴. Relationshipها · `09 – 12`

| # | یادداشت |
| :-: | ---- |
| 09 | [[09 - Relations]] |
| 10 | [[10 - Owned Types and Table Splitting]] |
| 11 | [[11 - Inheritance Mapping - TPH and TPT]] |
| 12 | [[12 - Keys, Views and Hierarchies]] |

## 🟨 ۵. Runtime · `13 – 14`

| # | یادداشت |
| :-: | ---- |
| 13 | [[13 - Change Tracking]] |
| 14 | [[14 - Migrations]] |

## 🟥 ۶. Querying · `15 – 16`

| # | یادداشت |
| :-: | ---- |
| 15 | [[15 - Querying and Loading]] |
| 16 | [[16 - IQueryable vs IEnumerable]] |

## ⬛ ۷. ضمیمه

| # | یادداشت |
| :-: | ---- |
| 17 | [[17 - Interview Questions]] |
| — | [[Style Snippet]] *(CSS اختیاری این پوشه)* |
| — | [[Entity Framework]] *(مطالب منبع اصلی)* |

---

> [!tip] شیوه‌ی خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#ef/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] استایل‌دهی
> برای snippet اختیاری CSS به [[Style Snippet]] نگاه کنید — به‌همراه فایل آمادهٔ `_css/entity-framework-notes.css` — که palette رنگی EF، headingهای کارت‌مانند و palette آرام‌تری برای code به این پوشه اضافه می‌کند.

> [!note] سیاست ترجمه
> فایل اصلی ترکیبی از انگلیسی و فارسی است. در این یادداشت‌ها هر جمله‌ی فارسی **به انگلیسی بازنویسی** شده — هیچ چیز حذف نشد، فقط ترجمه شد.
>
> نسخه‌ی `-fa` هر یادداشت، ترجمه‌ی فارسی همان مطالب است: **اصطلاحات تخصصی حوزه‌ی کامپیوتر به انگلیسی نگه داشته شده‌اند** و متن به‌صورت راست‌به‌چپ (`dir: rtl`) ارائه می‌شود.

> [!info] پیش‌نیاز
> EF Core روی همان primitiveهای ADO.NET که آن‌ها را abstract می‌کند سوار است — connection، command، data reader — و روی همان مدل ذخیره‌سازی SQL Server که این‌جا توصیف شده. یادداشت‌های همراه در **[[00 - Index|Ado.net]]** هستند، به‌ویژه *[[04 - Mapping a Class to a Table]]* و *[[05 - SQL Server and CSharp Data Types]]*.

#ef/index
