---
title: نگاشت یک کلاس به جدول
lang: fa
dir: rtl
chapter: 4
section: طراحی پایگاه داده
tags:
  - ado-net
  - sql
  - database-design
  - mapping
created: 2026-11-14
---

> [!abstract] فصل ۰۴ — طراحی پایگاه داده
> اینکه یک **جدول (table)**، **سطر (row)** و **ستون (column)** رابطه‌ای چطور به یک **کلاس (class)**، **object** و **property** در C# نگاشت می‌شوند — و چرا ستون identity همان `Id` است.

# ۰۴ — نگاشت یک کلاس به جدول

> [!quote] از منبع
> یک **database application** مدل رابطه‌ای را در کد آینه می‌کند:

| پایگاه دادهٔ رابطه‌ای | C# / .NET | توضیح |
| ------------------- | --------- | ---- |
| **Table** | `class` | یک type برای هر جدول |
| **Column** | `property` / `field` | یک member برای هر ستون، با نام و type هم‌خوان |
| **Row** (رکورد) | `List<class>` — یک **object** برای هر سطر | نتیجهٔ یک query یک مجموعه از objectهاست |
| **Unique key** / **primary key** | **`Id`** (یا `TableNameId`) | یک object *و* سطرش را مشخص می‌کند |

```text
          TABLE   Products                     class Product
       ┌───────────────┬─────────┐          ┌──────────────────────┐
  COL  │ Id       (PK) │ int     │  ─────►  │ public int    Id     │  ← unique / primary key
       │ Name          │ nvarchar│  ─────►  │ public string Name   │
       │ Price         │ decimal │  ─────►  │ public decimal Price │
       └───────────────┴─────────┘          └──────────────────────┘
              ROW   (1, "Pen", 1.20)  ─────►   new Product { Id = 1, Name = "Pen", Price = 1.20m }

          LIST OF ROWS  (many rows)   ─────►   List<Product> products
```

```csharp
public class Product
{
    public int Id { get; set; }          // primary key  ← the unique key of the row
    public string Name { get; set; }     // column       ← plain property
    public decimal Price { get; set; }   // column       ← plain property
}
```

> [!info] چرا این نگاشت مهم است
> ADO.NET داده را **بر اساس موقعیت (positionally)** می‌خواند (`reader.GetInt32(0)`)؛ پس هر تغییر ترتیب ستون‌ها یا عدم تطابق type به‌صورت خطاموش می‌شکند. نگاشت **۱:۱ جدول ↔ کلاس** — و یک `Id` صریح — همان چیزی است که به یک mapper (Dapper، EF Core، یا حلقهٔ `DataReader` خودتان) اجازه می‌دهد با اطمینان از row به object برود.

> [!tip] قراردادهایی که ارزش نگه‌داشتن دارند
> - کلید را درون کلاس **`Id`** و در جدول **`ProductId`** نام بگذارید؛ هر کدام را بخواهید، ولی یکی را انتخاب کنید.
> - **type** در C# را **عیناً برابر** با type ستون نگه دارید — ببینید [[05 - SQL Server and CSharp Data Types]].
> - یک جدول **many-to-many** در پایگاه داده به **دو مجموعه** (`Product.Categories`، `Category.Products`) در کد تبدیل می‌شود، نه یک کلاس جداگانه.

بعد، جفت‌های دقیق type: [[05 - SQL Server and CSharp Data Types]].

---

**قبلی:** [[03 - Database Normalization]] · **بعدی:** [[05 - SQL Server and CSharp Data Types]]

#ado-net/database-design/mapping
