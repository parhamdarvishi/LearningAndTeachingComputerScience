---
title: SQL Server and CSharp Data Types
chapter: 5
section: Database Design
tags:
  - ado-net
  - sql
  - database-design
  - data-types
created: 2026-11-14
---

> [!abstract] Chapter 05 — Database Design
> The official **SQL Server → C# type mapping**. Every column type has exactly one matching .NET type; a mismatch silently truncates, rounds or overflows.

# 05 — SQL Server and C# Data Types

> [!info] Official reference
> Microsoft documents the complete matrix here: **[SQL Server Data Type Mappings](https://learn.microsoft.com/en-us/dotnet/framework/data/adonet/sql-server-data-type-mappings)** (`learn.microsoft.com` → `.NET Framework` → `Data ADO.NET` → *SQL Server Data Type Mappings*).

## Exact numerics

| SQL Server | .NET (`System.Data.SqlTypes` / CLR) | C# | Notes |
| ---------- | ---------------------------------- | -- | ----- |
| `bit` | `Boolean` / `SqlBoolean` | `bool` | `0` / `1` |
| `tinyint` | `Byte` / `SqlByte` | `byte` | unsigned, `0–255` |
| `smallint` | `Int16` / `SqlInt16` | `short` | |
| `int` | `Int32` / `SqlInt32` | `int` | the default identity type |
| `bigint` | `Int64` / `SqlInt64` | `long` | |
| `decimal(p, s)` | `Decimal` / `SqlDecimal` | `decimal` | **exact** — use for money |
| `money` | `Decimal` / `SqlMoney` | `decimal` | avoid; prefer `decimal(18,2)` |
| `numeric(p, s)` | `Decimal` / `SqlDecimal` | `decimal` | synonym of `decimal` |
| `smallmoney` | `Decimal` / `SqlMoney` | `decimal` | |

## Approximate numerics

| SQL Server | .NET | C# | Notes |
| ---------- | ---- | -- | ----- |
| `float` | `Double` / `SqlDouble` | `double` | **approximate** — never for money |
| `real` | `Single` / `SqlSingle` | `float` | smaller precision |

## Character and Unicode strings

| SQL Server | .NET | C# | Notes |
| ---------- | ---- | -- | ----- |
| `char(n)` | `String` / `SqlString` | `string` | fixed length, padded with spaces |
| `varchar(n)` / `varchar(max)` | `String` / `SqlString` | `string` | non-Unicode (code page) |
| `nchar(n)` | `String` / `SqlString` | `string` | fixed length, Unicode |
| `nvarchar(n)` / `nvarchar(max)` | `String` / `SqlString` | `string` | **Unicode** — the default choice |
| `text` / `ntext` | `String` / `SqlString` | `string` | **deprecated** — use `varchar(max)` / `nvarchar(max)` |

## Date and time

| SQL Server | .NET | C# | Notes |
| ---------- | ---- | -- | ----- |
| `date` | `DateTime` / `SqlDateTime` | `DateTime` / `DateOnly` | date only (`.NET 6+` `DateOnly`) |
| `time` | `TimeSpan` / `SqlDateTime` | `TimeSpan` / `TimeOnly` | time only (`.NET 6+` `TimeOnly`) |
| `datetime` | `DateTime` / `SqlDateTime` | `DateTime` | ~3.33 ms precision, `1753–9999` |
| `datetime2` | `DateTime` / `SqlDateTime` | `DateTime` | **preferred**; 100 ns, `0001–9999` |
| `smalldatetime` | `DateTime` / `SqlDateTime` | `DateTime` | minute precision |
| `datetimeoffset` | `DateTimeOffset` / `SqlDateTime` | `DateTimeOffset` | **keeps the time zone offset** |

## Binary and others

| SQL Server | .NET | C# | Notes |
| ---------- | ---- | -- | ----- |
| `binary(n)` / `varbinary(n)` | `Byte[]` / `SqlBinary` | `byte[]` | fixed / variable length |
| `varbinary(max)` | `Byte[]` / `SqlBinary` | `byte[]` | files, images |
| `image` | `Byte[]` / `SqlBinary` | `byte[]` | **deprecated** — use `varbinary(max)` |
| `uniqueidentifier` | `Guid` / `SqlGuid` | `Guid` | `NEWID()` / `NEWSEQUENTIALID()` |
| `xml` | `XmlReader` / `SqlXml` | `string` / `XDocument` | |
| `sql_variant` | `Object` / `Object` | `object` | heterogeneous column |

> [!warning] The three silent bugs
> 1. **`money` / `float` in C# as `double`** → rounding errors. Money is always **`decimal`**.
> 2. **`datetime` vs `datetime2`** → a value with milliseconds can round to the *previous or next* second.
> 3. **`nvarchar` read into `string` is fine — but `varchar` with Persian text is not.** For non-Latin data, always use **`N'…'`** literals and `nvarchar`.

> [!tip] `SqlTypes` vs CLR types
> The `Sql*` types (`SqlInt32`, `SqlString`, …) model SQL Server's **`NULL`** with `IsNull` / `Value` instead of `Nullable<T>`. They matter when you call a stored procedure with a **nullable parameter** or need to map a value back exactly.

> [!example] Reading with the right getter
> ```csharp
> decimal price     = reader.GetDecimal(reader.GetOrdinal("Price"));
> DateTime created  = reader.GetFieldValue<DateTime>(reader.GetOrdinal("CreatedAt"));
> Guid id           = reader.GetGuid(reader.GetOrdinal("Id"));
> string? note      = reader.IsDBNull(ordinal) ? null : reader.GetString(ordinal);
> ```

Next, the SQL statements that create this schema: [[06 - Create Database]].

---

**Prev:** [[04 - Mapping a Class to a Table]] · **Next:** [[06 - Create Database]]

#ado-net/database-design/data-types
