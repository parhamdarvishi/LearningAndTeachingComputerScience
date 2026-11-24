---
title: Create Table
chapter: 7
section: SQL Statements
tags:
  - ado-net
  - sql
  - sql-statements
  - ddl
  - create-table
created: 2026-11-14
---

> [!abstract] Chapter 07 — SQL Statements
> `CREATE TABLE` declares the **columns**, their **types**, the **primary key** and the **constraints** — this is the schema that [[04 - Mapping a Class to a Table]] mirrors as a class.

# 07 — Create Table

## Syntax

```sql
CREATE TABLE table_name (
    column1 datatype,
    column2 datatype,
    column3 datatype,
    ...
);
```

> [!example] The source material, repaired
> The original file had the template split across several blocks with the spaces lost (`CREATETABLEtable_name (`). Restored, it reads exactly as above — the parentheses wrap **all** column definitions and the statement ends with **one** `);`.

## A realistic table

```sql
CREATE TABLE Products
(
    Id          INT            IDENTITY(1,1) NOT NULL,   -- auto-increment, starts at 1
    Name        NVARCHAR(100)  NOT NULL,
    Price       DECIMAL(18,2)  NOT NULL,                 -- exact money type
    Stock       INT            NOT NULL CONSTRAINT DF_Products_Stock DEFAULT (0),
    CreatedAt   DATETIME2      NOT NULL CONSTRAINT DF_Products_CreatedAt DEFAULT (SYSUTCDATETIME()),
    CONSTRAINT PK_Products PRIMARY KEY (Id)              -- the unique / primary key
);
```

## The building blocks

| Clause | Purpose | Example |
| ------ | ------- | ------- |
| **Column definition** | name + type | `Name NVARCHAR(100)` |
| **`IDENTITY(seed, increment)`** | server-generated integer | `IDENTITY(1,1)` |
| **`NOT NULL`** | column is required | `Price DECIMAL(18,2) NOT NULL` |
| **`PRIMARY KEY`** | unique + not null, one per table | `CONSTRAINT PK_Products PRIMARY KEY (Id)` |
| **`DEFAULT`** | value when none is supplied | `DEFAULT (0)` |
| **`UNIQUE`** | no duplicate values | `CONSTRAINT UQ_Products_Name UNIQUE (Name)` |
| **`CHECK`** | row-level validation | `CHECK (Price >= 0)` |
| **`FOREIGN KEY`** | referential integrity | `REFERENCES Categories(Id)` |

## Table with a foreign key

```sql
CREATE TABLE OrderItems
(
    OrderId    INT           NOT NULL,
    ProductId  INT           NOT NULL,
    Quantity   INT           NOT NULL CHECK (Quantity > 0),
    CONSTRAINT PK_OrderItems PRIMARY KEY (OrderId, ProductId),      -- composite key
    CONSTRAINT FK_OrderItems_Orders
        FOREIGN KEY (OrderId)   REFERENCES Orders(Id)   ON DELETE CASCADE,
    CONSTRAINT FK_OrderItems_Products
        FOREIGN KEY (ProductId) REFERENCES Products(Id) ON DELETE NO ACTION
);
```

> [!info] Named constraints are not optional in practice
> An unnamed constraint gets a generated name such as `DF__Products__Stock__3B75D760`, which differs per database. Name every constraint (`PK_`, `FK_`, `UQ_`, `CK_`, `DF_`) so migration and rollback scripts are predictable.

> [!warning] `CREATE TABLE` fails on a missing object
> The `FOREIGN KEY` target must **already exist**. Create tables in dependency order (`Categories` → `Products` → `Orders` → `OrderItems`), or add the FK later with `ALTER TABLE … ADD CONSTRAINT`.

> [!tip] `CREATE TABLE` in ADO.NET
> ```csharp
> const string ddl = @"
>     CREATE TABLE Products (
>         Id    INT IDENTITY(1,1) PRIMARY KEY,
>         Name  NVARCHAR(100) NOT NULL,
>         Price DECIMAL(18,2) NOT NULL);";
>
> using var command = new SqlCommand(ddl, connection);
> await command.ExecuteNonQueryAsync();
> ```
> DDL returns no rows — use **`ExecuteNonQuery`**, which returns `-1`.

Next, putting data in: [[08 - Insert and Update]].

---

**Prev:** [[06 - Create Database]] · **Next:** [[08 - Insert and Update]]

#ado-net/sql-statements/ddl
