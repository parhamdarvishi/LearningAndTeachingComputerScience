---
title: حذف
lang: fa
dir: rtl
chapter: 9
section: دستورات SQL
tags:
  - ado-net
  - sql
  - sql-statements
  - dml
  - delete
created: 2026-11-14
---

> [!abstract] فصل ۰۹ — دستورات SQL
> `DELETE FROM` **سطرها** را حذف می‌کند (نه جدول‌ها). مثل `UPDATE`، فقط به‌اندازهٔ `WHERE` خود امن است.

# ۰۹ — حذف

## Syntax

```sql
DELETE FROM table_name
WHERE condition;
```

> [!quote] از منبع
> حذف → `DELETE FROM table_name WHERE condition;`

## مثال‌ها

```sql
-- one row, by its primary key
DELETE FROM Products WHERE Id = 1;

-- a set of rows
DELETE FROM Products WHERE Stock = 0;

-- every row (structure and constraints are kept)
DELETE FROM Products;
```

## `DELETE` در برابر `TRUNCATE` و `DROP`

| دستور | چه چیزی حذف می‌شود | `WHERE` | بازنشانی Identity | Rollback | سرعت |
| --------- | --------------- | :-----: | :------------: | :------: | ----- |
| **`DELETE FROM`** | سطرهای انتخابی، سطر به سطر در log | ✅ بله | ❌ خیر (identity ادامه می‌یابد) | ✅ بله | کندتر |
| **`TRUNCATE TABLE`** | **همهٔ** سطرها، pageها آزاد می‌شوند | ❌ خیر | ✅ بله (بازگشت به seed) | ✅ بله (DDL) | بسیار سریع |
| **`DROP TABLE`** | **کل جدول** — schema، داده، indexها | ❌ خیر | — | ✅ بله | سریع‌ترین |

```sql
TRUNCATE TABLE Products;   -- empty + reset IDENTITY
DROP    TABLE Products;    -- table no longer exists
```

> [!danger] اشتباه `WHERE`، یک بار دیگر
> ```sql
> DELETE FROM Products;      -- 💥 every row
> ```
> یک سطر حذف‌شده از جدول رفته اما **تا زمانی که transaction commit نشده باشد قابل بازیابی است**:
> ```sql
> BEGIN TRANSACTION;
> DELETE FROM Products WHERE Id = 42;
> SELECT * FROM Products;           -- verify before committing
> ROLLBACK TRANSACTION;             -- undo, or COMMIT
> ```

> [!warning] foreign keyها حذف را مسدود می‌کنند
> حذف سطری که جدولی دیگر به آن ارجاع می‌دهد خطای *"The DELETE statement conflicted with the REFERENCE constraint"* را می‌دهد. در زمان طراحی آگاهانه انتخاب کنید — `ON DELETE CASCADE`، `ON DELETE NO ACTION`، یا soft delete در سطح application (`IsDeleted = 1`) که audit trail را نگه می‌دارد.

> [!tip] حذف امن در ADO.NET
> ```csharp
> const string sql = "DELETE FROM Products WHERE Id = @Id";
>
> using var command = new SqlCommand(sql, connection);
> command.Parameters.Add("@Id", SqlDbType.Int).Value = id;
>
> int affected = await command.ExecuteNonQueryAsync();
> if (affected == 0) throw new KeyNotFoundException($"Product {id} was not found.");
> ```
> بررسی **تعداد سطر تحت‌تأثیر** یک no-op خطاموش را به یک خطای صریح تبدیل می‌کند.

بعد، اینکه پایگاه داده واقعاً چطور یک query را *ارزیابی* می‌کند: [[10 - SQL Query Execution Order]].

---

**قبلی:** [[08 - Insert and Update]] · **بعدی:** [[10 - SQL Query Execution Order]]

#ado-net/sql-statements/dml
