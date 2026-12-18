---
title: دسترسی متصل و غیرمتصل به داده
lang: fa
dir: rtl
chapter: 2
section: مبانی
tags:
  - ado-net
  - sql
  - foundations
  - data-access
created: 2026-11-14
---

> [!abstract] فصل ۰۲ — مبانی
> دو معماری ADO.NET: **متصل (connected)** (یک اتصال زنده، streamشدن سطرها) و **غیرمتصل (disconnected)** (یک کپی درون حافظه، همگام‌سازی دیرهنگام).

# ۰۲ — دسترسی متصل و غیرمتصل به داده

> [!info] سؤالِ مرزی
> *آیا اتصال وقتی با داده کار می‌کنم هنوز باز است؟*
> اگر **بله** → دسترسی connected. اگر **خیر** → دسترسی disconnected.

## ۱. دسترسی متصل به داده

application یک **اتصال باز** به منبع داده نگه می‌دارد و با داده **همان‌طور که از سرور stream می‌شود** کار می‌کند.

##### ۱.۱ Connection

ADO.NET کلاس‌هایی برای برقراری اتصال به منابع دادهٔ مختلف فراهم می‌کند، مثل **SQL Server**، **Oracle** و **MySQL**. کلاس اصلی این کار **`SqlConnection`** برای پایگاه‌های دادهٔ SQL Server است.

##### ۱.۲ Command

می‌توانید دستورات SQL (**queryها**، **insertها**، **updateها** و **deleteها**) را با کلاس‌هایی مثل **`SqlCommand`**، **`OleDbCommand`** و **`OracleCommand`** بسازید و اجرا کنید.

##### ۱.۳ DataReader

یک **`DataReader`** به شما اجازه می‌دهد داده را از منبع به‌صورت **فقط‌خواندنی** و **فقط‌رو‌به‌جلو** بخوانید — که به‌ویژه برای **query روی مجموعه‌داده‌های بزرگ** مفید است.

```csharp
using var connection = new SqlConnection(connectionString);
connection.Open();

using var command = new SqlCommand("SELECT Id, Name FROM Products", connection);
using SqlDataReader reader = command.ExecuteReader();

while (reader.Read())
{
    int id = reader.GetInt32(0);
    string name = reader.GetString(1);
}
// the connection is closed here, at the end of the using scope
```

```text
  Connection ──── open ──────────── stream rows ────────────► close
      │                                │
      └── SqlCommand.ExecuteReader()   └── reader.Read()  (one row per call)
```

> [!warning] reader اتصال را گروگان می‌گیرد
> وقتی یک `DataReader` باز است، `Connection` آن **مشغول** است. یک دستور دوم روی همان اتصال این خطا را می‌دهد: *"There is already an open DataReader associated with this Connection"* — مگر اینکه **MARS** (Multiple Active Result Sets) را فعال کنید یا اول خواندن را تمام کنید.

> [!tip] چرا reader برای دادهٔ بزرگ؟
> یک `DataReader` در هر لحظه **یک سطر در حافظه** نگه می‌دارد. بارگذاری یک میلیون سطر در یک `DataTable` به اندازهٔ یک میلیون object هزینه دارد؛ streamکردن‌شان به اندازهٔ یک object.

## ۲. دسترسی غیرمتصل به داده

داده **در حافظه کپی می‌شود**، اتصال **بسته می‌شود** و application روی کپی کار می‌کند. بعداً تغییرات به منبع داده برگردانده می‌شوند.

##### ۲.۱ DataSet

**`DataSet`** در ADO.NET یک **نمایش درون‌حافظه‌ای از داده** است که از منبع داده خوانده شده است. می‌تواند **چندین `DataTable`** را که ساختارشان مثل جدول‌های پایگاه داده است، به همراه **relationshipها** و **constraintها** در خود نگه دارد.

##### ۲.۲ DataAdapter

**`DataAdapter`ها** برای **پرکردن** یک `DataSet` از منبع داده و **برگرداندن تغییرات** `DataSet` به منبع داده استفاده می‌شوند. **`SqlDataAdapter`** معمولاً با پایگاه‌های دادهٔ SQL Server به کار می‌رود.

```csharp
using var connection = new SqlConnection(connectionString);
using var adapter = new SqlDataAdapter("SELECT Id, Name FROM Products", connection);

var dataSet = new DataSet();              // disconnected container
adapter.Fill(dataSet, "Products");        // connection opens & closes internally

// ... the application now edits dataSet.Tables["Products"] while offline ...

using var builder = new SqlCommandBuilder(adapter);
adapter.Update(dataSet, "Products");      // pushes the changes back
```

```text
  DataAdapter.Fill()                offline work                DataAdapter.Update()
  server ──────────► DataSet ──────────────────────────► DataSet ──────────► server
             read                                 INSERT / UPDATE / DELETE
```

## متصل در برابر غیرمتصل

| جنبه | متصل (`DataReader`) | غیرمتصل (`DataSet`) |
| ------ | ------------------------ | ------------------------ |
| **اتصال** | در حین خواندن **باز** می‌ماند | می‌تواند بلافاصله پس از `Fill` **بسته** شود |
| **حافظه** | در هر لحظه **یک سطر** | **کل مجموعهٔ نتیجه** در حافظه |
| **جهت** | فقط‌خواندنی، فقط‌رو‌به‌جلو | قابل‌ویرایش، قابل پیمایش در هر دو جهت |
| **سرعت** | سریع‌ترین، کمترین overhead | بارگذاری کندتر، query مجدد محلی سریع‌تر |
| **چند جدول** | readerهای جداگانه | جدول‌های تودرتو + relationها |
| **کاربرد معمول** | گزارش‌گیری، exportهای بزرگ، درخواست‌های web | gridهای Desktop / WinForms، ویرایش‌های offline |

> [!example] انتخاب در یک خط
> **درخواست web یا query بزرگ فقط‌خواندنی** → `DataReader`. **grid متصل به دادهٔ قابل‌ویرایش که باید ذخیره شود** → `DataSet` + `DataAdapter`.

> [!note] .NET امروزی
> `DataTable` / `DataSet` هنوز وجود دارند و کاملاً پشتیبانی می‌شوند، اما کد جدید معمولاً آن‌ها را فقط در سناریوهای **legacy یا WinForms** نگه می‌دارد. برای دسترسی type-safe، **Dapper** (روی `DataReader`) یا **EF Core** (روی کل stack) ترجیح داده می‌شود.

بعد، قواعد طراحی که خود داده باید رعایت کند: [[03 - Database Normalization]].

---

**قبلی:** [[01 - What is ADO.NET]] · **بعدی:** [[03 - Database Normalization]]

#ado-net/foundations/data-access
