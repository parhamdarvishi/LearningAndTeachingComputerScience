---
title: Configuration in EF
chapter: 7
section: Modelling
tags:
  - entity-framework
  - ef-core
  - modelling
  - fluent-api
  - data-annotations
created: 2026-11-14
---

> [!abstract] Chapter 07 — Modelling
> Two ways to overrule the conventions: **Data Annotation attributes** (declarative, on the class) and the **Fluent API** (imperative, in `OnModelCreating`). Plus **Shadow Properties** — columns that exist in the model but not in your C# class.

# 07 — Configuration in EF

## The two options

> [!quote] From the source
> Configuration in EF has two flavours:
> 1. By using **Data Annotation Attributes** — `System.ComponentModel.DataAnnotations`.
> 2. By using the **Fluent API**.

| | Data Annotations | Fluent API |
| --- | ---------------- | ---------- |
| Where | attributes on the class/property | `OnModelCreating` / `IEntityTypeConfiguration<T>` |
| Discoverability | visible right on the entity | separated from the entity |
| Power | limited | **everything** |
| Composite keys | ❌ not supported | ✅ |
| Table / column names | limited | ✅ `ToTable`, `HasColumnName` |
| Indexes | ❌ | ✅ `HasIndex` |
| Owned types, TPH/TPT/TPC, conversions | ❌ | ✅ |
| Keeps the domain clean | ❌ pollutes the class | ✅ |

> [!warning] Mixing them
> Fluent API **wins** over annotations, and annotations **win** over conventions. A `[MaxLength(50)]` plus `.HasMaxLength(100)` silently gives you **100** — pick one style per entity.

## Data annotations

```csharp
public class Student
{
    [Key]                                   // PK
    public int Id { get; set; }

    [Required]                              // NOT NULL
    [MaxLength(100)]                        // nvarchar(100)
    public string Name { get; set; } = "";

    [Column("BirthDate", TypeName = "date")]
    public DateTime Born { get; set; }

    [NotMapped]                             // ignored by EF
    public string DisplayName => $"{Id} — {Name}";

    [Timestamp]                             // rowversion
    public byte[]? Version { get; set; }
}
```

## Fluent API

> [!example] From the source — an `IEntityTypeConfiguration<Message>` in full
> Table comment, named index, clustered primary key with an explicit name, both relationships with named FK constraints, string lengths, and a **value conversion** for a dictionary.

```csharp
public class MessageConfiguration : IEntityTypeConfiguration<Message>
{
    public void Configure(EntityTypeBuilder<Message> builder)
    {
        builder.ToTable(t => t.HasComment("information about each message"));

        builder.HasIndex(x => x.SubscriptionId)
               .HasDatabaseName("IX_Ens_Message_SubscriptionId");

        builder.HasKey(x => x.Id)
               .IsClustered()
               .HasName("PK_Ens_Message");

        builder.HasOne(x => x.Subscription)
               .WithMany(s => s.Messages)
               .HasConstraintName("FK_Ens_Message_Ens_Subscription");

        builder.HasOne(x => x.MessageStatus)
               .WithOne(s => s.Message)
               .HasForeignKey<MessageStatus>(s => s.MessageId)
               .HasPrincipalKey<Message>(x => x.Id)
               .HasConstraintName("FK_Ens_MessageStatus_Ens_Message");

        builder.Property(x => x.Receiver).HasMaxLength(100);

        builder.Property(m => m.CcmsCode)
               .HasMaxLength(15)
               .IsUnicode(false);                      // varchar, not nvarchar

        builder.Property(m => m.Attributes)
               .HasConversion(new DictionaryJsonConversion());   // Dictionary ⇄ JSON
    }
}
```

> [!tip] Keep configuration out of the context
> Split each entity into its own `IEntityTypeConfiguration<T>` class and apply them in one line — the context stays readable at 200 entities:
>
> ```csharp
> protected override void OnModelCreating(ModelBuilder modelBuilder)
>     => modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
> ```

| Fluent method | Does |
| ------------- | ---- |
| `ToTable` / `HasColumnName` | names |
| `HasKey` / `HasName` / `IsClustered` | primary key |
| `HasIndex` / `IsUnique` | indexes |
| `HasOne(...).WithMany(...)` | relationships |
| `HasForeignKey` / `HasPrincipalKey` | which side is the dependent |
| `HasConstraintName` | explicit FK / PK names |
| `HasMaxLength` / `IsUnicode(false)` | column size and encoding |
| `HasConversion<T>` | value converters (JSON, enums, …) |
| `HasComment` | SQL `MS_Description` |

## Shadow properties

> [!quote] From the source
> Entity Framework Core introduced a new type of property called a **"Shadow" property**, which did not exist in EF 6.x. **Shadow properties are properties that are not defined in your .NET entity class directly**; instead, you configure them for the particular entity type in the **entity data model**. They can be configured in the **`OnModelCreating()`** method of the context class.

> [!example] From the source — `Version` as a shadow `rowversion`
> ```csharp
> public class AppDbContext : DbContext
> {
>     public DbSet<Author> Authors { get; set; }
>
>     protected override void OnModelCreating(ModelBuilder modelBuilder)
>     {
>         modelBuilder.Entity<Author>()
>                     .Property<byte[]>("Version")     // ← no C# property exists
>                     .IsRowVersion();
>     }
> }
>
> public class Author
> {
>     public int AuthorId { get; set; }
>     public string FirstName { get; set; } = "";
>     public string LastName  { get; set; } = "";
>     public ICollection<Book> Books { get; set; } = new List<Book>();
> }
> ```

| Why a shadow property | Example |
| --------------------- | ------- |
| The column belongs to the **database**, not the domain | `Version` (`rowversion`) |
| Audit data the domain should not see | `CreatedAt`, `CreatedBy`, `ModifiedAt` |
| Part of a relationship you do not want to expose | `StudentId` when the navigation is enough |

```csharp
// read a shadow property through the ChangeTracker
var author  = db.Authors.First();
var version = db.Entry(author).Property<byte[]>("Version").CurrentValue;

// set a shadow value before saving
db.Entry(author).Property("CreatedAt").CurrentValue = DateTime.UtcNow;
```

> [!info] Reading shadow values
> Because the CLR class has no member, the only access path is `context.Entry(entity).Property("Name").CurrentValue` — which is exactly what an **audit interceptor** does (see [[08 - Interceptors]]).

---

**Prev:** [[06 - Conventions in EF]] · **Index:** [[00 - Index]] · **Next:** [[08 - Interceptors]]

#ef/modelling/configuration

