---
title: درج و به‌روزرسانی
lang: fa
dir: rtl
chapter: 8
section: دستورات SQL
tags:
  - ado-net
  - sql
  - sql-statements
  - dml
  - insert
  - update
created: 2026-11-14
---

> [!abstract] فصل ۰۸ — دستورات SQL
> دو دستور **DML** که داده را می‌نویسند: `INSERT INTO` سطر اضافه می‌کند، `UPDATE` سطرهای موجود را تغییر می‌دهد. هر دو از طریق `SqlCommand.ExecuteNonQuery()` اجرا می‌شوند.

# ۰۸ — درج و به‌روزرسانی

## `INSERT INTO` — syntax

```sql
INSERT INTO table_name (column1, column2, column3, ...)
VALUES (value1, value2, value3, ...);
```

```sql
-- one row, explicit columns (recommended: survives a column being added later)
INSERT INTO Products (Name, Price, Stock)
VALUES (N'Pen', 1.20, 100);

-- several rows in one round-trip
INSERT INTO Products (Name, Price, Stock)
VALUES (N'Paper', 3.50, 50),
       (N'Ink',   7.00, 20);

-- no column list → every column, in table order; Id must be omitted for IDENTITY
-- INSERT INTO Products VALUES (N'Eraser', 0.80, 10);   -- order-dependent, avoid
```

```sql
-- copy rows from a query
INSERT INTO Products_Archive (Name, Price)
SELECT Name, Price FROM Products WHERE Stock = 0;
```

> [!warning] ستون‌ها را نام ببرید
> `INSERT INTO t VALUES (…)` همان لحظه‌ای می‌شکند که ستونی اضافه یا بازچینش شود. همیشه ستون‌های هدف را فهرست کنید.

> [!tip] خواندن کلید تولیدشده
> ```csharp
> const string sql = @"
>     INSERT INTO Products (Name, Price, Stock)
>     OUTPUT INSERTED.Id
>     VALUES (@Name, @Price, @Stock);";
>
> using var command = new SqlCommand(sql, connection);
> command.Parameters.AddWithValue("@Name",  "Pen");
> command.Parameters.AddWithValue("@Price", 1.20m);
> command.Parameters.AddWithValue("@Stock", 100);
>
> int newId = (int)await command.ExecuteScalarAsync();
> ```
> `OUTPUT INSERTED.Id` جایگزین درون‌تراکنشی `SCOPE_IDENTITY()` است و در یک دستور واحد کار می‌کند. **هرگز** از `@@IDENTITY` استفاده نکنید — ممکن است کلید را از یک *trigger* روی جدول دیگر برگرداند.

## `UPDATE` — syntax

```sql
UPDATE table_name
SET column1 = value1, column2 = value2, ...
WHERE condition;
```

```sql
-- fixed values
UPDATE Products
SET Price = 1.50,
    Stock = Stock + 10
WHERE Id = 1;

-- computed from other tables (SQL Server syntax)
UPDATE p
SET    p.Price = p.Price * 1.10
FROM   Products AS p
JOIN   Categories AS c ON c.Id = p.CategoryId
WHERE  c.Name = N'Stationery';
```

> [!danger] بدون `WHERE` یعنی **همهٔ سطرها**
> ```sql
> UPDATE Products SET Price = 0;   -- 💥 all products are now free
> ```
> اول `WHERE` را بنویسید، بعد `SET` را، و پیش از commit تعداد سطرهای تحت‌تأثیر را بررسی کنید:
> ```csharp
> int affected = await command.ExecuteNonQueryAsync();
> if (affected > 1) throw new InvalidOperationException($"Expected 1 row, updated {affected}.");
> ```

## درج و به‌روزرسانی در ADO.NET

```csharp
const string upsert = @"
    IF EXISTS (SELECT 1 FROM Products WHERE Name = @Name)
        UPDATE Products SET Price = @Price, Stock = @Stock WHERE Name = @Name;
    ELSE
        INSERT INTO Products (Name, Price, Stock) VALUES (@Name, @Price, @Stock);";

using var command = new SqlCommand(upsert, connection);
command.Parameters.Add("@Name",  SqlDbType.NVarChar, 100).Value = "Pen";
command.Parameters.Add("@Price", SqlDbType.Decimal).Value       = 1.20m;
command.Parameters.Add("@Stock", SqlDbType.Int).Value           = 100;

await command.ExecuteNonQueryAsync();
```

## `INSERT` در برابر `UPDATE` در یک نگاه

| | `INSERT INTO` | `UPDATE` |
| --- | ------------ | -------- |
| **اثر** | سطرهای **جدید** اضافه می‌کند | سطرهای **موجود** را تغییر می‌دهد |
| **`WHERE`** | کاربرد ندارد | در عمل **الزامی** است |
| **بازگشتی** | تعداد سطر تحت‌تأثیر (`-1` با `OUTPUT` + `ExecuteScalar`) | تعداد سطر تحت‌تأثیر |
| **برخورد با constraint** | تکراری `PRIMARY KEY` / `UNIQUE` → خطا | نقض type / `CHECK` / `FK` → خطا |
| **ستون identity** | **باید حذف شود** | قابل به‌روزرسانی نیست |

> [!tip] همیشه parameterize کنید
> هر مقدار بالا به‌صورت یک `@parameter` سفر می‌کند، هرگز به‌شکل الحاق رشته — این تنها دفاع در برابر [[11 - SQL Injection]] است.

بعد، حذف سطرها: [[09 - Delete]].

---

**قبلی:** [[07 - Create Table]] · **بعدی:** [[09 - Delete]]

#ado-net/sql-statements/dml
