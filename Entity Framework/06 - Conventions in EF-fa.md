---
title: Conventionها در EF
lang: fa
dir: rtl
chapter: 6
section: Modelling
tags:
  - entity-framework
  - ef-core
  - modelling
  - conventions
created: 2026-11-14
---

> [!abstract] فصل ۰۶ — Modelling
> **Conventionها** قواعد پیش‌فرضی هستند که EF با آن‌ها از کلاس‌های شما یک **model** می‌سازد: کدام property کلید است، کدام ستون‌ها `NULL`-پذیرند، یک type در C# به چه typeی در SQL نگاشت می‌شود، و relationshipهای **one-to-one** / **one-to-many** چطور کشف می‌شوند — همه بدون حتی یک خط configuration.

# ۰۶ — Conventionها در EF

## Convention چیست

> [!quote] از منبع
> **Conventionها** قواعد پیش‌فرضی هستند که Entity Framework با آن‌ها یک **model** بر پایهٔ **کلاس‌های domain (entity) شما** می‌سازد.

تقدم configuration در EF Core، از ضعیف‌ترین به قوی‌ترین:

| # | منبع | بر چه چیزی غالب است |
| :-: | ------ | --------- |
| 1 | **Conventionها** | — |
| 2 | **Data annotationها** (`[Required]`, `[MaxLength]`) | conventionها |
| 3 | **Fluent API** (`OnModelCreating`, `IEntityTypeConfiguration`) | همه‌چیز |

## ستون‌های nullable و غیر-nullable

> [!quote] ستون nullable
> EF Core برای همهٔ propertyهای از نوع **reference data type** و **primitive type قابل null** ستون‌های **null** می‌سازد — مثلاً `string`، `Nullable<int>`، `decimal?`.

> [!quote] ستون غیر-nullable
> EF Core در دیتابیس برای همهٔ propertyهای **primary key** و همهٔ propertyهای **primitive type** ستون‌های **NOT NULL** می‌سازد — مثلاً `int`، `float`، `decimal`، `DateTime`.

```csharp
public class Student
{
    public int      Id        { get; set; }   // PK        → int           NOT NULL
    public string   Name      { get; set; }   // reference → nvarchar(max) NULL
    public int?     Age       { get; set; }   // Nullable  → int           NULL
    public decimal  Grade     { get; set; }   // primitive → decimal(18,2) NOT NULL
    public DateTime CreatedAt { get; set; }   // primitive → datetime      NOT NULL
}
```

> [!warning] `string` طبق convention nullable است حتی وقتی کامپایلر C# مخالف است
> با فعال بودن *nullable reference types*، `public string Name { get; set; }` همچنان یک ستون **nullable** تولید می‌کند مگر اینکه `[Required]` یا `.IsRequired()` اضافه کنید. کامپایلر C# و EF Core دو نظر متفاوت‌اند.

## Convention مربوط به primary key

> [!quote] از منبع
> EF Core برای propertyای به نام **`Id`** یا **`<Entity Class Name>Id`** (بی‌توجه به حروف بزرگ/کوچک) ستون primary key را می‌سازد.

| کلاس | property | به‌عنوان PK پذیرفته می‌شود؟ |
| ----- | -------- | --------------- |
| `Student` | `Id` | ✅ |
| `Student` | `StudentId` | ✅ |
| `Student` | `ID` / `studentId` | ✅ (بی‌توجه به حروف بزرگ/کوچک) |
| `Student` | `Student_Id` | ❌ |
| `Student` | `Key` | ❌ |
| `Student` | *(هیچ)* | ❌ `InvalidOperationException` |

## Convention مربوط به type دادهٔ ستون

> [!quote] از منبع — type در C# → type در SQL Server
> `string` → `nvarchar(max)` · `decimal` → `decimal(18,2)` · `float` → `real` · `byte[]` → `varbinary(max)` · `DateTime` → `datetime` · `bool` → `bit` · `byte` → `tinyint` · `short` → `smallint` · `long` → `bigint` · `double` → `float` · `char` → **بدون نگاشت** · `sbyte` → **بدون نگاشت (exception می‌اندازد)** · `object` → **بدون نگاشت**

