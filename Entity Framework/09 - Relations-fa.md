---
title: Relationshipها
lang: fa
dir: rtl
chapter: 9
section: Relationshipها
tags:
  - entity-framework
  - ef-core
  - relationships
  - modelling
created: 2026-11-14
---

> [!abstract] فصل ۰۹ — Relationshipها
> سه شکل کلاسیک relationship که EF Core model می‌کند — **one-to-one**، **one-to-many** و **many-to-many** — و شکل‌های اضافه‌ای که مخصوص EF هستند: owned typeها، table splitting، سلسله‌مراتب TPH/TPT.

# ۰۹ — Relationshipها

## سه relationship کلاسیک

> [!quote] از منبع
> - **One to One**
> - **One to Many**
> - **Many to Many**

```text
   ONE-TO-ONE              ONE-TO-MANY                  MANY-TO-MANY
   Student ──1:1── Address  Blog ──1:n── Post           Post ──m:n── Tag
     Id          Id           Id          Id             Id           Id
     …           StudentId  ← FK          BlogId ← FK    Posts ◄──► Posts
```

| Relationship | در دیتابیس | در C# |
| -------- | --------------- | ----- |
| **One-to-one** | ستون FK **+ index یکتا** روی dependent | یک navigation در هر دو طرف |
| **One-to-many** | ستون FK در سمت *many* | collection در principal، reference در dependent |
| **Many-to-many** | یک **join table** با دو FK (PK مرکب) | collection در هر دو طرف |

## One-to-one

```csharp
public class Student
{
    public int Id { get; set; }
    public StudentAddress Address { get; set; } = null!;   // principal
}

public class StudentAddress
{
    public int Id { get; set; }
    public int StudentId { get; set; }                     // FK → unique
    public Student Student { get; set; } = null!;           // dependent
}

// explicit, in case the convention is ambiguous
modelBuilder.Entity<Student>()
    .HasOne(s => s.Address)
    .WithOne(a => a.Student)
    .HasForeignKey<StudentAddress>(a => a.StudentId);
```

## One-to-many

```csharp
public class Blog
{
    public int Id { get; set; }
    public List<Post> Posts { get; set; } = new();         // principal (many side)
}

public class Post
{
    public int Id { get; set; }
    public int BlogId { get; set; }                        // FK
    public Blog Blog { get; set; } = null!;                // dependent
}

modelBuilder.Entity<Blog>()
    .HasMany(b => b.Posts)
    .WithOne(p => p.Blog)
    .HasForeignKey(p => p.BlogId)
    .OnDelete(DeleteBehavior.Cascade);
```

## Many-to-many

```csharp
public class Post
{
    public int Id { get; set; }
    public List<Tag> Tags { get; set; } = new();
}

public class Tag
{
    public int Id { get; set; }
    public List<Post> Posts { get; set; } = new();
}

// EF Core 5+: the join table PostTag(PostId, TagId) is created automatically
modelBuilder.Entity<Post>()
    .HasMany(p => p.Tags)
    .WithMany(t => t.Posts);
```

> [!info] چه وقت به یک join entity صریح نیاز دارید
> از **EF Core 5** به بعد، `HasMany(...).WithMany(...)` جدول join را برایتان می‌سازد. وقتی خودِ اتصال داده حمل می‌کند (`PostTag` با `PostId`، `TagId`، `CreatedAt`، …) یک entity برای جدول join اضافه کنید، یا از `UsingEntity<PostTag>(...)` استفاده کنید تا هر دو را داشته باشید.

| رفتار حذف | اثر |
| ---------------- | ------ |
| `Cascade` (پیش‌فرض برای رابطهٔ required) | حذف principal، dependentها را حذف می‌کند |
| `Restrict` | حذف تا وقتی dependentها هستند شکست می‌خورد |
| `SetNull` | FK به `NULL` تنظیم می‌شود (فقط FK قابل null) |
| `NoAction` | به دیتابیس سپرده می‌شود |

> [!warning] cascadeهایی که گاز می‌گیرند
> یک relationship از نوع required به‌طور پیش‌فرض `Cascade` است. حذف یک `Blog` می‌تواند بی‌صدا هزاران `Post` را حذف کند — و دو مسیر cascade به یک جدول باعث می‌شود SQL Server migration را رد کند (*«may cause cycles or multiple cascade paths»*). وقتی child باید باقی بماند، FK را nullable + `SetNull` کنید.

## سایر نوع relationshipها

> [!quote] از منبع — فراتر از سه کلاسیک
> - **Owned Type**
> - **Table Splitting**
> - **Table Per Hierarchy**
> - **Table Per Type**
> - **Hierarchical**

| نوع | شکل | کجا پوشش داده شده |
| ---- | ----- | ------------------- |
| Owned type | یک value object که در جدول صاحبش تخت شده | [[10 - Owned Types and Table Splitting]] |
| Table splitting | یک سطر که بین دو کلاس entity تقسیم شده | [[10 - Owned Types and Table Splitting]] |
| TPH | یک جدول برای کل سلسله‌مراتب | [[11 - Inheritance Mapping - TPH and TPT]] |
| TPT | یک جدول به ازای هر type | [[11 - Inheritance Mapping - TPH and TPT]] |
| Hierarchical (self-referencing) | سطری که به سطر والد در همان جدول اشاره می‌کند | [[12 - Keys, Views and Hierarchies]] |

---

**قبلی:** [[08 - Interceptors]] · **فهرست:** [[00 - Index]] · **بعدی:** [[10 - Owned Types and Table Splitting]]

#ef/relationships/relations
