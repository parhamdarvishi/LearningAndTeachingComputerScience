---
title: Database — فهرست
lang: fa
dir: rtl
tags:
  - database
  - sql-server
  - index
created: 2026-11-14
---

> [!abstract] Database — internals، storage engineها و SQL Server
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **Database**: از **معماری یک DBMS** و **storage engine** آن، از راه **memory-based در برابر disk-based** و چیدمان **column-oriented در برابر row-oriented**، **فایل‌ها، pageها و tombstoneها** روی دیسک، **خانواده‌های مدل‌های پایگاه داده** و **scaling**، تا **طراحی schema**، **indexing**، **system databaseها**، **constraintها**، اجزای **T-SQL** و سؤال‌های روزمرهٔ **SQL Server**.
>
> **۱۹ یادداشت** · دقیقاً به ترتیب مطالب اصلی · همهٔ متن‌های فارسی به انگلیسی بازنویسی شده‌اند.

---

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 ۱. معماری یک DBMS · `01 – 02`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - Architecture of DBMS]] |
| 02 | [[02 - Storage Engine]] |

## 🟦 ۲. حافظه، دیسک و پایداری · `03 – 04`

| # | یادداشت |
| :-: | ---- |
| 03 | [[03 - Memory vs Disk-Based DBMS]] |
| 04 | [[04 - Durability]] |

## 🟩 ۳. چیدمان داده و فایل‌ها · `05 – 07`

| # | یادداشت |
| :-: | ---- |
| 05 | [[05 - Column vs Row-Oriented DBMS]] |
| 06 | [[06 - Storing Data in Files]] |
| 07 | [[07 - Storage Engine Building Blocks]] |

## 🟧 ۴. مدل‌های پایگاه داده و Scaling · `08 – 09`

| # | یادداشت |
| :-: | ---- |
| 08 | [[08 - Database Types]] |
| 09 | [[09 - Scaling Up and Out]] |

## 🟨 ۵. Schema و Indexing · `10 – 11`

| # | یادداشت |
| :-: | ---- |
| 10 | [[10 - Schema and Schemaless]] |
| 11 | [[11 - Indexing]] |

## 🟥 ۶. مبانی SQL Server · `12 – 18`

| # | یادداشت |
| :-: | ---- |
| 12 | [[12 - System Databases in SQL Server]] |
| 13 | [[13 - SQL Constraints]] |
| 14 | [[14 - Table-Valued Functions, CTE and ROW_NUMBER]] |
| 15 | [[15 - Tables, Views and Stored Procedures]] |
| 16 | [[16 - SQL Server Jobs and Query Optimization]] |
| 17 | [[17 - Stored Procedures vs Functions and Paging]] |
| 18 | [[18 - TRUNCATE vs DELETE]] |

## ⬛ ۷. Appendix

| # | یادداشت |
| :-: | ---- |
| 19 | [[19 - Style Snippet]] |
| — | [[Database]] *(مطالب منبع اصلی)* |

---

> [!tip] شیوهٔ خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#database/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] استایل‌دهی
> برای دیدن snippet اختیاری CSS (`database-notes.css`) که یک palette رنگی، calloutهای رنگی و یک palette آرام‌تر برای SQL اضافه می‌کند به [[19 - Style Snippet]] نگاه کنید.

> [!note] سیاست ترجمه
> فایل اصلی انگلیسی و فارسی را با هم ترکیب کرده است. در این یادداشت‌ها هر جملهٔ فارسی **به انگلیسی بازنویسی** شده است؛ اصطلاح فارسی فقط جایی داخل پرانتز نگه داشته می‌شود که کلیدواژه‌ای باشد که خواننده در جای دیگری به آن برمی‌خورد.
>
> نسخهٔ `-fa` هر یادداشت، ترجمهٔ فارسی همان مطالب است: **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند** و متن به‌صورت راست‌به‌چپ (`dir: rtl`) ارائه می‌شود.

#database/index
