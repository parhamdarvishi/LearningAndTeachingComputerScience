---
title: Stored Procedure در برابر Function و Paging
lang: fa
dir: rtl
chapter: 17
section: مبانی SQL Server
tags:
  - database
  - t-sql
  - stored-procedures
  - paging
created: 2026-11-14
---

> [!abstract] فصل ۱۷ — Stored procedure در برابر function، و paging
> چرا یک **stored procedure** می‌تواند داده را تغییر دهد اما یک **function** نمی‌تواند، و چطور **`OFFSET` / `FETCH`** یک صفحهٔ نتیجه در هر بار برمی‌گردانند.

# ۱۷ — Stored Procedure در برابر Function و Paging

## Stored procedure در برابر function در T-SQL

> [!quote] تفاوت
> **Stored procedureها (SProcها)** می‌توانند **کارهایی مثل درج، به‌روزرسانی یا حذف داده** انجام دهند و می‌توانند **چندین مجموعه‌نتیجه برگردانند**. **Functionها** اما برای **محاسبات** استفاده می‌شوند و **باید یک مقدار یا یک جدول برگردانند**. Functionها **نمی‌توانند داده را تغییر دهند** (`INSERT`، `UPDATE`، `DELETE`)، مگر برخی **table-valued functionها**.

| | **Stored procedure** | **Function** |
| - | -------------------- | ------------ |
| بازگشت | صفر یا چند مجموعه‌نتیجه، به‌علاوهٔ کد `RETURN` | **باید** یک مقدار یا یک جدول برگرداند |
| تغییر داده | **بله** | **خیر** (با استثناهای محدود) |
| از کجا صدا زده می‌شود | `EXEC proc_name …` | درون `SELECT` / `WHERE` — مثل یک جدول یا یک عبارت |
| پارامترها | ورودی **و** خروجی | فقط ورودی |
| در `JOIN` استفاده می‌شود | خیر | **بله** (table-valued) |

## Paging با `OFFSET` و `FETCH`

> [!quote] تعریف
> Paging به شما اجازه می‌دهد یک **زیرمجموعه از نتایج** را با مشخص کردن **تعداد سطرهای skip شده** (`OFFSET`) و **تعداد سطرهای برگشتی** (`FETCH`) برگردانید. معمولاً در applicationها برای نمایش داده **در تکه‌ها** استفاده می‌شود.

```sql
SELECT Id, Name, CreatedAt
FROM dbo.Customers
ORDER BY Id
OFFSET 40 ROWS          -- skip the first 40  (page size 20 → page 3)
FETCH NEXT 20 ROWS ONLY; -- return this page
```

> [!warning] `OFFSET` به `ORDER BY` نیاز دارد
> بدون یک `ORDER BY` قطعی، *«صفحهٔ ۳»* یک درخواست لازم نیست با تصور SQL Server از صفحهٔ ۳ در درخواست بعدی جور باشد — سطرها می‌توانند تکرار شوند یا ناپدید شوند. بر اساس یک key **یکتا** (یا ترکیب یکتا) مرتب کنید.

> [!tip] `ROW_NUMBER()` به‌عنوان جایگزین
> پیش از `OFFSET`/`FETCH`، paging با `ROW_NUMBER()` در یک subquery نوشته می‌شد — ببینید [[14 - Table-Valued Functions, CTE and ROW_NUMBER]].

---

**قبلی:** [[16 - SQL Server Jobs and Query Optimization]] · **فهرست:** [[00 - Index]] · **بعدی:** [[18 - TRUNCATE vs DELETE]]

#database/t-sql
