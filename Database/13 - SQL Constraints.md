---
title: SQL Constraints
chapter: 13
section: SQL Server Essentials
tags:
  - database
  - sql-server
  - constraints
  - integrity
created: 2026-11-14
---

> [!abstract] Chapter 13 — SQL constraints
> The six built-in rules that keep a table honest: **NOT NULL**, **UNIQUE**, **PRIMARY KEY**, **FOREIGN KEY**, **CHECK** and **DEFAULT**.

# 13 — SQL Constraints

> [!quote] The six constraints
> Constraints are declared on a **column** (or a table) and are enforced by the engine — the data simply cannot break them.

| Constraint | Rule |
| ---------- | ---- |
| **`NOT NULL`** | Ensures that a column **cannot have a `NULL` value**. |
| **`UNIQUE`** | Ensures that **all values in a column are different**. |
| **`PRIMARY KEY`** | **Uniquely identifies each record** in a table — it combines **`NOT NULL`** and **`UNIQUE`**. |
| **`FOREIGN KEY`** | Ensures **referential integrity** by **linking two tables**. |
| **`CHECK`** | Ensures that **all values in a column satisfy a specific condition**. |
| **`DEFAULT`** | **Sets a default value** for a column **when no value is specified**. |

```sql
CREATE TABLE dbo.Products
(
    Id       INT           NOT NULL PRIMARY KEY,           -- NOT NULL + UNIQUE
    Name     NVARCHAR(100) NOT NULL,
    Sku      NVARCHAR(32)  NOT NULL UNIQUE,
    Price    DECIMAL(18,2) NOT NULL CHECK (Price >= 0),    -- must satisfy the condition
    Stock    INT           NOT NULL DEFAULT (0),           -- used when omitted
    Category INT           NOT NULL
        CONSTRAINT FK_Products_Categories
        REFERENCES dbo.Categories (Id)                     -- referential integrity
);
```

> [!info] `PRIMARY KEY` is a bundle
> The primary key is not a separate mechanism: it is `NOT NULL` **plus** `UNIQUE`, declared once and automatically indexed.

> [!warning] `CHECK` and `NULL`
> A `CHECK` constraint passes when the expression evaluates to **unknown** (the value is `NULL`). If the column must also be present, add `NOT NULL` — the two constraints do different jobs.

---

**Prev:** [[12 - System Databases in SQL Server]] · **Index:** [[00 - Index]] · **Next:** [[14 - Table-Valued Functions, CTE and ROW_NUMBER]]

#database/sql-server
