---
title: Create First App With EF
chapter: 3
section: Getting Started
tags:
  - entity-framework
  - ef-core
  - dbcontext
  - getting-started
created: 2026-11-14
---

> [!abstract] Chapter 03 — Getting Started
> The first EF Core application, end to end: how a LINQ query becomes SQL, the **Console** and **Web API** step-by-step recipes, and the two types every app needs — **`DbContext`** and **`DbSet<TEntity>`**.

# 03 — Create First App With EF

## How EF Core executes a query

> [!quote] From the source
> EF Core **translates LINQ-to-entities queries to SQL** and **executes them**; it **tracks changes** to the entities and **saves those changes** to the database.

```text
   ┌────────────┐   translate   ┌────────────┐   execute   ┌────────────┐
   │  LINQ query│──────────────►│    SQL     │────────────►│  Database  │
   │ (entities) │◄──────────────│  (raw)     │◄────────────│            │
   └────────────┘   materialize └────────────┘   rows      └────────────┘
         ▲                                                       │
         │                     track changes                     │
         └──────────────── SaveChanges() ◄──────────────────────┘
```

> [!info] Inside the pipeline
> 1. The LINQ query is processed by **EF**.
> 2. EF decides which parts are evaluated **in the database** and which in **memory**.
> 3. The query is translated to the **provider-specific** query language (`SELECT …` for SQL Server).
> 4. A query is sent to the database and the **result set is returned**.
> 5. The provider **materializes** the rows into entities — ready to be used by your code.

## Step by step — Console application

> [!example] Console app (verbatim steps)
> 1. Create a console app project → `dotnet new console`
> 2. Install → `dotnet add package Microsoft.EntityFrameworkCore.SqlServer` *(the SQL commands)*
> 3. Install → `dotnet add package Microsoft.EntityFrameworkCore.Tools` *(the tooling)*
> 4. Create your models (**entities**)
> 5. Create your custom `DbContext` and inherit it from the `DbContext` class
> 6. Add `DbSet`s
> 7. Add the `OnConfiguring` override:
>    `protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder) { }`
> 8. Add a migration → `dotnet ef migrations add CreateDatabase`
> 9. Update the database → `dotnet ef database update`

```csharp
// 1-2: dotnet new console
//      dotnet add package Microsoft.EntityFrameworkCore.SqlServer
//      dotnet add package Microsoft.EntityFrameworkCore.Tools

// 4. the entity
public class Student
{
    public int Id { get; set; }              // convention: PK
    public string Name { get; set; } = "";
    public int Grade { get; set; }
}

// 5-7. the context
public class AppDbContext : DbContext
{
    public DbSet<Student> Students { get; set; }   // 6. DbSet

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlServer(
            "Server=.;Database=SchoolDb;Trusted_Connection=True;TrustServerCertificate=True");
    }
}

// usage
using var db = new AppDbContext();
db.Students.Add(new Student { Name = "Sara", Grade = 3 });
db.SaveChanges();                                  // 9. INSERT into Students
```

```powershell
dotnet ef migrations add CreateDatabase
dotnet ef database update
```

## Step by step — Web API

> [!example] Web API (verbatim steps)
> 1. Create a web app project
> 2. Install → `dotnet add package Microsoft.EntityFrameworkCore.SqlServer`
> 3. Install → `dotnet add package Microsoft.EntityFrameworkCore.Tools`
> 4. Create your models
> 5. Create your custom `DbContext` and inherit it from the `DbContext` class
> 6. Add `DbSet`s
> 7. Add `OnConfiguring` (or register the context in `Program.cs` — preferred)
> 8. Add a migration → `dotnet ef migrations add CreateDatabase`
> 9. Update the database → `dotnet ef database update`

> [!tip] In a Web API, do not hard-code the connection string
> Register the context through the IoC container instead of `OnConfiguring`, so the options arrive from `appsettings.json`:
>
> ```csharp
> builder.Services.AddDbContext<AppDbContext>(options =>
>     options.UseSqlServer(builder.Configuration.GetConnectionString("Default")));
> ```
>
> That constructor-based setup is what makes testing and [[04 - DbContext Lifetime]] possible.

| Step | Console app | Web API |
| ---- | ----------- | ------- |
| Template | `dotnet new console` | `dotnet new webapi` |
| Configure the context | `OnConfiguring` | `AddDbContext` in `Program.cs` |
| Lifetime | you `new` it | **scoped**, per request |
| Migrations | identical | identical |

## DbContext

> [!quote] From the source
> An instance of `DbContext` represents a **session with the database**, which can be used to **query** and **save** instances of your entities. `DbContext` is a **combination of the Unit Of Work and Repository patterns**.

Its responsibilities, exactly as listed in the source:

| # | Responsibility | Meaning |
| :-: | -------------- | ------- |
| 1 | **Manage the database connection** | opens / closes the connection |
| 2 | **Configure model & relationships** | `OnModelCreating`, conventions, Fluent API |
| 3 | **Query the database** | LINQ against `DbSet`s |
| 4 | **Save data to the database** | `SaveChanges()` / `SaveChangesAsync()` |
| 5 | **Configure change tracking** | knows what was added, changed, deleted |
| 6 | **Caching** | identity map — one instance per key |
| 7 | **Transaction management** | one transaction per `SaveChanges()` |

> [!info] Unit of Work + Repository
> The **Repository** part is `DbSet<T>` — a collection you can query. The **Unit of Work** part is the context itself: it keeps every change in memory and commits them **atomically** in one `SaveChanges()`.

## DbSet&lt;TEntity&gt;

> [!quote] From the source
> We can turn domain classes into entities by specifying them as **`DbSet<TEntity>`** type properties. This allows Entity Framework to **track their changes** and perform **CRUD** operations accordingly. LINQ queries against a `DbSet<TEntity>` are **translated into queries against the database**.

```csharp
public class AppDbContext : DbContext
{
    public DbSet<Student> Students { get; set; }     // table Students
    public DbSet<Grade>   Grades   { get; set; }     // table Grades
}
```

## Database schema — two ways to create it

> [!example] From the source
> 1. Using the **`EnsureCreated()`** method — creates the schema once, no history, no upgrades.
> 2. Using the **Migration API** — versioned, incremental, the production choice.

| | `EnsureCreated()` | Migrations |
| --- | --- | --- |
| Creates the schema | ✅ | ✅ |
| Tracks versions | ❌ | ✅ |
| Can apply changes later | ❌ | ✅ |
| Suitable for production | ❌ | ✅ |
| Suitable for a quick test | ✅ | — |

---

**Prev:** [[02 - Databases and SQL]] · **Index:** [[00 - Index]] · **Next:** [[04 - DbContext Lifetime]]

#ef/getting-started/dbcontext
