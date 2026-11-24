---
title: Stored Procedures vs Functions and Paging
chapter: 17
section: SQL Server Essentials
tags:
  - database
  - t-sql
  - stored-procedures
  - paging
created: 2026-11-14
---

> [!abstract] Chapter 17 — Stored procedures vs functions, and paging
> Why a **stored procedure** can change data but a **function** cannot, and how **`OFFSET` / `FETCH`** return one page of results at a time.

# 17 — Stored Procedures vs Functions and Paging

## Stored procedure vs. function in T-SQL

> [!quote] The difference
> **Stored procedures (SProcs)** can perform **actions such as inserting, updating or deleting data** and can **return multiple result sets**. **Functions**, however, are used for **computations** and **must return a value or a table**. Functions **cannot modify data** (`INSERT`, `UPDATE`, `DELETE`), except for certain **table-valued functions**.

| | **Stored procedure** | **Function** |
| - | -------------------- | ------------ |
| Return | Zero or more result sets, plus `RETURN` code | **Must** return a value or a table |
| Modify data | **Yes** | **No** (with narrow exceptions) |
| Called from | `EXEC proc_name …` | Inside `SELECT` / `WHERE` — like a table or expression |
| Parameters | Input **and** output | Input only |
| Can be used in a `JOIN` | No | **Yes** (table-valued) |

## Paging with `OFFSET` and `FETCH`

> [!quote] Definition
> Paging allows you to return a **subset of results** by specifying the **number of rows to skip** (`OFFSET`) and the **number of rows to return** (`FETCH`). It is commonly used in applications to display data **in chunks**.

```sql
SELECT Id, Name, CreatedAt
FROM dbo.Customers
ORDER BY Id
OFFSET 40 ROWS          -- skip the first 40  (page size 20 → page 3)
FETCH NEXT 20 ROWS ONLY; -- return this page
```

> [!warning] `OFFSET` needs `ORDER BY`
> Without a deterministic `ORDER BY` the *"page 3"* of one request need not match the SQL Server's idea of page 3 on the next request — rows can repeat or vanish. Order by a **unique** key (or a unique combination).

> [!tip] `ROW_NUMBER()` as the alternative
> Before `OFFSET`/`FETCH`, paging was written with `ROW_NUMBER()` in a subquery — see [[14 - Table-Valued Functions, CTE and ROW_NUMBER]].

---

**Prev:** [[16 - SQL Server Jobs and Query Optimization]] · **Index:** [[00 - Index]] · **Next:** [[18 - TRUNCATE vs DELETE]]

#database/t-sql
