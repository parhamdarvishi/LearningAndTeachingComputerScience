---
title: DbContext Lifetime
chapter: 4
section: Getting Started
tags:
  - entity-framework
  - ef-core
  - dbcontext
  - lifetime
  - dependency-injection
created: 2026-11-14
---

> [!abstract] Chapter 04 — Getting Started
> A `DbContext` is **not thread-safe** and holds state, so its lifetime decides the correctness of your app. By default it is **scoped** — one instance per HTTP request — and it must never be captured by a longer-lived service.

# 04 — DbContext Lifetime

## The rule

> [!quote] From the source
> By default, Entity Framework contexts are added to the service container using the **scoped lifetime**, because **web app database operations are normally scoped to the client request**. To use a different lifetime, specify the lifetime by using an **`AddDbContext` overload**. **Services of a given lifetime should not use a database context with a lifetime that's shorter than the service's lifetime.**

```text
   HTTP request ───────────────────────────────────────────►
        │
        ├── Controller ──────► AppDbContext  (scoped — created here)
        ├── Service A  ──────► AppDbContext  (same instance)
        └── Service B  ──────► AppDbContext  (same instance)
        │
        └── request ends ────► context disposed
```

## Why scoped

| Lifetime | When it is created | Safe for `DbContext`? | Use case |
| -------- | ------------------ | --------------------- | -------- |
| **Transient** | every injection | ✅ but wasteful | short-lived, isolated units of work |
| **Scoped** | once per request / scope | ✅ **default** | web apps, minimal APIs |
| **Singleton** | once per application | ❌ **never** | — |

> [!danger] A singleton service must not capture a scoped context
> A singleton lives for the whole application while the context lives for one request, so the singleton would keep a **disposed** context alive and share it across threads. That produces:
>
> - `ObjectDisposedException: Cannot access a disposed context instance`
> - `InvalidOperationException: A second operation was started on this context instance`
> - identity-map leaks: cached entities from request #1 served to request #100
>
> The fix is `IServiceScopeFactory` / `IDbContextFactory<T>` — create a **fresh** context per unit of work.

## Registering the context

> [!example] The three ways to hand options to a context
> 1. **`OnConfiguring`** — the context configures itself (fine for console apps, bad for tests).
> 2. **Constructor injection** — `public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)`.
> 3. **In the IoC container** — `builder.Services.AddDbContext<AppDbContext>(…)`.

```csharp
// 2. constructor overload
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }
}

// 3. registration (+ optional explicit lifetime)
builder.Services.AddDbContext<AppDbContext>(
    options => options.UseSqlServer(builder.Configuration.GetConnectionString("Default")));

builder.Services.AddDbContext<AppDbContext>(
    options => options.UseSqlServer(connectionString),
    contextLifetime: ServiceLifetime.Scoped,        // this *is* the default
    optionsLifetime: ServiceLifetime.Singleton);    // options may live longer
```

> [!tip] Background jobs need a factory
> For a singleton (`BackgroundService`, `Quartz` job) use **`AddDbContextFactory<T>`** and create one context per iteration:
>
> ```csharp
> builder.Services.AddDbContextFactory<AppDbContext>(o => o.UseSqlServer(cs));
>
> public class Worker(IDbContextFactory<AppDbContext> factory) : BackgroundService
> {
>     protected override async Task ExecuteAsync(CancellationToken ct)
>     {
>         await using var db = await factory.CreateDbContextAsync(ct);
>         // … one unit of work …
>     }
> }
> ```

## When are queries executed?

> [!quote] From the source
> A LINQ query is **not** executed when you write it — it is executed when you **enumerate** it:
> - when **iterating** the results in a `for`/`foreach` loop, or
> - when using an operator such as **`ToList`, `ToArray`, `Single`, `Count`**, or the equivalent **async** overloads.

```csharp
var query = db.Students.Where(s => s.Grade > 2);   // nothing sent yet (deferred)

foreach (var s in query) { }                         // ← SQL executes here
var list  = query.ToList();                          // ← or here
var count = await query.CountAsync();                // ← or here
```

> [!warning] The classic bug
> If the context is disposed before enumeration, the deferred query throws `ObjectDisposedException`. Always materialise (`ToList()`) **inside** the scope that owns the context.

---

**Prev:** [[03 - Create First App With EF]] · **Index:** [[00 - Index]] · **Next:** [[05 - Saving Data]]

#ef/getting-started/lifetime
