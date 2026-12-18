---
title: TRUNCATE در برابر DELETE
lang: fa
dir: rtl
chapter: 18
section: مبانی SQL Server
tags:
  - database
  - t-sql
  - ddl
  - dml
created: 2026-11-14
---

> [!abstract] فصل ۱۸ — `TRUNCATE` در برابر `DELETE`
> هر دو یک جدول را خالی می‌کنند، اما یکی **DDL** است و دیگری **DML** — و همین یک تفاوت، performance، triggerها، rollback و محدودیت‌ها را توضیح می‌دهد.

# ۱۸ — TRUNCATE و DELETE

> [!quote] شش تفاوت
> `TRUNCATE` **همهٔ سطرها** را بدون ثبت حذف‌های فردی حذف می‌کند؛ `DELETE` سطرها را **بر اساس شرط** حذف می‌کند. هر چه پایین‌تر است از همین نتیجه می‌شود.

| جنبه | **`TRUNCATE`** | **`DELETE`** |
| ------ | -------------- | ------------ |
| **نوع عملیات** | **DDL** (Data Definition Language) — همهٔ سطرها را بدون ثبت حذف فردی هر سطر حذف می‌کند | **DML** (Data Manipulation Language) — سطرها را بر اساس شرط حذف می‌کند، یا اگر شرطی داده نشود همهٔ سطرها را |
| **Performance** | **سریع‌تر** — بدون log حذف per-row، و **identity seed را بازنشانی می‌کند** | **کندتر** — هر سطر حذف‌شده را log می‌کند و transaction log برای rollback نگه می‌دارد |
| **شرط‌ها** | **بدون فیلتر** — همیشه **همهٔ** سطرها را حذف می‌کند | اجازهٔ فیلتر با یک clause `WHERE` |
| **Triggerها** | triggerهای `AFTER DELETE` را **فعال نمی‌کند** | در صورت تعریف، triggerهای `AFTER DELETE` را **فعال می‌کند** |
| **Rollback** | **اگر درون یک تراکنش استفاده شود** می‌تواند rollback شود | **همیشه** از rollback پشتیبانی می‌کند — به‌طور کامل log می‌شود |
| **محدودیت استفاده** | **نمی‌تواند** روی جدول‌هایی که یک **constraint از نوع foreign key** به آن‌ها ارجاع می‌دهد استفاده شود | **می‌تواند** روی جدول‌های دارای foreign key استفاده شود، اما به **cascading** یا مدیریت constraint مناسب نیاز دارد |

```sql
-- DELETE: logged, filtered, fires triggers, always rollback-able
DELETE FROM dbo.OrderLines WHERE OrderId = 1001;

-- TRUNCATE: DDL, all rows, no AFTER DELETE trigger, resets IDENTITY
TRUNCATE TABLE dbo.LogEntries;
```

> [!warning] تله‌ای که مردم در آن می‌افتند
> چون `TRUNCATE` *«per-row log ندارد»*، آسان است تصور کنیم **بازیابی‌پذیر نیست**. درون یک تراکنش **می‌تواند** rollback شود — پس یک `TRUNCATE` سرگردان درون یک تراکنش بازیابی‌پذیر است، در حالی که همان دستور بیرون از تراکنش نیست. همچنین توجه کن که `TRUNCATE` روی جدولی که foreign key به آن ارجاع می‌دهد **شکست می‌خورد** (ببینید [[13 - SQL Constraints]]).

> [!tip] انتخاب بین این دو
> - پاک‌کردن **همه‌چیز** در یک جدول بزرگ staging → `TRUNCATE` (سریع، identity را بازنشانی می‌کند).
> - حذف **برخی** سطرها، یا نیاز به trigger/audit → `DELETE`.

---

**قبلی:** [[17 - Stored Procedures vs Functions and Paging]] · **فهرست:** [[00 - Index]] · **بعدی:** [[19 - Style Snippet]]

#database/t-sql
