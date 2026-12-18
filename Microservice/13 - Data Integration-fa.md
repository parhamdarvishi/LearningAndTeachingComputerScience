---
title: Data Integration
lang: fa
dir: rtl
chapter: 13
section: ساختن سرویس
tags:
  - microservices
  - data
  - patterns
created: 2026-11-15
---

> [!abstract] فصل ۱۳ — ساختن سرویس
> یک سرویس فقط به همان اندازهٔ **دادهٔ** خودش مستقل است. دو مسیر integration مهم هستند: **ORM برای مخزن relational خودش**، و **message broker برای دادهٔ بقیه**.

# ۱۳ — Data Integration

## Database integration با EF Core

> [!info] Database integration با EF Core
> **ORM برای دیتابیس‌های relational** با پشتیبانی از **migrations** و **LINQ**.

| قابلیت | چرا یک microservice به آن نیاز دارد |
| ---------- | --------------------------- |
| **ORM mapping** | entityها در domain می‌مانند؛ SQL در infrastructure می‌ماند |
| **Migrations** | schema **همراه با سرویس** تکامل می‌یابد، با همان pipeline مستقر می‌شود — بدون پنجرهٔ DBA، بدون fiddling دستی ([[09 - System Stability Factors]]) |
| **LINQ** | queryهای type-checked که از refactoring جان سالم به در می‌برند، به‌جای رشته‌هایی که در time اجرا می‌شکنند |

```csharp
// OrderService: its schema, its migrations, its database
public sealed class OrderDbContext(DbContextOptions<OrderDbContext> options) : DbContext(options)
{
    public DbSet<Order> Orders => Set<Order>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
        => modelBuilder.ApplyConfigurationsFromAssembly(typeof(OrderDbContext).Assembly);
}
```

> [!important] Database per Service
> هر سرویس مالک schema و دادهٔ خودش است. سرویس‌های دیگر هرگز جدول‌های شما را نمی‌خوانند — **API** شما را صدا می‌زنند یا به **event**های شما subscribe می‌کنند. دیتابیس مشترک سریع‌ترین راه برای بازسازی یک monolith با چند hop شبکه‌ای اضافه است.

## Message queue integration

> [!info] Message queue integration
> **انتشار / مصرف messageها** از طریق **RabbitMQ**، **Kafka**، **Azure Service Bus**، و غیره.

```text
   ┌──────────────┐   publish OrderPlaced    ┌───────────────────┐
   │ OrderService │ ────────────────────────►│  Broker           │
   │ (owns orders)│                          │  RabbitMQ / Kafka │
   └──────────────┘                          │  Service Bus      │
                                             └─────────┬─────────┘
   ┌──────────────────┐     subscribe                  │
   │ NotificationSvc  │ ◄──────────────────────────────┘
   │ BillingSvc       │ ◄─── each has its own consumer group
   └──────────────────┘
```

| جنبه | هم‌گام (EF Core + HTTP) | ناهم‌گام (message broker) |
| ------ | ---------------------------- | ----------------------------- |
| شکل | request / response | publish / subscribe |
| جفت‌شدگی | caller، callee را می‌شناسد | publisher فقط event را می‌شناسد |
| خرابی | caller منتظر می‌ماند (و می‌تواند cascade کند) | broker انباشت را جذب می‌کند |
| Consistency | فوری (در مخزن خودش) | **در نهایت** consistent |
| تکراری‌ها | نادر، اما retry رخ می‌دهد | **At-least-once** — consumerها باید idempotent باشند |
| ترتیب | به ازای هر request | فقط به ازای partition / queue، اگر پیکربندی شده باشد |

> [!warning] مسئلهٔ outbox
> نوشتن در دیتابیس **و** انتشار به broker دو سیستم هستند: یکی می‌تواند موفق شود در حالی که دیگری شکست می‌خورد. راه‌حل استاندارد **transactional outbox** است — event را در یک جدول در همان تراکنش کامیت کنید، سپس با یک worker پس‌زمینه‌ای از آن‌جا منتشر کنید.

> [!tip] database patternهایی که ارزش نام‌بردن دارند
> - **Database per Service** — پیش‌فرض؛ همان مرزی که استقرار مستقل را واقعی می‌کند.
> - **Shared Database** — یک anti-pattern برای microservices: هر تغییر schema را به هر consumer گره می‌زند.
> - **Event Sourcing** — **توالی eventها** را به‌عنوان منبع حقیقت ذخیره کنید و state را با بازپخش آن‌ها استخراج کنید؛ قدرتمند برای audit و queryهای زمانی، گران در پیچیدگی و تکامل schema.
> - **Saga** — یک business transaction طولانی‌مدت که روی چند سرویس پخش شده، گام‌به‌گام با compensation جبران می‌شود به‌جای اینکه یک تراکنش ACID باشد.

---

**قبلی:** [[12 - Web API Service Concerns]] · **فهرست:** [[00 - Index]] · **بعدی:** [[14 - Monolithic vs Microservice Deployment]]

#microservices/data
