---
title: لایهٔ Infrastructure
lang: fa
dir: rtl
chapter: 14
section: لایه‌های بیرونی
tags:
  - clean-architecture
  - infrastructure-layer
  - persistence
  - messaging
  - identity
created: 2026-11-14
---

> [!abstract] فصل ۱۴ — لایه‌های بیرونی
> هر چیزی که **فنی و قابل جایگزینی** است: پایگاه‌های داده، identity providerها، notification providerها، storage serviceها و message queueها. اینجا همان جایی است که interfaceهای لایه‌های درونی یک **implementation** می‌گیرند.

# ۱۴ — لایهٔ Infrastructure

## چه چیزی در این دسته می‌افتد

> [!quote] چه چیزی در این دسته می‌افتد؟
> - **پایگاه‌های داده** — PostgreSQL، MongoDB
> - **Identity providerها** — Auth0، Keycloak
> - **Notification providerها** — ایمیل، SMS، push، …
> - **Storage serviceها** — AWS S3، Azure Blob Storage
> - **Message queueها** — RabbitMQ

| دسته | مثال‌ها | Port (داخل اعلام می‌شود) | Adapter (اینجا پیاده‌سازی می‌شود) |
| -------- | -------- | ---------------------- | -------------------------- |
| **Persistence** | SQL Server، PostgreSQL، MongoDB | `IOrderRepository`، `IApplicationDbContext` | `OrderRepository`، `ApplicationDbContext` |
| **Identity** | Auth0، Keycloak | `IIdentityService` | `KeycloakIdentityService` |
| **اعلان‌ها** | SMTP، Twilio، Firebase | `IEmailSender`، `ISmsSender` | `SmtpEmailSender`، `TwilioSmsSender` |
| **Storage** | AWS S3، Azure Blob | `IFileStorage` | `S3FileStorage` |
| **Messaging** | RabbitMQ، Azure Service Bus | `IEventBus` | `RabbitMqEventBus` |
| **کار پس‌زمینه** | hosted serviceها، schedulerها | — | `PaymentReminderJob` |

## ساختار پروژه

> [!example] چیدمان پوشه‌های منبع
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

> [!important] قاعدهٔ این لایه
> Infrastructure **تنها** جایی است که می‌داند چیزی *چطور* ذخیره، ارسال یا احراز هویت می‌شود. PostgreSQL را با MongoDB عوض کنید → فقط این پروژه تغییر می‌کند؛ Domain و Application **دست‌نخورده کامپایل می‌شوند**.

> [!example] یک adapter که EF Core را از هسته بیرون نگه می‌دارد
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

> [!warning] لایه‌های Infrastructure که بی‌صدا به هسته تبدیل می‌شوند
> اگر Domain یا Application یک `IEntityTypeConfiguration<T>`، یک property از نوع `DbContext`، یا یک attribute `[Authorize]` نگه دارد، فناوری به هسته نشت کرده — فلش [[04 - The Dependency Rule]] شکسته است.

> [!tip] Composition root
> Infrastructure در پروژهٔ **Presentation** (`Program.cs`) ثبت می‌شود، هرگز درون هسته:
> ```csharp
> builder.Services.AddDbContext<ApplicationDbContext>(o => o.UseNpgsql(cs));
> builder.Services.AddScoped<IOrderRepository, OrderRepository>();
> builder.Services.AddScoped<IEmailSender, SmtpEmailSender>();
> ```

> [!info] مطالب مرتبط EF Core
> *[[07 - Configuration in EF]]*، *[[10 - Owned Types and Table Splitting]]*، *[[14 - Migrations]]* و *[[08 - Interceptors]]*.

---

**قبلی:** [[13 - Application Contracts]] · **فهرست:** [[00 - Index]] · **بعدی:** [[15 - Presentation Layer]]

#clean-architecture/infrastructure
