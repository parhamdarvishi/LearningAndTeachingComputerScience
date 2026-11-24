---
title: Saving Data
chapter: 5
section: Getting Started
tags:
  - entity-framework
  - ef-core
  - persistence
  - change-tracking
created: 2026-11-14
---

> [!abstract] Chapter 05 — Getting Started
> Two ways to persist entities: the **connected** scenario (the context tracked them all along) and the **disconnected** scenario (they came back from a client with no context). The difference is only one method call — `Update()` vs `Attach()`.

# 05 — Saving Data

> [!quote] From the source
> Entity Framework supports two saving scenarios: **Connected** and **Disconnected**.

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
| Context alive the whole time | ✅ | ❌ |
| Change detection | automatic (`DetectChanges`) | you set the state |
| Typical use | console job, single request | Web API: GET → client → PUT |
| Cost | one context, many queries | one round-trip, explicit state |

## Configuring the DbContext

> [!quote] From the source — three places to give configuration to the context
> 1. **`OnConfiguring`**
> 2. **The constructor**
> 3. **In the IoC container**

```csharp
// 1. OnConfiguring — the context configures itself
protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    => optionsBuilder.UseSqlServer(connectionString);

// 2. Constructor — configuration injected from outside
public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

// 3. IoC container
builder.Services.AddDbContext<AppDbContext>(o => o.UseSqlServer(cs));
```

## Declaring a class as an entity

> [!quote] From the source — three ways to make a class an entity
> 1. **`DbSet<T>`** — a property on the context
> 2. **`OnModelCreating`** — `modelBuilder.Entity<T>()`
> 3. **A navigation property** — reaching it from another entity is enough for discovery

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

## Connected scenario — save a tracked change

```csharp
var student = db.Students.Single(s => s.Id == 1);   // Unchanged
student.Name = "Sara";                              // Modified (automatic)
db.SaveChanges();                                   // UPDATE Students SET Name = 'Sara' …
```

> [!info] The state machine behind `SaveChanges()`
> When you call `SaveChanges()`, the context walks the **ChangeTracker**, turns every entry's state into a command and runs them all inside **one transaction**:
>
> | State | SQL generated |
> | ----- | ------------- |
> | `Added` | `INSERT` |
> | `Modified` | `UPDATE` |
> | `Deleted` | `DELETE` |
> | `Unchanged` | — |
> | `Detached` | — (not tracked at all) |

## Disconnected scenario — `Attach` vs `Update`

```csharp
// the entity arrives from a client — no context knows about it
var dto = new Student { Id = 1, Name = "Sara", Grade = 4 };

db.Attach(dto);                    // state = Unchanged  → nothing is saved
dto.Name = "Sara A.";              // state = Modified   → only Name is updated
db.SaveChanges();

db.Update(dto);                    // state = Modified   → **all** columns are updated
db.SaveChanges();
```

| Method | State it sets | Effect |
| ------ | ------------- | ------ |
| `Attach(entity)` | `Unchanged` → `Modified` per changed property | minimal `UPDATE` |
| `Update(entity)` | `Modified` for **every** property | full-row `UPDATE` |
| `Entry(entity).State = …` | exactly what you set | manual control |
| `Add(entity)` | `Added` | `INSERT` |

> [!warning] Disconnected + navigation properties
> `Update()` marks the **whole graph** as modified — a `Student` with 50 `Grades` produces 51 `UPDATE`s. Use `Attach` + explicit property flags (`Entry(e).Property(p => p.Name).IsModified = true;`) when the graph is large.

## Fluent Validation levels

> [!quote] From the source — three configuration levels
> 1. **Model-Wide configuration** — at the level of the whole app.
> 2. **Type Configuration** — at the level of an entity.
> 3. **Property Configuration** — at the level of a property.

| Level | Where | Example |
| ----- | ----- | ------- |
| **Model-wide** | `ConfigureConventions(...)` on the context | *every* `string` is `nvarchar(200)` |
| **Type** | `IEntityTypeConfiguration<T>` / `modelBuilder.Entity<T>()` | table name, key, index, relationships |
| **Property** | `.Property(x => x.Name)` | `HasMaxLength(100)`, `IsRequired()`, `HasConversion<…>()` |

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

**Prev:** [[04 - DbContext Lifetime]] · **Index:** [[00 - Index]] · **Next:** [[06 - Conventions in EF]]

#ef/getting-started/persistence
