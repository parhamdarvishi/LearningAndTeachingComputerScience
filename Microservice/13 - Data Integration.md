---
title: Data Integration
chapter: 13
section: Building the Service
tags:
  - microservices
  - data
  - patterns
created: 2026-11-15
---

> [!abstract] Chapter 13 — Building the Service
> A service is only as independent as its **data**. Two integration paths matter: the **ORM for its own relational store**, and the **message broker for everyone else's data**.

# 13 — Data Integration

## Database integration with EF Core

> [!info] Database integration with EF Core
> **ORM for relational databases** with **migrations** and **LINQ** support.

| Capability | Why a microservice needs it |
| ---------- | --------------------------- |
| **ORM mapping** | Entities stay in the domain; SQL stays in the infrastructure |
| **Migrations** | The schema evolves **with the service**, deployed by the same pipeline — no DBA window, no manual fiddling ([[09 - System Stability Factors]]) |
| **LINQ** | Type-checked queries that survive refactoring, instead of strings that break at run time |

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
> Each service owns its schema and its data. Other services never read your tables — they call your **API** or subscribe to your **events**. A shared database is the fastest way to rebuild a monolith with extra network hops.

## Message queue integration

> [!info] Message queue integration
> **Publish / consume messages** via **RabbitMQ**, **Kafka**, **Azure Service Bus**, etc.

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

| Aspect | Synchronous (EF Core + HTTP) | Asynchronous (message broker) |
| ------ | ---------------------------- | ----------------------------- |
| Shape | Request / response | Publish / subscribe |
| Coupling | Caller knows the callee | Publisher knows only the event |
| Failure | Caller waits (and can cascade) | Broker absorbs the backlog |
| Consistency | Immediate (in its own store) | **Eventually** consistent |
| Duplicates | Rare, but retries happen | **At-least-once** — consumers must be idempotent |
| Ordering | Per request | Only per partition / queue, if configured |

> [!warning] The outbox problem
> Writing to the database **and** publishing to the broker are two systems: one can succeed while the other fails. The standard fix is the **transactional outbox** — commit the event to a table in the same transaction, then publish from there with a background worker.

> [!tip] Database patterns worth naming
> - **Database per Service** — the default; the boundary that makes independent deployment real.
> - **Shared Database** — an anti-pattern for microservices: it couples every schema change to every consumer.
> - **Event Sourcing** — persist the **sequence of events** as the source of truth and derive state by replaying them; powerful for audit and temporal queries, expensive in complexity and in schema evolution.
> - **Saga** — a long-running business transaction spread over several services, compensated step by step instead of being one ACID transaction.

---

**Prev:** [[12 - Web API Service Concerns]] · **Index:** [[00 - Index]] · **Next:** [[14 - Monolithic vs Microservice Deployment]]

#microservices/data
