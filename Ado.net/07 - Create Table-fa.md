---
title: ساخت جدول
lang: fa
dir: rtl
chapter: 7
section: دستورات SQL
tags:
  - ado-net
  - sql
  - sql-statements
  - ddl
  - create-table
created: 2026-11-14
---

> [!abstract] فصل ۰۷ — دستورات SQL
> `CREATE TABLE` **ستون‌ها**، **typeهای** آن‌ها، **primary key** و **constraintها** را تعریف می‌کند — این همان schema است که [[04 - Mapping a Class to a Table]] آن را به‌شکل یک کلاس آینه می‌کند.

# ۰۷ — ساخت جدول

## Syntax

```sql
CREATE TABLE table_name (
    column1 datatype,
    column2 datatype,
    column3 datatype,
    ...
);
```

> [!example] مطالب منبع، ترمیم‌شده
> فایل اصلی قالب را در چند بلوک با فاصله‌های ازدست‌رفته شکسته بود (`CREATETABLEtable_name (`). حالا دقیقاً مثل بالا است — پرانتزها **همهٔ** تعریف‌های ستون را در بر می‌گیرند و دستور با **یک** `);` تمام می‌شود.

## یک جدول واقع‌گرایانه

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

## اجزای سازنده

| Clause | هدف | مثال |
| ------ | ------- | ------- |
| **Column definition** | نام + type | `Name NVARCHAR(100)` |
| **`IDENTITY(seed, increment)`** | عدد صحیح تولیدشده توسط سرور | `IDENTITY(1,1)` |
| **`NOT NULL`** | ستون الزامی است | `Price DECIMAL(18,2) NOT NULL` |
| **`PRIMARY KEY`** | یکتا + غیرتهی، یکی در هر جدول | `CONSTRAINT PK_Products PRIMARY KEY (Id)` |
| **`DEFAULT`** | مقدار وقتی چیزی داده نشود | `DEFAULT (0)` |
| **`UNIQUE`** | بدون مقدار تکراری | `CONSTRAINT UQ_Products_Name UNIQUE (Name)` |
| **`CHECK`** | اعتبارسنجی سطح سطر | `CHECK (Price >= 0)` |
| **`FOREIGN KEY`** | یکپارچگی ارجاعی | `REFERENCES Categories(Id)` |

## جدول با foreign key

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

> [!info] constraintهای نام‌دار در عمل اختیاری نیستند
> یک constraint بی‌نام نامی تولیدی مثل `DF__Products__Stock__3B75D760` می‌گیرد که در هر پایگاه داده متفاوت است. هر constraint را نام‌گذاری کنید (`PK_`، `FK_`، `UQ_`، `CK_`، `DF_`) تا scriptهای migration و rollback قابل‌پیش‌بینی باشند.

> [!warning] `CREATE TABLE` روی object ناموجود شکست می‌خورد
> هدف `FOREIGN KEY` باید **از قبل وجود داشته باشد**. جدول‌ها را به ترتیب وابستگی بسازید (`Categories` → `Products` → `Orders` → `OrderItems`)، یا بعداً FK را با `ALTER TABLE … ADD CONSTRAINT` اضافه کنید.

> [!tip] `CREATE TABLE` در ADO.NET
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
> DDL هیچ سطری برنمی‌گرداند — از **`ExecuteNonQuery`** استفاده کنید که `-1` برمی‌گرداند.

بعد، قرار دادن داده: [[08 - Insert and Update]].

---

**قبلی:** [[06 - Create Database]] · **بعدی:** [[08 - Insert and Update]]

#ado-net/sql-statements/ddl
