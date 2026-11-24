---
title: Interceptors
chapter: 8
section: Modelling
tags:
  - entity-framework
  - ef-core
  - interceptors
  - extensibility
created: 2026-11-14
---

> [!abstract] Chapter 08 — Modelling
> An **interceptor** is EF Core's official **extensibility point**: a hook that lets you observe or modify what the framework is about to do — save a change, execute a command, open a connection — without subclassing the context or patching the provider.

# 08 — Interceptors

## Why the designer put it there

> [!quote] From the source (translated)
> The framework designer provided an `Interceptor` — it *is* itself an **extensibility point**. It exists so that **if you want to add something to the system, it is easy to do so**.

In other words: EF Core is a black box between your code and the database, and every step of that box has a seam you can hook into.

| Interceptor | Fires around | Typical use |
| ----------- | ------------ | ----------- |
| `SaveChangesInterceptor` | `SaveChanges` / `SaveChangesAsync` | audit columns, soft delete, validation |
| `DbCommandInterceptor` | every SQL command | logging, timing, retries, rewriting SQL |
| `DbConnectionInterceptor` | open / close of the connection | resiliency, telemetry |
| `DbTransactionInterceptor` | commit / rollback | distributed tracing |
| `ISaveChangesInterceptor` (async) | same, async | non-blocking audit writes |

## A save-changes interceptor

```csharp
public class AuditInterceptor : SaveChangesInterceptor
{
    public override InterceptionResult<int> SavingChanges(
        DbContextEventData eventData, InterceptionResult<int> result)
    {
        var context = eventData.Context!;
        var now     = DateTime.UtcNow;

        foreach (var entry in context.ChangeTracker.Entries<IAuditable>())
        {
            if (entry.State == EntityState.Added)
            {
                entry.Property(e => e.CreatedAt).CurrentValue = now;
                entry.Property(e => e.CreatedAt).IsModified = false;   // already set
            }

            if (entry.State == EntityState.Modified)
                entry.Property(e => e.UpdatedAt).CurrentValue = now;
        }

        return result;     // continue with the normal save
    }
}
```

```csharp
// register it while adding the DbContext
builder.Services.AddDbContext<AppDbContext>((sp, options) =>
    options.UseSqlServer(cs)
           .AddInterceptors(new AuditInterceptor()));
```

## Interceptors vs everything else

| Technique | Sees the SQL? | Sees the entities? | Scope |
| --------- | ------------- | ------------------ | ----- |
| **Interceptor** | ✅ | ✅ (save interceptors) | the whole context |
| Override `SaveChanges` in the context | partial | ✅ | that context |
| Fluent API / conventions | ❌ | model only | the model |
| Trigger in the database | ✅ (server side) | ❌ | the table |
| Repository decorator | ❌ | ✅ | that repository |

> [!tip] The classic uses
> - **Audit columns** — `CreatedAt`, `UpdatedAt`, `CreatedBy` (see shadow properties in [[07 - Configuration in EF]]).
> - **Soft delete** — rewrite `Deleted` to `Modified` and set `IsDeleted = true`.
> - **Optimistic-concurrency retries** — catch `DbUpdateConcurrencyException` and retry once.
> - **Slow-query logging** — time every command in `ReaderExecuted`.

> [!warning] Keep it fast and side-effect free
> The interceptor runs **inside** the save pipeline. A synchronous HTTP call or a second `SaveChanges()` in there will dead-lock or recurse. Use the async overloads for real I/O, and never save through the same context.

## `rowversion` — the companion of `IsRowVersion()`

> [!example] From the source — an `Author` with a shadow concurrency token
> ```csharp
> OnModelCreating(ModelBuilder modelBuilder)
> {
>     modelBuilder.Entity<Author>()
>                 .Property<byte[]>("Version")
>                 .IsRowVersion();
> }
> ```

```text
   UPDATE Authors SET FirstName = @p0 WHERE AuthorId = @id AND Version = @oldVersion
   ├── 1 row  → success
   └── 0 rows → DbUpdateConcurrencyException  ("someone else changed the row")
```

> [!info] Change tracker + shadow property
> The `Version` column is read **and written** by the change tracker: after a successful `UPDATE`, SQL Server generates a new value and the context stores it in the shadow property, so the next `UPDATE` compares against the value it just obtained.

---

**Prev:** [[07 - Configuration in EF]] · **Index:** [[00 - Index]] · **Next:** [[09 - Relations]]

#ef/modelling/interceptors
