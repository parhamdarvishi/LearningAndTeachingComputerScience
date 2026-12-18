---
title: Table-Valued Functionها، CTE و ROW_NUMBER
lang: fa
dir: rtl
chapter: 14
section: مبانی SQL Server
tags:
  - database
  - t-sql
  - cte
  - window-functions
created: 2026-11-14
---

> [!abstract] فصل ۱۴ — Table-valued functionها، CTE و `ROW_NUMBER()`
> سه قطعهٔ قابل استفادهٔ مجدد T-SQL: یک تابع که **جدول برمی‌گرداند**، یک مجموعه‌نتیجهٔ نام‌دار که می‌توان **به آن ارجاع داد و حتی بازگشتی شود**، و یک **window function** برای شماره‌گذاری سطرها.

# ۱۴ — Table-Valued Functionها، CTE و ROW_NUMBER

## Table-valued functionها

> [!quote] تعریف
> table-valued functionها **یک جدول را به‌عنوان نتیجه برمی‌گردانند** و می‌توانند **مثل یک جدول معمولی** در دستورهای `SELECT` استفاده شوند. وقتی مفیدند که بخواهید **یک query قابل استفادهٔ مجدد که چند سطر برمی‌گرداند را کپسوله کنید**.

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

## Common Table Expressionها (CTE)

> [!quote] تعریف
> یک **CTE** یک **مجموعه‌نتیجهٔ موقت** است که می‌توانید درون یک دستور `SELECT`، `INSERT`، `UPDATE` یا `DELETE` به آن ارجاع دهید. برخلاف یک subquery، یک CTE می‌تواند **به خودش ارجاع دهد (بازگشتی)**، که آن را برای **queryهای سلسله‌مراتبی** مفید می‌کند.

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

> [!quote] تعریف
> `ROW_NUMBER()` یک **window function** است که به سطرها در یک مجموعه‌نتیجه یک **شمارهٔ سطر یکتا** اختصاص می‌دهد، **از ۱ شروع می‌کند** برای هر **partition** یا مجموعه. معمولاً برای **صفحه‌بندی (pagination)** یا وقتی که باید **زیرمجموعهٔ خاصی از داده** را از یک مجموعه‌نتیجهٔ بزرگ برگردانید استفاده می‌شود.

```sql
SELECT
    ROW_NUMBER() OVER (PARTITION BY DepartmentId ORDER BY Salary DESC) AS RankInDept,
    Name,
    DepartmentId,
    Salary
FROM dbo.Employees;
```

| قطعه | چه چیزی به شما می‌دهد | کاربرد معمول |
| ----- | --------- | ----------- |
| Table-valued function | یک **جدول** که می‌توانید `JOIN` کنید | کپسوله‌کردن یک query قابل استفادهٔ مجدد |
| CTE | یک مجموعه‌نتیجهٔ موقت **نام‌دار** | بازگشت، خوانایی، سلسله‌مراتب |
| `ROW_NUMBER()` | یک **دنبالهٔ یکتا** به ازای هر partition | صفحه‌بندی، «top N در هر گروه» |

> [!tip] CTE در برابر subquery
> یک subquery یک بار استفاده می‌شود و نمی‌تواند به خودش ارجاع دهد. یک CTE **نام** می‌گیرد، می‌تواند **چند بار در همان دستور** استفاده شود، و — با `UNION ALL` — می‌تواند **خودش را صدا بزند**، که همین پیمایش درخت را ممکن می‌کند.

---

**قبلی:** [[13 - SQL Constraints]] · **فهرست:** [[00 - Index]] · **بعدی:** [[15 - Tables, Views and Stored Procedures]]

#database/t-sql
