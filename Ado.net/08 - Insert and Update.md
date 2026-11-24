---
title: Insert and Update
chapter: 8
section: SQL Statements
tags:
  - ado-net
  - sql
  - sql-statements
  - dml
  - insert
  - update
created: 2026-11-14
---

> [!abstract] Chapter 08 — SQL Statements
> The two **DML** statements that write data: `INSERT INTO` adds rows, `UPDATE` changes existing ones. Both run through `SqlCommand.ExecuteNonQuery()`.

# 08 — Insert and Update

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

> [!warning] Name the columns
> `INSERT INTO t VALUES (…)` breaks the moment a column is added or reordered. Always list the target columns.

> [!tip] Reading the generated key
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
> `OUTPUT INSERTED.Id` is the in-transaction alternative to `SCOPE_IDENTITY()` and works inside a single statement. **Never** use `@@IDENTITY` — it can return the key from a *trigger* on another table.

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

> [!danger] No `WHERE` means **every row**
> ```sql
> UPDATE Products SET Price = 0;   -- 💥 all products are now free
> ```
> Write the `WHERE` clause **first**, then the `SET` clause, and check the affected-row count before committing:
> ```csharp
> int affected = await command.ExecuteNonQueryAsync();
> if (affected > 1) throw new InvalidOperationException($"Expected 1 row, updated {affected}.");
> ```

## Insert and update in ADO.NET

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

## `INSERT` vs `UPDATE` at a glance

| | `INSERT INTO` | `UPDATE` |
| --- | ------------ | -------- |
| **Effect** | adds **new** rows | changes **existing** rows |
| **`WHERE`** | not applicable | **required** in practice |
| **Returns** | affected row count (`-1` with `OUTPUT` + `ExecuteScalar`) | affected row count |
| **Constraint hit** | `PRIMARY KEY` / `UNIQUE` duplicate → error | type / `CHECK` / `FK` violation → error |
| **Identity column** | **must be omitted** | cannot be updated |

> [!tip] Parameterise, always
> Every value above travels as a `@parameter`, never as string concatenation — that is the one defence against [[11 - SQL Injection]].

Next, removing rows: [[09 - Delete]].

---

**Prev:** [[07 - Create Table]] · **Next:** [[09 - Delete]]

#ado-net/sql-statements/dml
