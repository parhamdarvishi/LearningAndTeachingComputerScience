---
title: GraphQL — فهرست
lang: fa
dir: rtl
tags:
  - graphql
  - api-design
  - index
created: 2026-11-15
---

> [!abstract] GraphQL — یک Query Language برای API شما
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **GraphQL**: از **اینکه GraphQL چیست**، از راه **REST در برابر GraphQL**، **نسخه‌ها و SDL**، **operationها** (`query`، `mutation`)، **typeها و nullability**، تا **Hot Chocolate روی .NET**، **filter / sort / group**، **Voyager** و **امنیت در سطح field**.
>
> **۲۴ یادداشت** · دقیقاً به ترتیب مطالب اصلی · همه‌ی متن‌های فارسی به انگلیسی بازنویسی شده‌اند.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 ۱. مبانی · `01 – 03`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - What is GraphQL]] |
| 02 | [[02 - REST vs GraphQL]] |
| 03 | [[03 - GraphQL Versions]] |

## 🟦 ۲. Schema و Data Typeها · `04 – 07`

| # | یادداشت |
| :-: | ---- |
| 04 | [[04 - Anatomy of a GraphQL Server]] |
| 05 | [[05 - Schema Definition Language]] |
| 06 | [[06 - Data Types]] |
| 07 | [[07 - Lists and Non-Null Types]] |

## 🟩 ۳. Operationها · `08`

| # | یادداشت |
| :-: | ---- |
| 08 | [[08 - Anatomy of a GraphQL Operation]] |

## 🟨 ۴. .NET و Hot Chocolate · `09 – 11`

| # | یادداشت |
| :-: | ---- |
| 09 | [[09 - Dotnet GraphQL Frameworks]] |
| 10 | [[10 - Packages and Project Setup]] |
| 11 | [[11 - Build a GraphQL Server Type]] |

## 🟧 ۵. Operationها در عمل · `12 – 16`

| # | یادداشت |
| :-: | ---- |
| 12 | [[12 - Sample Get Data]] |
| 13 | [[13 - Aliases]] |
| 14 | [[14 - Fragmentation]] |
| 15 | [[15 - Variables]] |
| 16 | [[16 - Mutation]] |

## 🟥 ۶. قابلیت‌های Query · `17 – 19`

| # | یادداشت |
| :-: | ---- |
| 17 | [[17 - Filter and Sort]] |
| 18 | [[18 - Query in GraphQL]] |
| 19 | [[19 - Concatenate and Group By]] |

## 🟪 ۷. Typeها و Query Type · `20`

| # | یادداشت |
| :-: | ---- |
| 20 | [[20 - Types in GraphQL]] |

## 🟦 ۸. Documentation و Tooling · `21 – 22`

| # | یادداشت |
| :-: | ---- |
| 21 | [[21 - Voyager]] |
| 22 | [[22 - Better Documentation]] |

## 🟩 ۹. امنیت · `23`

| # | یادداشت |
| :-: | ---- |
| 23 | [[23 - Accessing a Specific Field]] |

## ⬛ ۱۰. Recap

| # | یادداشت |
| :-: | ---- |
| 24 | [[24 - Checklist and Recap]] |

## ⬛ پیوست

| # | یادداشت |
| :-: | ---- |
| — | [[25 - Style Snippet]] *(CSS اختیاری این پوشه)* |
| — | [[GraphQl]] *(مطالب منبع اصلی)* |

---

> [!tip] شیوه‌ی خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#graphql/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] استایل‌دهی
> برای snippet اختیاری `graphql-notes.css` به [[25 - Style Snippet]] نگاه کنید — این snippet طرح رنگی magenta/indigo، calloutهای رنگی، جدول‌های زبرا و palette آرام‌تری برای code اضافه می‌کند. یادداشت‌ها **بدون** آن هم کاملاً خوب رندر می‌شوند.

> [!note] سیاست ترجمه
> فایل اصلی ترکیبی از انگلیسی و فارسی است (دو متن فارسی راست‌به‌چپ و به‌شدت به‌هم‌ریخته رسیده بودند). در این یادداشت‌ها **هر جمله‌ی فارسی به انگلیسی بازنویسی شده است**؛ معنای اصلی حفظ و جایی که منبع یک فصل است نقل شده. هیچ متن فارسی‌ای در هیچ جای پوشه باقی نمانده.
>
> نسخه‌ی `-fa` هر یادداشت، ترجمه‌ی فارسی همان مطالب است: **اصطلاحات تخصصی حوزه‌ی کامپیوتر به انگلیسی نگه داشته شده‌اند** و متن به‌صورت راست‌به‌چپ (`dir: rtl`) ارائه می‌شود.

> [!warning] نکتهٔ tooling
> نمونه‌ها از **Hot Chocolate** و attributeهای `[UseProjection]` / `[UseFiltering]` / `[UseSorting]` / `[UsePaging]` از `HotChocolate.Data.EntityFramework` استفاده می‌کنند. authorization در سطح field از `[Authorize]` و **field middleware** در Hot Chocolate استفاده می‌کند؛ Voyager توسط `GraphQL.Server.Ui.Voyager` ارائه می‌شود. نسخهٔ دقیق بسته را پیش از کپی کردن با نسخهٔ .NET هدف خود بسنجید.

#graphql/index
