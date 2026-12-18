---
title: ساخت پایگاه داده
lang: fa
dir: rtl
chapter: 6
section: دستورات SQL
tags:
  - ado-net
  - sql
  - sql-statements
  - ddl
  - create-database
created: 2026-11-14
---

> [!abstract] فصل ۰۶ — دستورات SQL
> `CREATE DATABASE` اولین دستور هر schema تازه است. این یک دستور **DDL** است: روی SQL Server نمی‌تواند داخل یک بلوک transaction اجرا شود و به مجوز `CREATE DATABASE` نیاز دارد.

# ۰۶ — ساخت پایگاه داده

## Syntax

```sql
CREATE DATABASE database_name;
```

## مثال‌ها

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

> [!info] چه چیزی ساخته می‌شود
> یک فایل دادهٔ **`.mdf`** (در `PRIMARY`)، یک فایل log **`.ldf`** و ورودی‌های catalog سیستم. `GO` یک *کلیدواژهٔ* SQL **نیست** — یک **جداکنندهٔ batch** است که SSMS / `sqlcmd` می‌فهمند (`SqlCommand` در ADO.NET آن را **رد می‌کند**؛ هر batch را جداگانه بفرستید).

> [!warning] فایل‌ها در پوشهٔ SQL Server می‌افتند، نه پوشهٔ شما
> بدون `FILENAME`، فایل‌ها به پوشهٔ دادهٔ **پیش‌فرض سرور** می‌روند. روی یک سرور shared یا کانتینری، آن مسیر معمولاً جایی نیست که بعداً بتوانید مرور کنید — در scriptهایی که دوباره اجرا می‌شوند، مسیر صریح بدهید.

## `CREATE DATABASE` در ADO.NET

```csharp
using var connection = new SqlConnection(
    "Server=localhost;Database=master;Integrated Security=true;TrustServerCertificate=true");

await connection.OpenAsync();

using var command = new SqlCommand(
    "IF DB_ID(N'Shop') IS NULL CREATE DATABASE Shop;", connection);

await command.ExecuteNonQueryAsync();   // DDL → ExecuteNonQuery
```

> [!tip] برای ساختن پایگاه داده به `master` وصل شوید
> پایگاه داده‌ای که می‌سازید هنوز وجود ندارد، پس اتصال اولیه باید به **`master`** باشد. تنها connection string *بعدی* می‌تواند `Database=Shop` را داشته باشد.

بعد، جدول‌های داخل آن: [[07 - Create Table]].

---

**قبلی:** [[05 - SQL Server and CSharp Data Types]] · **بعدی:** [[07 - Create Table]]

#ado-net/sql-statements/ddl