| type در C# | type در SQL Server | نکته |
| ------- | --------------- | ---- |
| `string` | `nvarchar(max)` | در صورت امکان با `HasMaxLength` بازنویسی کنید |
| `decimal` | `decimal(18,2)` | امن برای پول |
| `float` | `real` | تقریبی |
| `double` | `float` | تقریبی |
| `byte[]` | `varbinary(max)` | blobها، hashها، `rowversion` |
| `DateTime` | `datetime` | `datetime2` را در نظر بگیرید |
| `bool` | `bit` | |
| `byte` | `tinyint` | |
| `short` | `smallint` | |
| `long` | `bigint` | |
| `char` | — | **بدون نگاشت** |
| `sbyte` | — | **بدون نگاشت — exception** |
| `object` | — | **بدون نگاشت** |

> [!tip] `nvarchar(max)` یک تلهٔ کارایی است
> هر `string` بدون configuration می‌شود `nvarchar(max)`، که **نمی‌تواند بخشی از کلید یک index باشد** و خارج از سطر ذخیره می‌شود. برای هر چیزی که جستجو، مرتب‌سازی یا join می‌شود یک max length تعیین کنید (`.HasMaxLength(100)`).


## Convention مربوط به one-to-many

> [!example] از منبع
> یک `Student` با یک navigation از نوع `StudentAddress`، و یک `StudentAddress` که هم foreign key (`StudentId`) و هم back-reference به `Student` را دارد.

```csharp
public class Student
{
    public int    Id      { get; set; }
    public string Name    { get; set; } = "";
    public StudentAddress Address { get; set; } = null!;      // reference nav
}

public class StudentAddress
{
    public int    StudentAddressId { get; set; }              // PK by convention
    public string Address          { get; set; } = "";
    public string City             { get; set; } = "";
    public string State            { get; set; } = "";
    public string Country          { get; set; } = "";

    public int     StudentId { get; set; }                    // FK by convention
    public Student Student   { get; set; } = null!;           // inverse nav
}
```

> [!info] چطور convention این جفت را تشخیص می‌دهد
> - یک navigation property از نوع **entity** به‌همراه یک property از نوع **`<Principal>Id`** ⇒ یک relationship.
> - وقتی هر دو طرف یک **نمونهٔ واحد** نگه می‌دارند ⇒ EF استنباط می‌کند **one-to-one**.
> - وقتی یک طرف یک **collection** نگه می‌دارد ⇒ EF استنباط می‌کند **one-to-many**.

## Convention مربوط به one-to-one

> [!example] Principal و dependent
> در یک relationship از نوع **one-to-one**، `StudentAddress` همان *dependent* است: foreign key یعنی `StudentId` را نگه می‌دارد، و EF آن ستون را **unique** می‌کند، چون یک student فقط می‌تواند یک آدرس داشته باشد.

```csharp
// dependent side
public class StudentAddress
{
    public int StudentAddressId { get; set; }
    public int StudentId { get; set; }              // FK, UNIQUE index by convention
    public Student Student { get; set; } = null!;
}

// principal side
public class Student
{
    public int Id { get; set; }
    public StudentAddress Address { get; set; } = null!;
}
```

> [!warning] یکی‌به‌یکی به تصمیمی نیاز دارد که EF نمی‌تواند برایتان بگیرد
> وقتی هر دو کلاس یک navigation و یک کلید دارند، EF می‌تواند *«The relationship between 'Student' and 'StudentAddress' cannot be determined»* بدهد. بگویید کدام طرف dependent است:
>
> ```csharp
> modelBuilder.Entity<Student>()
>     .HasOne(s => s.Address)
>     .WithOne(a => a.Student)
>     .HasForeignKey<StudentAddress>(a => a.StudentId);
> ```

---

**قبلی:** [[05 - Saving Data]] · **فهرست:** [[00 - Index]] · **بعدی:** [[07 - Configuration in EF]]

#ef/modelling/conventions
