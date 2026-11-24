---
title: Conventions in EF
chapter: 6
section: Modelling
tags:
  - entity-framework
  - ef-core
  - modelling
  - conventions
created: 2026-11-14
---

> [!abstract] Chapter 06 — Modelling
> **Conventions** are the default rules EF uses to build a model from your classes: which property is the key, which columns are `NULL`-able, how a C# type maps to a SQL type, and how **one-to-one** / **one-to-many** relationships are discovered — all without a line of configuration.

# 06 — Conventions in EF

## What a convention is

> [!quote] From the source
> **Conventions** are default rules using which Entity Framework builds a **model** based on your **domain (entity) classes**.

EF Core's configuration precedence, from weakest to strongest:

| # | Source | Wins over |
| :-: | ------ | --------- |
| 1 | **Conventions** | — |
| 2 | **Data annotations** (`[Required]`, `[MaxLength]`) | conventions |
| 3 | **Fluent API** (`OnModelCreating`, `IEntityTypeConfiguration`) | everything |

## Nullable and non-nullable columns

> [!quote] Nullable column
> EF Core creates **null** columns for all **reference data type** and **nullable primitive type** properties — e.g. `string`, `Nullable<int>`, `decimal?`.

> [!quote] Not-nullable column
> EF Core creates **NOT NULL** columns in the database for all **primary key** properties and all **primitive type** properties — e.g. `int`, `float`, `decimal`, `DateTime`.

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

> [!warning] `string` is nullable by convention even when the C# compiler disagrees
> With *nullable reference types* enabled, `public string Name { get; set; }` still produces a **nullable** column unless you add `[Required]` or `.IsRequired()`. The C# compiler and EF Core are two different opinions.

## Primary key convention

> [!quote] From the source
> EF Core creates the primary key column for a property named **`Id`** or **`<Entity Class Name>Id`** (case-insensitive).

| Class | Property | Accepted as PK? |
| ----- | -------- | --------------- |
| `Student` | `Id` | ✅ |
| `Student` | `StudentId` | ✅ |
| `Student` | `ID` / `studentId` | ✅ (case-insensitive) |
| `Student` | `Student_Id` | ❌ |
| `Student` | `Key` | ❌ |
| `Student` | *(none)* | ❌ `InvalidOperationException` |

## Column data-type convention

> [!quote] From the source — C# type → SQL Server type
> `string` → `nvarchar(max)` · `decimal` → `decimal(18,2)` · `float` → `real` · `byte[]` → `varbinary(max)` · `DateTime` → `datetime` · `bool` → `bit` · `byte` → `tinyint` · `short` → `smallint` · `long` → `bigint` · `double` → `float` · `char` → **no mapping** · `sbyte` → **no mapping (throws exception)** · `object` → **no mapping**

| C# type | SQL Server type | Note |
| ------- | --------------- | ---- |
| `string` | `nvarchar(max)` | override with `HasMaxLength` if possible |
| `decimal` | `decimal(18,2)` | money-safe |
| `float` | `real` | approximate |
| `double` | `float` | approximate |
| `byte[]` | `varbinary(max)` | blobs, hashes, `rowversion` |
| `DateTime` | `datetime` | consider `datetime2` |
| `bool` | `bit` | |
| `byte` | `tinyint` | |
| `short` | `smallint` | |
| `long` | `bigint` | |
| `char` | — | **no mapping** |
| `sbyte` | — | **no mapping — throws** |
| `object` | — | **no mapping** |

> [!tip] `nvarchar(max)` is a performance trap
> Every unconfigured `string` becomes `nvarchar(max)`, which **cannot be part of an index key** and is stored off-row. Set a max length (`.HasMaxLength(100)`) for anything that will be searched, sorted or joined.

## One-to-many convention

> [!example] From the source
> A `Student` with a single `StudentAddress` navigation, and a `StudentAddress` that carries both the foreign key (`StudentId`) and a back-reference to the `Student`.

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

> [!info] How the convention recognises the pair
> - A navigation property of an **entity type** plus a **`<Principal>Id`** property ⇒ a relationship.
> - When both sides hold a **single instance** ⇒ EF infers **one-to-one**.
> - When one side holds a **collection** ⇒ EF infers **one-to-many**.

## One-to-one convention

> [!example] Principal and dependent
> In a **one-to-one** relationship `StudentAddress` is the *dependent*: it holds the foreign key `StudentId`, and EF makes that column **unique**, because one student can have only one address.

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

> [!warning] One-to-one needs a decision EF cannot make for you
> When both classes carry a navigation and a key, EF can throw *"The relationship between 'Student' and 'StudentAddress' cannot be determined"*. Say which side is the dependent:
>
> ```csharp
> modelBuilder.Entity<Student>()
>     .HasOne(s => s.Address)
>     .WithOne(a => a.Student)
>     .HasForeignKey<StudentAddress>(a => a.StudentId);
> ```

---

**Prev:** [[05 - Saving Data]] · **Index:** [[00 - Index]] · **Next:** [[07 - Configuration in EF]]

#ef/modelling/conventions
