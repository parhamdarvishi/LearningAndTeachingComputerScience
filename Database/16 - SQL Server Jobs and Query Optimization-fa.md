---
title: SQL Server Jobها و بهینه‌سازی Query
lang: fa
dir: rtl
chapter: 16
section: مبانی SQL Server
tags:
  - database
  - sql-server
  - agent-jobs
  - performance
created: 2026-11-14
---

> [!abstract] فصل ۱۶ — SQL Server jobها و بهینه‌سازی query
> خودکارسازی کارهای تکرارشونده با **SQL Server Agent**، و چهار اهرم مشخص برای سریع‌تر کردن queryها.

# ۱۶ — SQL Server Jobها و بهینه‌سازی Query

## SQL Server jobها — کاربردها

> [!quote] تعریف
> **SQL Server Jobs** **کارهای خودکار** هستند که از طریق **SQL Server Agent** مدیریت می‌شوند و می‌توانند **در زمان‌ها یا بازه‌های مشخص اجرا شوند**. می‌توانند کارهایی مثل **backup**، **import/export داده**، یا **تولید گزارش** را شامل شوند.

| کاربرد | مثال |
| -------- | ------- |
| **Backupها** | full backup شبانه، log backup ساعتی |
| **Import / export داده** | کشیدن یک feed شبانه به یک staging table |
| **تولید گزارش** | مادّه‌ای‌کردن (materialise) یک جدول خلاصهٔ روزانه |
| **نگهداری** | rebuild index، به‌روزرسانی آماره‌ها، پاک‌کردن سطرهای قدیمی |

> [!tip] jobها کجا زندگی می‌کنند
> تعریف و زمان‌بندی jobها در system database به نام **`msdb`** ذخیره می‌شود — ببینید [[12 - System Databases in SQL Server]].

## بهینه‌سازی یک جدول برای query سریع‌تر

> [!quote] چهار اهرم
> می‌توانید یک جدول را بهینه کنید با:
> - **افزودن indexهای مناسب**،
> - **پارتیشن‌بندی جدول‌های بزرگ**،
> - **denormalize کردن داده در صورت لزوم**،
> - **اطمینان از اینکه queryها برای پرهیز از table scan بهینه شده‌اند**.

| اهرم | چه چیزی را حل می‌کند |
| ----- | ------------- |
| **Indexها** | یک scan را به یک **seek** تبدیل می‌کند (مدل هزینه در [[11 - Indexing]]) |
| **Partitioning** | جدول‌های بسیار بزرگ را قابل‌مدیریت نگه می‌دارد؛ به engine اجازه می‌دهد کل partitionها را skip کند |
| **Denormalisation** | به قیمت افزونگی، joinهای گران را حذف می‌کند |
| **queryهای بدون scan** | predicateهای `SARGable` — از قرار دادن ستون‌های indexشده درون تابع پرهیز کنید |

---

**قبلی:** [[15 - Tables, Views and Stored Procedures]] · **فهرست:** [[00 - Index]] · **بعدی:** [[17 - Stored Procedures vs Functions and Paging]]

#database/sql-server
