---
title: ذخیره‌سازی داده
lang: fa
dir: rtl
chapter: 5
section: شروع کار
tags:
  - entity-framework
  - ef-core
  - persistence
  - change-tracking
created: 2026-11-14
---

> [!abstract] فصل ۰۵ — شروع کار
> دو راه برای persist کردن entityها: سناریوی **connected** (context از همان ابتدا آن‌ها را track می‌کرد) و سناریوی **disconnected** (از سمت client بدون هیچ contextی برگشته‌اند). تفاوت فقط یک فراخوانی متد است — `Update()` در برابر `Attach()`.

# ۰۵ — ذخیره‌سازی داده

> [!quote] از منبع
> Entity Framework از دو سناریوی ذخیره‌سازی پشتیبانی می‌کند: **Connected** و **Disconnected**.

```text
   CONNECTED                                DISCONNECTED
   ─────────                                ────────────
   query ──► entity (Unchanged)             query ──► entity ──► HTTP / JSON ──► client
     │                                        ▲                                  │
     │  mutate properties                     └────────── HTTP / JSON ◄──────────┘
     ▼                                                     │
   Modified (tracked automatically)                       ▼
     │                                          Attach / Update (state unknown)
     ▼                                                     │
   SaveChanges() ──► UPDATE                              SaveChanges() ──► UPDATE
```

| | Connected | Disconnected |
| --- | --------- | ------------ |
| Context کل مدت زنده است | ✅ | ❌ |
| تشخیص تغییر | خودکار (`DetectChanges`) | خودتان state را تعیین می‌کنید |
| کاربرد معمول | console job، یک request | Web API: GET → client → PUT |
| هزینه | یک context، queryهای زیاد | یک round-trip، state صریح |

## پیکربندی DbContext

> [!quote] از منبع — سه جا برای دادن configuration به context
> 1. **`OnConfiguring`**
> 2. **Constructor**
> 3. **در IoC container**

```csharp
// 1. OnConfiguring — the context configures itself
protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    => optionsBuilder.UseSqlServer(connectionString);

// 2. Constructor — configuration injected from outside
public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

// 3. IoC container
builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlServer(cs));
```

## اعلام یک کلاس به‌عنوان entity

> [!quote] از منبع — سه راه برای تبدیل یک کلاس به entity
> 1. **`DbSet<T>`** — یک property روی context
> 2. **`OnModelCreating`** — `modelBuilder.Entity<T>()`
> 3. **یک navigation property** — رسیدن به آن از یک entity دیگر برای کشف کافی است

```csharp
public class AppDbContext : DbContext
{
    public DbSet<Order> Orders { get; set; }                       // 1

    protected override void OnModelCreating(ModelBuilder b)
    {
        b.Entity<Customer>();                                      // 2
        b.Entity<Order>().HasOne(o => o.Customer)
                         .WithMany(c => c.Orders);                 // 3
    }
}
```

## سناریوی connected — ذخیرهٔ یک تغییر tracked

```csharp
var student = db.Students.Single(s => s.Id == 1);   // Unchanged
student.Name = "Sara";                              // Modified (automatic)
db.SaveChanges();                                   // UPDATE Students SET Name = 'Sara' …
```

> [!info] ماشین حالت پشت `SaveChanges()`
> وقتی `SaveChanges()` را صدا می‌زنید، context در **ChangeTracker** می‌گردد، state هر entry را به یک command تبدیل می‌کند و همه را درون **یک تراکنش** اجرا می‌کند:
>
> | State | SQL تولیدشده |
> | ----- | ------------- |
> | `Added` | `INSERT` |
> | `Modified` | `UPDATE` |
> | `Deleted` | `DELETE` |
> | `Unchanged` | — |
> | `Detached` | — (اصلاً track نمی‌شود) |

## سناریوی disconnected — `Attach` در برابر `Update`

```csharp
// the entity arrives from a client — no context knows about it
var dto = new Student { Id = 1, Name = "Sara", Grade = 4 };

db.Attach(dto);                    // state = Unchanged  → nothing is saved
dto.Name = "Sara A.";              // state = Modified   → only Name is updated
db.SaveChanges();

db.Update(dto);                    // state = Modified   → **all** columns are updated
db.SaveChanges();
```

| متد | stateی که می‌گذارد | اثر |
| ------ | ------------- | ------ |
| `Attach(entity)` | `Unchanged` → `Modified` به ازای هر property تغییریافته | `UPDATE` کمینه |
| `Update(entity)` | `Modified` برای **هر** property | `UPDATE` کل سطر |
| `Entry(entity).State = …` | دقیقاً همان که خودتان می‌گذارید | کنترل دستی |
| `Add(entity)` | `Added` | `INSERT` |

> [!warning] Disconnected + navigation propertyها
> `Update()` **کل گراف** را modified علامت می‌زند — یک `Student` با ۵۰ `Grade` هفتاد و یک `UPDATE` تولید می‌کند (۱ + ۵۰). وقتی گراف بزرگ است از `Attach` به‌همراه flagهای صریح property (`Entry(e).Property(p => p.Name).IsModified = true;`) استفاده کنید.

## سطح‌های Fluent Validation

> [!quote] از منبع — سه سطح configuration
> 1. **Model-Wide configuration** — در سطح کل app.
> 2. **Type Configuration** — در سطح یک entity.
> 3. **Property Configuration** — در سطح یک property.

| سطح | کجا | مثال |
| ----- | ----- | ------- |
| **Model-wide** | `ConfigureConventions(...)` روی context | *هر* `string` می‌شود `nvarchar(200)` |
| **Type** | `IEntityTypeConfiguration<T>` / `modelBuilder.Entity<T>()` | نام جدول، کلید، index، relationshipها |
| **Property** | `.Property(x => x.Name)` | `HasMaxLength(100)`، `IsRequired()`، `HasConversion<…>()` |

```csharp
protected override void ConfigureConventions(ModelConfigurationBuilder b)
    => b.Properties<string>().HaveMaxLength(200);          // model-wide

public class StudentConfig : IEntityTypeConfiguration<Student>   // type
{
    public void Configure(EntityTypeBuilder<Student> builder)
    {
        builder.ToTable("Students");
        builder.Property(s => s.Name).HasMaxLength(100).IsRequired();  // property
    }
}
```

---

**قبلی:** [[04 - DbContext Lifetime]] · **فهرست:** [[00 - Index]] · **بعدی:** [[06 - Conventions in EF]]

#ef/getting-started/persistence
