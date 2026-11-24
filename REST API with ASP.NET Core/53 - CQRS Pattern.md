---
title: CQRS Pattern
chapter: 53
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - cqrs
  - architecture
created: 2026-11-14
---

> [!abstract] Chapter 53 — Architecture
> **CQRS** — separating the write model from the read model.

# 53 — CQRS Pattern

## Definition

> **CQRS** stands for **Command and Query Responsibility Segregation** and is used to **separate reads (queries) and writes (commands)**.

```text
                 ┌──────────────┐
   Commands ────►│ Write model  │────► Write DB (normalized, invariants)
   (POST/PUT)    └──────────────┘
                 ┌──────────────┐
   Queries  ────►│ Read model   │────► Read DB / projection (denormalized)
   (GET)         └──────────────┘
```

## Command vs Query

| Aspect | Command | Query |
| ------ | ------- | ----- |
| Verb | `POST` `PUT` `PATCH` `DELETE` | `GET` |
| Intent | Change state | Return data |
| Returns | `201`, `204`, an id, or `Result` | The DTO/projection |
| Side effects | ✅ Yes | ❌ None (idempotent) |
| Validation | Business invariants | Filters / paging |

## Benefits

| Benefit | Explanation |
| ------- | ----------- |
| **Focused models** | The write model enforces invariants; the read model optimizes queries |
| **Scalability** | Read and write stores can scale independently |
| **Simpler handlers** | One class per use case instead of a god-service |
| **Testability** | Each handler has one reason to change |

## Costs

> [!warning] CQRS is not free
> - More classes and more indirection
> - Eventual consistency if separate stores are used
> - Duplication between read and write DTOs
> For small CRUD APIs, plain services are usually better. Apply CQRS **per bounded context**, not everywhere.

> [!example] The "lite" form
> You do not need two databases to benefit. Simply split services:
> ```csharp
> public interface IProductQueries { Task<ProductDto?> GetAsync(int id, CancellationToken ct); }
> public interface IProductCommands { Task<int> CreateAsync(CreateProductDto dto, CancellationToken ct); }
> ```

---

**Prev:** [[52 - Problem Details]] · **Next:** [[54 - MediatR]] · **Related:** [[85 - Anemic vs Rich Domain Model]]

#rest-api/cqrs
