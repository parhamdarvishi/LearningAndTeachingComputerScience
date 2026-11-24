---
title: Change Tracking
chapter: 13
section: Runtime
tags:
  - entity-framework
  - ef-core
  - change-tracking
  - entity-state
created: 2026-11-14
---

> [!abstract] Chapter 13 — Runtime
> Inside every `DbContext` sits a **`ChangeTracker`**. It records the **state** of every entity the context has seen — `Added`, `Modified`, `Deleted`, `Unchanged`, `Detached` — and that state is what decides which SQL `SaveChanges()` emits.

# 13 — Change Tracking

## `ChangeTracker`

> [!quote] From the source
> The `DbContext` in Entity Framework Core includes the **`ChangeTracker`** property, of type `ChangeTracker`, which is responsible for **tracking the state of each entity** retrieved using the `DbContext` instance.

> [!quote] From the source — `context.Entry(x).State`
> The current state of any tracked entity is available through **`context.Entry(x).State`**.

```csharp
var student = db.Students.Single(s => s.Id == 1);
Console.WriteLine(db.Entry(student).State);      // Unchanged

student.Name = "Sara";
Console.WriteLine(db.Entry(student).State);      // Modified (after DetectChanges)

db.Remove(student);
Console.WriteLine(db.Entry(student).State);      // Deleted
```

## The five states

> [!quote] From the source — the states
> - **Added**
> - **Modified**
> - **Deleted**
> - **Unchanged**
> - **Detached**

```text
                       Add()                         Remove()
        ┌─────────────────────────────► Added ──────────────────────────┐
        │                                 │ SaveChanges → INSERT       │
        │                                 ▼                            ▼
   Detached ◄──── AsNoTracking /          Unchanged ──Remove()──► Deleted
   (no state)      new Entity()              ▲   │                  │
        │                                    │   │ modify property  │ SaveChanges
        │  Attach() / Update()               │   ▼                  ▼
        └────────────────────────────────► Modified ──SaveChanges──►  (row gone)
                                             │       → UPDATE
                                             └── SaveChanges ──► Unchanged
```

| State | Tracked? | SQL on `SaveChanges()` | How it is produced |
| ----- | -------- | ---------------------- | ------------------ |
| **Added** | ✅ | `INSERT` | `Add`, `AddRange`, a new entity in a graph |
| **Modified** | ✅ | `UPDATE` (only changed columns) | property change on a tracked entity, `Update` |
| **Deleted** | ✅ | `DELETE` | `Remove`, `RemoveRange` |
| **Unchanged** | ✅ | — | result of a query, or `Attach` |
| **Detached** | ❌ | — | `AsNoTracking()`, a plain `new`, or a disposed context |

## How detection works

> [!info] Snapshot vs. proxies
> - **Snapshot tracking** (default): `DetectChanges()` compares every tracked entity with the values captured at load time. It runs automatically before `SaveChanges()` — the `Changed` columns are computed from that diff.
> - **Proxies** (`UseChangeTrackingProxies`): properties are virtual and every setter notifies the tracker immediately — cheaper for very large graphs.

```csharp
// what is on the change tracker right now
var entries = db.ChangeTracker.Entries()
                .Select(e => new { e.Entity.GetType().Name, e.State })
                .ToList();

// ask for a specific view
var modified = db.ChangeTracker.Entries()
                 .Where(e => e.State == EntityState.Modified)
                 .ToList();
```

## Performance notes

> [!tip] `AsNoTracking()` for read-only queries
> Tracking stores two copies of every entity (original + current). Reading 100 000 rows you will never modify costs roughly twice the memory. For read-only endpoints:
>
> ```csharp
> var list = await db.Students.AsNoTracking().ToListAsync();
> ```

| Technique | Effect |
| --------- | ------ |
| `AsNoTracking()` | no snapshot, no identity map — fastest |
| `AsNoTrackingWithIdentityResolution()` | deduplicated but not tracked |
| `QueryTrackingBehavior.NoTracking` globally | default for read-heavy apps |
| `ChangeTracker.Clear()` | detach everything (batch loops) |
| `AutoDetectChangesEnabled = false` | manual `DetectChanges()` only |

> [!warning] The identity map is a trap for long-lived contexts
> A tracked context returns **the same instance** for the same key, and **ignores** fresh data from the database. Re-querying `Id = 1` after another process updated the row gives you the *old* values from memory. That is the real reason `DbContext` should be **scoped** (see [[04 - DbContext Lifetime]]).

---

**Prev:** [[12 - Keys, Views and Hierarchies]] · **Index:** [[00 - Index]] · **Next:** [[14 - Migrations]]

#ef/runtime/change-tracking
