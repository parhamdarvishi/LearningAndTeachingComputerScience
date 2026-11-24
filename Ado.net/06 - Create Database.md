---
title: Create Database
chapter: 6
section: SQL Statements
tags:
  - ado-net
  - sql
  - sql-statements
  - ddl
  - create-database
created: 2026-11-14
---

> [!abstract] Chapter 06 — SQL Statements
> `CREATE DATABASE` is the first statement of every new schema. It is **DDL**: it cannot run inside a transaction block on SQL Server, and it needs `CREATE DATABASE` permission.

# 06 — Create Database

## Syntax

```sql
CREATE DATABASE database_name;
```

## Examples

```sql
-- 1. The simplest form: all files get default sizes, default growth and default paths
CREATE DATABASE Shop;

-- 2. Explicit data and log files with size and growth
CREATE DATABASE Shop
ON PRIMARY
(
    NAME     = N'Shop_Data',
    FILENAME = N'C:\SqlData\Shop_Data.mdf',
    SIZE     = 64MB,
    FILEGROWTH = 64MB
)
LOG ON
(
    NAME     = N'Shop_Log',
    FILENAME = N'C:\SqlData\Shop_Log.ldf',
    SIZE     = 32MB,
    FILEGROWTH = 32MB
);
```

```sql
-- 3. Fail fast if the name is taken (the common case in scripts)
IF DB_ID(N'Shop') IS NULL
    CREATE DATABASE Shop;
GO
```

> [!info] What gets created
> One **`.mdf`** data file (in `PRIMARY`), one **`.ldf`** log file, and the system catalog entries. `GO` is *not* a SQL keyword — it is a **batch separator** understood by SSMS / `sqlcmd` (ADO.NET's `SqlCommand` **rejects** it; send each batch separately).

> [!warning] Files land in SQL Server's folder, not yours
> Without `FILENAME`, the files go to the **server's** default data directory. On a shared or containerised server that is usually not a path you can browse later — pass explicit paths in scripts you will re-run.

## `CREATE DATABASE` in ADO.NET

```csharp
using var connection = new SqlConnection(
    "Server=localhost;Database=master;Integrated Security=true;TrustServerCertificate=true");

await connection.OpenAsync();

using var command = new SqlCommand(
    "IF DB_ID(N'Shop') IS NULL CREATE DATABASE Shop;", connection);

await command.ExecuteNonQueryAsync();   // DDL → ExecuteNonQuery
```

> [!tip] Connect to `master` to create a database
> The database you are creating does not exist yet, so the initial connection must target **`master`**. Only the *next* connection string can say `Database=Shop`.

Next, the tables inside it: [[07 - Create Table]].

---

**Prev:** [[05 - SQL Server and CSharp Data Types]] · **Next:** [[07 - Create Table]]

#ado-net/sql-statements/ddl
