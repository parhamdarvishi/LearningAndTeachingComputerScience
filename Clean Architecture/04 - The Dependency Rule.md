---
title: The Dependency Rule
chapter: 4
section: Foundations
tags:
  - clean-architecture
  - dependency-rule
  - project-references
  - layers
created: 2026-11-14
---

> [!abstract] Chapter 4 — Foundations
> **Reference each layer, always inward.** Domain is an independent project, Application depends on Domain, Infrastructure depends on Application and Domain, and the Web API depends on Infrastructure and Application.

# 4 — The Dependency Rule

## Reference each layer

> [!important] The four reference rules
> - **Domain should be an independent project.**
> - **Application should depend on Domain.**
> - **Infrastructure should depend on Application and Domain.**
> - **WebApi should depend on Infrastructure and Application.**

```text
   WebApi ──────► Infrastructure ──┐
     │                              ├──► Domain   (independent: references ◄nothing►)
     └──────────────────────────────┴──► Application
```

| Project | References | Must **never** reference |
| ------- | ---------- | ------------------------ |
| **Domain** | — (nothing) | Application, Infrastructure, WebApi, EF Core |
| **Application** | Domain | Infrastructure, WebApi |
| **Infrastructure** | Application, Domain | WebApi |
| **WebApi** | Application, Infrastructure | — (it is the outer edge) |

## Why the arrows must point inwards

> [!info] The mechanics
> - The **Domain** holds the business rules and must be **testable and stable**, so it depends on nothing.
> - The **Application** orchestrates the Domain, so it needs it — and nothing else.
> - The **Infrastructure** *implements* the interfaces declared by the inner layers (repositories, e-mail senders, message publishers), so it sees both.
> - The **WebApi** wires everything together: it registers the Infrastructure implementations behind the Application interfaces and exposes the endpoints.

> [!warning] The leak
> The moment `Domain` or `Application` adds a `using Microsoft.EntityFrameworkCore;`, an ASP.NET attribute, or a reference to `Infrastructure`, the arrow flips. The folder names still say "Clean", but the architecture is not.

> [!example] What the boundary looks like in code
> ```csharp
> // Application — declares the port (does not know who implements it)
> public interface IOrderRepository
> {
>     Task<Order?> GetAsync(Guid id, CancellationToken ct);
>     Task AddAsync(Order order, CancellationToken ct);
> }
>
> // Infrastructure — implements it with EF Core
> public sealed class OrderRepository : IOrderRepository
> {
>     private readonly ApplicationDbContext _db;
>     public OrderRepository(ApplicationDbContext db) => _db = db;
>
>     public Task<Order?> GetAsync(Guid id, CancellationToken ct) =>
>         _db.Orders.FirstOrDefaultAsync(o => o.Id == id, ct);
>
>     public async Task AddAsync(Order order, CancellationToken ct)
>     {
>         await _db.Orders.AddAsync(order, ct);
>     }
> }
>
> // WebApi — the composition root
> builder.Services.AddScoped<IOrderRepository, OrderRepository>();
> ```

> [!tip] The compile test
> Delete the `Infrastructure` and `WebApi` projects and try to build `Domain` + `Application`. If they still compile, the dependency rule is respected — the same idea as *[[37 - Value Objects in Clean Architecture]]* in the DDD folder.

> [!info] Next
> The innermost project — what lives in it: [[05 - Domain Layer]].

---

**Prev:** [[03 - Advantages and Disadvantages]] · **Index:** [[00 - Index]] · **Next:** [[05 - Domain Layer]]

#clean-architecture/dependency-rule
