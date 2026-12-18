---
title: SQL Constraintها
lang: fa
dir: rtl
chapter: 13
section: مبانی SQL Server
tags:
  - database
  - sql-server
  - constraints
  - integrity
created: 2026-11-14
---

> [!abstract] فصل ۱۳ — SQL constraintها
> شش قاعدهٔ داخلی که یک جدول را درست نگه می‌دارند: **NOT NULL**، **UNIQUE**، **PRIMARY KEY**، **FOREIGN KEY**، **CHECK** و **DEFAULT**.

# ۱۳ — SQL Constraintها

> [!quote] شش constraint
> Constraintها روی یک **ستون** (یا یک جدول) اعلام می‌شوند و توسط engine اجرا می‌شوند — داده اصلاً نمی‌تواند آن‌ها را بشکند.

| Constraint | قاعده |
| ---------- | ---- |
| **`NOT NULL`** | تضمین می‌کند یک ستون **نمی‌تواند مقدار `NULL` داشته باشد**. |
| **`UNIQUE`** | تضمین می‌کند **همهٔ مقادیر در یک ستون متفاوت باشند**. |
| **`PRIMARY KEY`** | **هر رکورد را در یک جدول به‌طور یکتا شناسایی می‌کند** — ترکیبی از **`NOT NULL`** و **`UNIQUE`**. |
| **`FOREIGN KEY`** | **یکپارچگی ارجاعی** را با **پیوند دادن دو جدول** تضمین می‌کند. |
| **`CHECK`** | تضمین می‌کند **همهٔ مقادیر در یک ستون یک شرط مشخص را برآورده کنند**. |
| **`DEFAULT`** | **یک مقدار پیش‌فرض** برای یک ستون **وقتی مقداری مشخص نشده** تعیین می‌کند. |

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

> [!info] `PRIMARY KEY` یک بستهٔ کامل است
> کلید اصلی یک مکانیزم جداگانه نیست: برابر است با `NOT NULL` **به‌علاوهٔ** `UNIQUE`، یک بار اعلام می‌شود و به‌طور خودکار index می‌گیرد.

> [!warning] `CHECK` و `NULL`
> یک constraint از نوع `CHECK` وقتی عبارت به **unknown** ارزیابی شود (مقدار `NULL` است) رد می‌شود. اگر ستون باید الزاماً موجود باشد، `NOT NULL` هم اضافه کنید — این دو constraint کارهای متفاوتی می‌کنند.

---

**قبلی:** [[12 - System Databases in SQL Server]] · **فهرست:** [[00 - Index]] · **بعدی:** [[14 - Table-Valued Functions, CTE and ROW_NUMBER]]

#database/sql-server
