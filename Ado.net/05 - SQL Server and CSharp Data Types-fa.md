---
title: انواع دادهٔ SQL Server و C#
lang: fa
dir: rtl
chapter: 5
section: طراحی پایگاه داده
tags:
  - ado-net
  - sql
  - database-design
  - data-types
created: 2026-11-14
---

> [!abstract] فصل ۰۵ — طراحی پایگاه داده
> نگاشت رسمی **SQL Server → C#**. هر type ستون دقیقاً یک type متناظر در .NET دارد؛ یک عدم تطابق به‌صورت خطاموش داده را برش می‌دهد، گرد می‌کند یا سرریز می‌کند.

# ۰۵ — انواع دادهٔ SQL Server و C#

> [!info] مرجع رسمی
> مایکروسافت ماتریس کامل را اینجا مستند کرده است: **[SQL Server Data Type Mappings](https://learn.microsoft.com/en-us/dotnet/framework/data/adonet/sql-server-data-type-mappings)** (`learn.microsoft.com` → `.NET Framework` → `Data ADO.NET` → *SQL Server Data Type Mappings*).

## اعداد دقیق (Exact numerics)

| SQL Server | .NET (`System.Data.SqlTypes` / CLR) | C# | توضیح |
| ---------- | ---------------------------------- | -- | ----- |
| `bit` | `Boolean` / `SqlBoolean` | `bool` | `0` / `1` |
| `tinyint` | `Byte` / `SqlByte` | `byte` | بدون علامت، `0–255` |
| `smallint` | `Int16` / `SqlInt16` | `short` | |
| `int` | `Int32` / `SqlInt32` | `int` | type پیش‌فرض identity |
| `bigint` | `Int64` / `SqlInt64` | `long` | |
| `decimal(p, s)` | `Decimal` / `SqlDecimal` | `decimal` | **دقیق** — برای پول استفاده کنید |
| `money` | `Decimal` / `SqlMoney` | `decimal` | پرهیز کنید؛ `decimal(18,2)` بهتر است |
| `numeric(p, s)` | `Decimal` / `SqlDecimal` | `decimal` | مترادف `decimal` |
| `smallmoney` | `Decimal` / `SqlMoney` | `decimal` | |

## اعداد تقریبی (Approximate numerics)

| SQL Server | .NET | C# | توضیح |
| ---------- | ---- | -- | ----- |
| `float` | `Double` / `SqlDouble` | `double` | **تقریبی** — هرگز برای پول |
| `real` | `Single` / `SqlSingle` | `float` | دقت کمتر |

## رشته‌های کاراکتری و یونیکد

| SQL Server | .NET | C# | توضیح |
| ---------- | ---- | -- | ----- |
| `char(n)` | `String` / `SqlString` | `string` | طول ثابت، با فاصله پر می‌شود |
| `varchar(n)` / `varchar(max)` | `String` / `SqlString` | `string` | غیر یونیکد (code page) |
| `nchar(n)` | `String` / `SqlString` | `string` | طول ثابت، یونیکد |
| `nvarchar(n)` / `nvarchar(max)` | `String` / `SqlString` | `string` | **یونیکد** — انتخاب پیش‌فرض |
| `text` / `ntext` | `String` / `SqlString` | `string` | **منسوخ (deprecated)** — از `varchar(max)` / `nvarchar(max)` استفاده کنید |

## تاریخ و زمان

| SQL Server | .NET | C# | توضیح |
| ---------- | ---- | -- | ----- |
| `date` | `DateTime` / `SqlDateTime` | `DateTime` / `DateOnly` | فقط تاریخ (`DateOnly` از `.NET 6+`) |
| `time` | `TimeSpan` / `SqlDateTime` | `TimeSpan` / `TimeOnly` | فقط زمان (`TimeOnly` از `.NET 6+`) |
| `datetime` | `DateTime` / `SqlDateTime` | `DateTime` | دقت ~۳٫۳۳ms، `1753–9999` |
| `datetime2` | `DateTime` / `SqlDateTime` | `DateTime` | **ترجیح‌داده‌شده**؛ 100 ns، `0001–9999` |
| `smalldatetime` | `DateTime` / `SqlDateTime` | `DateTime` | دقت دقیقه‌ای |
| `datetimeoffset` | `DateTimeOffset` / `SqlDateTime` | `DateTimeOffset` | **offset منطقهٔ زمانی را نگه می‌دارد** |

## باینری و متفرقه

| SQL Server | .NET | C# | توضیح |
| ---------- | ---- | -- | ----- |
| `binary(n)` / `varbinary(n)` | `Byte[]` / `SqlBinary` | `byte[]` | طول ثابت / متغیر |
| `varbinary(max)` | `Byte[]` / `SqlBinary` | `byte[]` | فایل‌ها، تصاویر |
| `image` | `Byte[]` / `SqlBinary` | `byte[]` | **منسوخ (deprecated)** — از `varbinary(max)` استفاده کنید |
| `uniqueidentifier` | `Guid` / `SqlGuid` | `Guid` | `NEWID()` / `NEWSEQUENTIALID()` |
| `xml` | `XmlReader` / `SqlXml` | `string` / `XDocument` | |
| `sql_variant` | `Object` / `Object` | `object` | ستون ناهمگون (heterogeneous) |

> [!warning] سه باگ خطاموش
> ۱. **`money` / `float` در C# به‌صورت `double`** → خطاهای گرد کردن. پول همیشه **`decimal`** است.
> ۲. **`datetime` در برابر `datetime2`** → مقداری با میلی‌ثانیه می‌تواند به ثانیهٔ *قبل یا بعد* گرد شود.
> ۳. **`nvarchar` که به `string` خوانده می‌شود مشکلی ندارد — اما `varchar` با متن فارسی ندارد.** برای دادهٔ غیرلاتین، همیشه از literalهای **`N'…'`** و `nvarchar` استفاده کنید.

> [!tip] نوع‌های `SqlTypes` در برابر CLR
> نوع‌های `Sql*` (`SqlInt32`، `SqlString`، …) **`NULL`** در SQL Server را با `IsNull` / `Value` به‌جای `Nullable<T>` مدل می‌کنند. وقتی یک stored procedure را با **پارامتر nullable** صدا می‌زنید یا باید مقداری را دقیقاً برگردانید، اهمیت دارند.

> [!example] خواندن با getter مناسب
> ```csharp
> decimal price     = reader.GetDecimal(reader.GetOrdinal("Price"));
> DateTime created  = reader.GetFieldValue<DateTime>(reader.GetOrdinal("CreatedAt"));
> Guid id           = reader.GetGuid(reader.GetOrdinal("Id"));
> string? note      = reader.IsDBNull(ordinal) ? null : reader.GetString(ordinal);
> ```

بعد، دستورات SQL که این schema را می‌سازند: [[06 - Create Database]].

---

**قبلی:** [[04 - Mapping a Class to a Table]] · **بعدی:** [[06 - Create Database]]

#ado-net/database-design/data-types
