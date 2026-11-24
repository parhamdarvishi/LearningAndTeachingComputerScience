---
title: Infrastructure Layer
chapter: 14
section: Outer Layers
tags:
  - clean-architecture
  - infrastructure-layer
  - persistence
  - messaging
  - identity
created: 2026-11-14
---

> [!abstract] Chapter 14 — Outer Layers
> Everything **technical and replaceable**: databases, identity providers, notification providers, storage services and message queues. This is where the interfaces of the inner layers get an **implementation**.

# 14 — Infrastructure Layer

## What falls into this category

> [!quote] What would fall into this category?
> - **Databases** — PostgreSQL, MongoDB
> - **Identity providers** — Auth0, Keycloak
> - **Notification providers** — e-mail, SMS, push, …
> - **Storage services** — AWS S3, Azure Blob Storage
> - **Message queues** — RabbitMQ

| Category | Examples | Port (declared inside) | Adapter (implemented here) |
| -------- | -------- | ---------------------- | -------------------------- |
| **Persistence** | SQL Server, PostgreSQL, MongoDB | `IOrderRepository`, `IApplicationDbContext` | `OrderRepository`, `ApplicationDbContext` |
| **Identity** | Auth0, Keycloak | `IIdentityService` | `KeycloakIdentityService` |
| **Notifications** | SMTP, Twilio, Firebase | `IEmailSender`, `ISmsSender` | `SmtpEmailSender`, `TwilioSmsSender` |
| **Storage** | AWS S3, Azure Blob | `IFileStorage` | `S3FileStorage` |
| **Messaging** | RabbitMQ, Azure Service Bus | `IEventBus` | `RabbitMqEventBus` |
| **Background work** | hosted services, schedulers | — | `PaymentReminderJob` |

## Project structure

> [!example] The material's folder layout
> ```text
> Infrastructure/
> ├── 📁 BackgroundJobs   ← hosted services, schedulers
> ├── 📁 Services
> │     ├── 📁 Email       ← SMTP / provider adapters
> │     └── 📁 Messaging   ← RabbitMQ, service bus
> ├── 📁 Persistence
> │     ├── 📁 EntityConfigurations  ← IEntityTypeConfiguration<T>
> │     ├── 📁 Migrations            ← EF Core migrations
> │     ├── 📁 Repositories          ← IOrderRepository implementations
> │     └── 📄 ApplicationDbContext.cs
> ```

> [!important] The rule of this layer
> The Infrastructure is the **only** place that knows *how* something is stored, sent or authenticated. Swap PostgreSQL for MongoDB → only this project changes; the Domain and the Application **compile untouched**.

> [!example] An adapter that keeps EF Core out of the core
> ```csharp
> // Infrastructure/Persistence/ApplicationDbContext.cs
> public sealed class ApplicationDbContext : DbContext, IApplicationDbContext
> {
>     public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options) : base(options) { }
>
>     public DbSet<Order> Orders => Set<Order>();
>     public DbSet<Customer> Customers => Set<Customer>();
>
>     protected override void OnModelCreating(ModelBuilder modelBuilder) =>
>         modelBuilder.ApplyConfigurationsFromAssembly(typeof(ApplicationDbContext).Assembly);
> }
>
> // Infrastructure/Services/Email/SmtpEmailSender.cs
> public sealed class SmtpEmailSender : IEmailSender
> {
>     private readonly SmtpClient _client;
>     public SmtpEmailSender(SmtpClient client) => _client = client;
>
>     public Task SendAsync(string to, string subject, string body, CancellationToken ct)
>         => _client.SendMailAsync(to, subject, body, ct);
> }
> ```

> [!warning] The Infrastructure layers that silently become the core
> If the Domain or the Application holds a `IEntityTypeConfiguration<T>`, a `DbContext`-typed property, or an `[Authorize]` attribute, the technology has leaked into the core — the arrow of [[04 - The Dependency Rule]] is broken.

> [!tip] Composition root
> The Infrastructure is registered in the **Presentation** project (`Program.cs`), never inside the core:
> ```csharp
> builder.Services.AddDbContext<ApplicationDbContext>(o => o.UseNpgsql(cs));
> builder.Services.AddScoped<IOrderRepository, OrderRepository>();
> builder.Services.AddScoped<IEmailSender, SmtpEmailSender>();
> ```

> [!info] Related EF Core material
> *[[07 - Configuration in EF]]*, *[[10 - Owned Types and Table Splitting]]*, *[[14 - Migrations]]* and *[[08 - Interceptors]]*.

---

**Prev:** [[13 - Application Contracts]] · **Index:** [[00 - Index]] · **Next:** [[15 - Presentation Layer]]

#clean-architecture/infrastructure
