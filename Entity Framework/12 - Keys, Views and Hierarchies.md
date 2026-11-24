---
title: Keys, Views and Hierarchies
chapter: 12
section: Relationships
tags:
  - entity-framework
  - ef-core
  - keys
  - views
  - relationships
created: 2026-11-14
---

> [!abstract] Chapter 12 — Relationships
> Three leftovers that do not fit the classic patterns: **composite keys** (Fluent API only), **database views** mapped as read-only entities with `HasNoKey()`, and **hierarchical** self-referencing relations.

# 12 — Keys, Views and Hierarchies

## Composite keys

> [!quote] From the source
> Entity Framework **does not support composite keys using `DataAnnotations`**. Instead, you must configure composite keys using the **Fluent API** in the `OnModelCreating` method of your `DbContext`.

```csharp
public class Enrollment
{
    public int StudentId { get; set; }
    public int CourseId  { get; set; }
    public int Grade     { get; set; }
}

protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    modelBuilder.Entity<Enrollment>()
                .HasKey(e => new { e.StudentId, e.CourseId });   // composite PK
}
```

> [!info] Composite keys have knock-on effects
> - The foreign key from another entity must be **the whole tuple**:
>   `.HasForeignKey(x => new { x.StudentId, x.CourseId })`.
> - `Find(1)` no longer works — you call `Find(studentId, courseId)`.
> - Insert order in `SaveChanges()` follows the **configured key order**, not the C# declaration order.

| Attempt | Result |
| ------- | ------ |
| `[Key]` on two properties | ❌ `InvalidOperationException` (composite keys not supported by annotations) |
| `HasKey(e => new { e.A, e.B })` | ✅ |
| `HasAlternateKey(e => new { e.A, e.B })` | ✅ unique constraint, PK unchanged |

## Database views with Entity Framework

> [!quote] From the source
> Entity Framework can map **database views to entities** by treating the view as a **read-only table**. You can use **`HasNoKey()`** in the Fluent API to configure the view, since views typically do not have primary keys.

```csharp
public class OrderSummary
{
    public int     CustomerId { get; set; }
    public string  Name       { get; set; } = "";
    public decimal Total      { get; set; }
}

protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    modelBuilder.Entity<OrderSummary>(entity =>
    {
        entity.HasNoKey();                       // mandatory for a view
        entity.ToView("vw_OrderSummary");        // mapped to the SQL view
    });
}

var summaries = db.Set<OrderSummary>().AsNoTracking().ToList();
```

> [!warning] A keyless entity cannot be saved
> `HasNoKey()` produces a type you can only **query**. `Add` / `Update` / `Delete` throw, and `SaveChanges()` ignores it. If you need to write, map to a real table instead.

| Feature | Table entity | View entity |
| ------- | ------------ | ----------- |
| Key | required | `HasNoKey()` |
| Read | ✅ | ✅ |
| Write | ✅ | ❌ |
| Migrations create it | ✅ | ❌ (the view must exist) |
| Tracked by default | ✅ | ✅ — use `AsNoTracking()` |

## Hierarchical relations

> [!quote] From the source
> A **hierarchical** relation is a **self-referencing** one — a row points to another row **in the same table**.

```text
   Employees
   ┌────┬──────────┬───────────────┐
   │ Id │ Name     │ ManagerId (FK)│
   ├────┼──────────┼───────────────┤
   │  1 │ Sara     │ NULL          │  ← root
   │  2 │ John     │ 1             │  ┐
   │  3 │ Mary     │ 1             │  ├─ children of Sara
   │  4 │ Dave     │ 3             │  ┘  ← grandchild
   └────┴──────────┴───────────────┘
```

```csharp
public class Employee
{
    public int Id { get; set; }
    public string Name { get; set; } = "";

    public int? ManagerId { get; set; }            // NULL for the root
    public Employee? Manager { get; set; }         // parent
    public List<Employee> Reports { get; set; } = new();   // children
}

modelBuilder.Entity<Employee>()
    .HasOne(e => e.Manager)
    .WithMany(e => e.Reports)
    .HasForeignKey(e => e.ManagerId)
    .OnDelete(DeleteBehavior.Restrict);            // SQL Server: no cascade on self-reference
```

> [!tip] Fetching a whole tree
> SQL Server has no `WITH RECURSIVE` in EF's vocabulary. Two practical options: **`Include` the first level** and let lazy/explicit loading walk the rest, or add a **recursive CTE** as a keyless view and query it.

> [!warning] Self-referencing cascade deletes
> `DeleteBehavior.Cascade` on a self-reference makes SQL Server reject the migration (*"may cause cycles or multiple cascade paths"*). Use `Restrict` / `NoAction` and delete children yourself, bottom-up.

---

**Prev:** [[11 - Inheritance Mapping - TPH and TPT]] · **Index:** [[00 - Index]] · **Next:** [[13 - Change Tracking]]

#ef/relationships/keys-views-hierarchies
