---
title: Delete
chapter: 9
section: SQL Statements
tags:
  - ado-net
  - sql
  - sql-statements
  - dml
  - delete
created: 2026-11-14
---

> [!abstract] Chapter 09 — SQL Statements
> `DELETE FROM` removes **rows** (not tables). Like `UPDATE`, it is only as safe as its `WHERE` clause.

# 09 — Delete

## Syntax

```sql
DELETE FROM table_name
WHERE condition;
```

> [!quote] From the source
> Delete → `DELETE FROM table_name WHERE condition;`

## Examples

```sql
-- one row, by its primary key
DELETE FROM Products WHERE Id = 1;

-- a set of rows
DELETE FROM Products WHERE Stock = 0;

-- every row (structure and constraints are kept)
DELETE FROM Products;
```

## `DELETE` vs `TRUNCATE` vs `DROP`

| Statement | What is removed | `WHERE` | Identity reset | Rollback | Speed |
| --------- | --------------- | :-----: | :------------: | :------: | ----- |
| **`DELETE FROM`** | selected rows, logged row by row | ✅ yes | ❌ no (identity continues) | ✅ yes | slower |
| **`TRUNCATE TABLE`** | **all** rows, pages deallocated | ❌ no | ✅ yes (back to seed) | ✅ yes (DDL) | very fast |
| **`DROP TABLE`** | the **whole table** — schema, data, indexes | ❌ no | — | ✅ yes | fastest |

```sql
TRUNCATE TABLE Products;   -- empty + reset IDENTITY
DROP    TABLE Products;    -- table no longer exists
```

> [!danger] The `WHERE` mistake, one more time
> ```sql
> DELETE FROM Products;      -- 💥 every row
> ```
> A deleted row is gone from the table but **still recoverable** until the transaction commits:
> ```sql
> BEGIN TRANSACTION;
> DELETE FROM Products WHERE Id = 42;
> SELECT * FROM Products;           -- verify before committing
> ROLLBACK TRANSACTION;             -- undo, or COMMIT
> ```

> [!warning] Foreign keys block the delete
> Deleting a row that another table references throws *"The DELETE statement conflicted with the REFERENCE constraint"*. Choose deliberately at design time — `ON DELETE CASCADE`, `ON DELETE NO ACTION`, or application-level soft delete (`IsDeleted = 1`) which keeps the audit trail.

> [!tip] Delete safely in ADO.NET
> ```csharp
> const string sql = "DELETE FROM Products WHERE Id = @Id";
>
> using var command = new SqlCommand(sql, connection);
> command.Parameters.Add("@Id", SqlDbType.Int).Value = id;
>
> int affected = await command.ExecuteNonQueryAsync();
> if (affected == 0) throw new KeyNotFoundException($"Product {id} was not found.");
> ```
> Checking the **affected row count** turns a silent no-op into an explicit error.

Next, how the database actually *evaluates* a query: [[10 - SQL Query Execution Order]].

---

**Prev:** [[08 - Insert and Update]] · **Next:** [[10 - SQL Query Execution Order]]

#ado-net/sql-statements/dml
