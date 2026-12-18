---
title: Configuration در EF
lang: fa
dir: rtl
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

> [!abstract] فصل ۰۷ — Modelling
> دو راه برای بازنویسی conventionها: **attributeهای Data Annotation** (اعلانی، روی کلاس) و **Fluent API** (دستوری، در `OnModelCreating`). به‌علاوه **Shadow Propertyها** — ستون‌هایی که در model هستند اما در کلاس C# شما نیستند.

# ۰۷ — Configuration در EF

## دو گزینه

> [!quote] از منبع
> Configuration در EF دو گونه دارد:
> 1. با استفاده از **Data Annotation Attributeها** — `System.ComponentModel.DataAnnotations`.
> 2. با استفاده از **Fluent API**.

| | Data Annotationها | Fluent API |
| --- | ---------------- | ---------- |
| کجا | attributeها روی کلاس/property | `OnModelCreating` / `IEntityTypeConfiguration<T>` |
| کشف‌پذیری | بی‌درنگ روی خود entity دیده می‌شود | جدا از entity |
| قدرت | محدود | **همه‌چیز** |
| Composite key | ❌ پشتیبانی نمی‌شود | ✅ |
| نام جدول / ستون | محدود | ✅ `ToTable`، `HasColumnName` |
| Indexها | ❌ | ✅ `HasIndex` |
| Owned typeها، TPH/TPT/TPC، conversionها | ❌ | ✅ |
| domain را تمیز نگه می‌دارد | ❌ کلاس را آلوده می‌کند | ✅ |

> [!warning] قاطی‌کردنشان
> Fluent API بر annotationها **غالب است**، و annotationها بر conventionها **غالب‌اند**. یک `[MaxLength(50)]` به‌همراه `.HasMaxLength(100)` بی‌صدا **100** به شما می‌دهد — برای هر entity یک سبک انتخاب کنید.

## Data Annotationها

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

> [!example] از منبع — یک `IEntityTypeConfiguration<Message>` به‌طور کامل
> comment جدول، index نام‌دار، primary key خوشه‌ای با نام صریح، هر دو relationship با constraintهای FK نام‌دار، طول رشته‌ها، و یک **value conversion** برای یک dictionary.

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

> [!tip] configuration را از context بیرون نگه دارید
> هر entity را در کلاس `IEntityTypeConfiguration<T>` خودش جدا کنید و همه را در یک خط apply کنید — context با ۲۰۰ entity هم خوانا می‌ماند:
>
> ```csharp
> protected override void OnModelCreating(ModelBuilder modelBuilder)
>     => modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDbContext).Assembly);
> ```

| متد Fluent | کار |
| ------------- | ---- |
| `ToTable` / `HasColumnName` | نام‌ها |
| `HasKey` / `HasName` / `IsClustered` | primary key |
| `HasIndex` / `IsUnique` | indexها |
| `HasOne(...).WithMany(...)` | relationshipها |
| `HasForeignKey` / `HasPrincipalKey` | کدام طرف dependent است |
| `HasConstraintName` | نام‌های صریح FK / PK |
| `HasMaxLength` / `IsUnicode(false)` | اندازه و encoding ستون |
| `HasConversion<T>` | value converterها (JSON، enumها، …) |
| `HasComment` | `MS_Description` در SQL |


## Shadow propertyها

> [!quote] از منبع
> Entity Framework Core نوع تازه‌ای از property را معرفی کرد به نام property **«Shadow»**، که در EF 6.x وجود نداشت. **Shadow propertyها propertyهایی هستند که مستقیماً در کلاس entity شما در .NET تعریف نشده‌اند**؛ به‌جایش، آن‌ها را برای نوع entity مشخص در **entity data model** پیکربندی می‌کنید. می‌توان آن‌ها را در متد **`OnModelCreating()`** کلاس context پیکربندی کرد.

> [!example] از منبع — `Version` به‌شکل یک shadow `rowversion`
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

| چرا shadow property | مثال |
| --------------------- | ------- |
| ستون متعلق به **دیتابیس** است، نه domain | `Version` (`rowversion`) |
| دادهٔ audit که domain نباید ببیند | `CreatedAt`، `CreatedBy`، `ModifiedAt` |
| بخشی از relationship که نمی‌خواهید expose کنید | `StudentId` وقتی navigation کافی است |

```csharp
// read a shadow property through the ChangeTracker
var author  = db.Authors.First();
var version = db.Entry(author).Property<byte[]>("Version").CurrentValue;

// set a shadow value before saving
db.Entry(author).Property("CreatedAt").CurrentValue = DateTime.UtcNow;
```

> [!info] خواندن shadow valueها
> چون کلاس CLR عضوی ندارد، تنها مسیر دسترسی `context.Entry(entity).Property("Name").CurrentValue` است — که دقیقاً همان کاری است که یک **audit interceptor** می‌کند (ببینید [[08 - Interceptors]]).

---

**قبلی:** [[06 - Conventions in EF]] · **فهرست:** [[00 - Index]] · **بعدی:** [[08 - Interceptors]]

#ef/modelling/configuration
