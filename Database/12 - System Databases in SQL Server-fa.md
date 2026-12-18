---
title: System Databaseها در SQL Server
lang: fa
dir: rtl
chapter: 12
section: مبانی SQL Server
tags:
  - database
  - sql-server
  - system-databases
  - tempdb
created: 2026-11-14
---

> [!abstract] فصل ۱۲ — System databaseها در SQL Server
> هر instance از SQL Server با چهار system database می‌آید — **`master`**، **`msdb`**، **`model`** و **`tempdb`** — و هر کدام بخش متفاوتی از «حافظهٔ» پلتفرم را حمل می‌کند.

# ۱۲ — System Databaseها در SQL Server

> [!quote] چهار پایگاه داده، چهار کار
> SQL Server چهار system database اصلی دارد: **`master`**، **`msdb`**، **`model`** و **`tempdb`**.

| پایگاه داده | چه چیزی نگه می‌دارد |
| -------- | ------------- |
| **`master`** | **پیکربندی سراسری سرور** — اطلاعات login و metadata سطح سیستم. |
| **`msdb`** | اطلاعاتی برای **زمان‌بندی jobها** و **backupها**. |
| **`model`** | **قالبی** که هنگام ساختن پایگاه داده‌های جدید استفاده می‌شود. |
| **`tempdb`** | **ذخیره‌سازی موقت** objectها، جدول‌های موقت و دادهٔ **مربوط به session**. |

> [!warning] performance در `tempdb`
> ملاحظات performance شامل استفاده از **ذخیره‌سازی سریع (SSD)** و اطمینان از **فضای کافی** است — استفادهٔ سنگین از `tempdb` می‌تواند **گلوگاه** ایجاد کند. هر session آن را به اشتراک می‌گذارد، پس رقابت در آن کل instance را کند می‌کند.

> [!info] `model` یک تنظیم واقعی است
> چون `model` در هر `CREATE DATABASE` کپی می‌شود، هر چیزی که در `model` بگذارید (recovery model، تنظیمات رشد فایل، حتی objectها) **پیش‌فرض هر پایگاه دادهٔ جدید** می‌شود.

> [!tip] `msdb` حافظهٔ agent است
> زمان‌بندی jobها، تاریخچهٔ backup و تعریف operatorها در `msdb` زندگی می‌کنند — به همین دلیل باید بخشی از استراتژی backup شما باشد، حتی اگر یک پایگاه دادهٔ *system* است. ببینید [[16 - SQL Server Jobs and Query Optimization]].

---

**قبلی:** [[11 - Indexing]] · **فهرست:** [[00 - Index]] · **بعدی:** [[13 - SQL Constraints]]

#database/sql-server
