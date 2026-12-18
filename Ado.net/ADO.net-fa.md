---
title: ADO.net — متن اصلی
lang: fa
dir: rtl
tags:
  - ado-net
  - source
created: 2026-11-14
---

ADO.net

## ADO.net چیست؟

ADO.NET (مخفف ActiveX Data Objects for .NET) مجموعه‌ای از componentها و libraryهای دسترسی به داده است که مایکروسافت به‌عنوان بخشی از .NET Framework ارائه کرده است. از آن برای اتصال به داده و دستکاری آن از منابع دادهٔ مختلف، مثل پایگاه‌های داده، فایل‌های XML و web serviceها، در applicationهایی که با پلتفرم .NET ساخته شده‌اند استفاده می‌شود؛ از جمله C#، VB.NET و دیگر زبان‌های .NET.

ADO.NET راهی برای تعامل با داده به‌صورت غیرمتصل (disconnected) و متصل (connected) فراهم می‌کند.

##### **۱. دسترسی متصل به داده (Connected Data Access):**

- **Connection**: ADO.NET کلاس‌هایی برای برقراری اتصال به منابع دادهٔ مختلف، مثل SQL Server، Oracle، MySQL و … فراهم می‌کند. کلاس اصلی این کار `SqlConnection` برای پایگاه‌های دادهٔ SQL Server است.

- **Command**: می‌توانید دستورات SQL (queryها، insertها، updateها و deleteها) را با کلاس‌هایی مثل `SqlCommand`، `OleDbCommand` و `OracleCommand` بسازید و اجرا کنید.

- **DataReader**: یک `DataReader` به شما اجازه می‌دهد داده را از منبع به‌صورت فقط‌خواندنی و فقط‌رو‌به‌جلو بازیابی کنید، که به‌ویژه برای query روی مجموعه‌داده‌های بزرگ مفید است.

##### **۲. دسترسی غیرمتصل به داده (Disconnected Data Access):**

- **DataSet**: `DataSet` در ADO.NET یک نمایش درون‌حافظه‌ای از داده است که از منبع داده خوانده شده است. می‌تواند چندین `DataTable` را که ساختارشان مثل جدول‌های پایگاه داده است، به همراه relationshipها و constraintها در خود نگه دارد.

- **DataAdapter**: `DataAdapter`ها برای پرکردن یک `DataSet` از منبع داده و برگرداندن تغییرات `DataSet` به منبع داده استفاده می‌شوند. `SqlDataAdapter` معمولاً با پایگاه‌های دادهٔ SQL Server به کار می‌رود.

<!-- Start of picture text -->
Normal Forms<br>INF | 2NF | 3NF | BCNF | 4NF | 5NF<br><!-- End of picture text -->

Normal Form (NF)

| Form(1NF) | Form(2NF) | Form(3NF) |
| --- | --- | --- |
| First Normal | 2NF | Normal 2NF |
| Single atomic value in each column | Satisfy all NF conditions | Satisfy all conditions of 2NF |
| Each row has a unique identifier | Partial dependencies must be removed from the table | Transitive dependency of non-key attributes on key column must be removed |

# **Database Application**

| Table | class | ستون | Property/Field | سطر | List\<class\> | کلید یکتا / کلید اصلی | Id |

#### نگاشت انواع دادهٔ C# به انواع دادهٔ SQL Server

<u>https://learn.microsoft.com/en-us/dotnet/framework/data/adonet/sql-server-data-type-mappings</u>

---

## ساخت پایگاه داده

## ساخت جدول

```sql
CREATE TABLE table_name (
    column1 datatype,
    column2 datatype,
    column3 datatype,
    ...
);
```

---

### SQL Insert into

```sql
INSERT INTO table_name (column1, column2, column3, ...)
VALUES (value1, value2, value3, ...);
```

### Update record

```sql
UPDATE table_name
SET column1 = value1, column2 = value2, ...
WHERE condition;
```

### Delete

`DELETE FROM` `table_name` `WHERE` `condition` `;`

---

| SQL Query Execution Order |
| --- |

<!-- Start of picture text -->
By ByteByteGo.com
<!-- End of picture text -->

<!-- Start of picture text -->
SELECT column_a, column_b
FROM t1
JOIN t2 ON t1.column_a = t2.column_a
WHERE constraint_expression
GROUP BY column
HAVING constraint_expression
ORDER BY column ASC / DESC
LIMIT count;
<!-- End of picture text -->

<!-- Start of picture text -->
by levelupcoding.co
SELECT DISTINCT character.class,
AVG(stats.experience_points) AS average_experience
FROM character
JOIN stats ON character.character_id = stats.character_id
WHERE stats.level >= 10
GROUP BY character.class
HAVING AVG(stats.experience_points) > 2000
ORDER BY average_experience DESC
LIMIT 10 OFFSET 5;
<!-- End of picture text -->

<!-- Start of picture text -->
SQL Injection — by levelupcoding.co
Username: ...
username = 'User'
<!-- End of picture text -->
