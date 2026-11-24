---
title: Relations
chapter: 9
section: Relationships
tags:
  - entity-framework
  - ef-core
  - relationships
  - modelling
created: 2026-11-14
---

> [!abstract] Chapter 09 — Relationships
> The three classic relationship shapes EF Core models — **one-to-one**, **one-to-many** and **many-to-many** — and the extra shapes that are EF-specific: owned types, table splitting, TPH/TPT hierarchies.

# 09 — Relations

## The three classic relations

> [!quote] From the source
> - **One to One**
> - **One to Many**
> - **Many to Many**

```text
   ONE-TO-ONE              ONE-TO-MANY                  MANY-TO-MANY
   Student ──1:1── Address  Blog ──1:n── Post           Post ──m:n── Tag
     Id          Id           Id          Id             Id           Id
     …           StudentId  ← FK          BlogId ← FK    Posts ◄──► Posts
```

| Relation | In the database | In C# |
| -------- | --------------- | ----- |
| **One-to-one** | FK column **+ unique index** on the dependent | single navigation on both sides |
| **One-to-many** | FK column on the *many* side | collection on the principal, reference on the dependent |
| **Many-to-many** | a **join table** with two FKs (composite PK) | collection on both sides |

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

> [!info] When you need an explicit join entity
> Since **EF Core 5**, `HasMany(...).WithMany(...)` creates the join table for you. Add an entity for the join table (`PostTag` with `PostId`, `TagId`, `CreatedAt`, …) when the link itself carries data, or use `UsingEntity<PostTag>(...)` to keep both.

| Delete behaviour | Effect |
| ---------------- | ------ |
| `Cascade` (default for required) | deleting the principal deletes the dependents |
| `Restrict` | the delete fails while dependents exist |
| `SetNull` | the FK is set to `NULL` (nullable FK only) |
| `NoAction` | left to the database |

> [!warning] Cascades that bite
> A required relationship defaults to `Cascade`. Deleting one `Blog` can silently delete thousands of `Post`s — and two cascading paths to the same table make SQL Server refuse the migration (*"may cause cycles or multiple cascade paths"*). Make the FK nullable + `SetNull` when the child should survive.

## Other relation types

> [!quote] From the source — beyond the three classics
> - **Owned Type**
> - **Table Splitting**
> - **Table Per Hierarchy**
> - **Table Per Type**
> - **Hierarchical**

| Type | Shape | Where it is covered |
| ---- | ----- | ------------------- |
| Owned type | a value object flattened into the owner's table | [[10 - Owned Types and Table Splitting]] |
| Table splitting | one row split across two entity classes | [[10 - Owned Types and Table Splitting]] |
| TPH | one table for a whole hierarchy | [[11 - Inheritance Mapping - TPH and TPT]] |
| TPT | one table per type | [[11 - Inheritance Mapping - TPH and TPT]] |
| Hierarchical (self-referencing) | a row pointing to a parent row of the same table | [[12 - Keys, Views and Hierarchies]] |

---

**Prev:** [[08 - Interceptors]] · **Index:** [[00 - Index]] · **Next:** [[10 - Owned Types and Table Splitting]]

#ef/relationships/relations
