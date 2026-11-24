---
title: Table-Valued Functions, CTE and ROW_NUMBER
chapter: 14
section: SQL Server Essentials
tags:
  - database
  - t-sql
  - cte
  - window-functions
created: 2026-11-14
---

> [!abstract] Chapter 14 — Table-valued functions, CTE and `ROW_NUMBER()`
> Three reusable pieces of T-SQL: a function that **returns a table**, a named result set that can be **referenced and even recurse**, and a **window function** for numbering rows.

# 14 — Table-Valued Functions, CTE and ROW_NUMBER

## Table-valued functions

> [!quote] Definition
> Table-valued functions **return a table as their result** and can be used **like a regular table** in `SELECT` statements. They are useful when you need to **encapsulate a reusable query that returns multiple rows**.

```sql
CREATE FUNCTION dbo.OrdersByCustomer (@CustomerId INT)
RETURNS TABLE
AS
RETURN
(
    SELECT Id, OrderDate, Total
    FROM dbo.Orders
    WHERE CustomerId = @CustomerId
);

-- used exactly like a table
SELECT * FROM dbo.OrdersByCustomer(42) WHERE Total > 100;
```

## Common Table Expressions (CTE)

> [!quote] Definition
> A **CTE** is a **temporary result set** that you can reference within a `SELECT`, `INSERT`, `UPDATE` or `DELETE` statement. Unlike a subquery, a CTE can be **self-referencing (recursive)**, which makes it useful for **hierarchical queries**.

```sql
WITH EmployeeTree AS
(
    SELECT Id, ManagerId, Name, 0 AS Level
    FROM dbo.Employees
    WHERE ManagerId IS NULL

    UNION ALL

    SELECT e.Id, e.ManagerId, e.Name, t.Level + 1
    FROM dbo.Employees AS e
    JOIN EmployeeTree AS t ON e.ManagerId = t.Id
)
SELECT * FROM EmployeeTree ORDER BY Level, Name;
```

## `ROW_NUMBER()`

> [!quote] Definition
> `ROW_NUMBER()` is a **window function** that assigns a **unique row number** to rows in a result set, **starting from 1** for each **partition** or set. It is commonly used for **pagination** or when you need to return **a specific subset of data** from a large result set.

```sql
SELECT
    ROW_NUMBER() OVER (PARTITION BY DepartmentId ORDER BY Salary DESC) AS RankInDept,
    Name,
    DepartmentId,
    Salary
FROM dbo.Employees;
```

| Piece | Gives you | Typical use |
| ----- | --------- | ----------- |
| Table-valued function | A **table** you can `JOIN` | Encapsulating a reusable query |
| CTE | A **named** temporary result set | Recursion, readability, hierarchy |
| `ROW_NUMBER()` | A **unique sequence** per partition | Pagination, "top N per group" |

> [!tip] CTE vs subquery
> A subquery is used once and cannot refer to itself. A CTE gets a **name**, can be used **several times in the same statement**, and — with `UNION ALL` — can **call itself**, which is what makes tree traversal possible.

---

**Prev:** [[13 - SQL Constraints]] · **Index:** [[00 - Index]] · **Next:** [[15 - Tables, Views and Stored Procedures]]

#database/t-sql
