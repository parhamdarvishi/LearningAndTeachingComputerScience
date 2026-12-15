# Data Ownership and EF Core

A Modular Monolith may use one physical database while keeping data ownership separated by module.

The important principle is:

> Each module owns and controls its data. Other modules should use its public contracts instead of directly reading or writing its tables.

## Separate DbContext per module

In Entity Framework Core, each module can define its own `DbContext`.

```csharp
public sealed class AppointmentDbContext : DbContext
{
    public AppointmentDbContext(
        DbContextOptions<AppointmentDbContext> options)
        : base(options)
    {
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.HasDefaultSchema("appointments");
    }
}
```

Doctor Management can have its own context and schema:

```csharp
protected override void OnModelCreating(ModelBuilder modelBuilder)
{
    modelBuilder.HasDefaultSchema("doctors");
}
```

## Important distinctions

- Separate `DbContext` types do not automatically create separate physical databases.
- Separate schemas provide logical organization and can help clarify ownership.
- A schema alone does not enforce module boundaries. Code-level access rules must also be respected.
- Avoid cross-module joins and direct table access that couple modules to each others persistence models.

## Transactions

Modules in one process and one relational database may sometimes participate in a shared database transaction. However, sharing transactions too freely can create tight coupling.

Prefer clear ownership and explicit application workflows. If a business process spans modules, decide deliberately how consistency and failure handling should work.
