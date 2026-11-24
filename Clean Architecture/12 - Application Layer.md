---
title: Application Layer
chapter: 12
section: Application Layer
tags:
  - clean-architecture
  - application-layer
  - use-cases
  - cqrs
  - mediator
created: 2026-11-14
---

> [!abstract] Chapter 12 — Application Layer
> The layer **right above the Domain**: the **orchestrator**. It holds the most important **use cases** of the application, stays thin, and never contains business rules.

# 12 — Application Layer

## Definition

> [!quote] Application Layer
> The Application layer sits right **above** the Domain layer. It acts as an **orchestrator** for the Domain layer, containing the most important **use cases** in your application.

```text
        ┌───────────────────────────────────────────────┐
        │  Presentation                                 │
        ├───────────────────────────────────────────────┤
        │  Application   ◄── use cases, orchestration    │  ← this chapter
        │      depends ▼                                 │
        ├───────────────────────────────────────────────┤
        │  Domain        (the rules this layer drives)   │
        └───────────────────────────────────────────────┘
```

## Project structure

> [!example] The material's folder layout
> ```text
> Application/
> ├── 📁 Abstractions   ← interfaces the outer layers implement
> │     ├── 📁 Data          (DbContext / unit of work / clock)
> │     ├── 📁 Email
> │     └── 📁 Messaging
> ├── 📁 Behaviors      ← pipeline behaviours (validation, logging, transactions)
> ├── 📁 Contracts      ← request / response contracts  (see ch. 13)
> └── 📁 Entity         ← one folder per use-case group
>       ├── 📁 Entity1
>       │     ├── 📁 Commands
>       │     ├── 📁 Events
>       │     └── 📁 Queries
>       └── 📁 Entity2
>             ├── 📁 Commands
>             ├── 📁 Events
>             └── 📁 Queries
> ```

| Folder | Purpose | Example |
| ------ | ------- | ------- |
| `Abstractions/Data` | Ports to persistence | `IApplicationDbContext`, `IUnitOfWork` |
| `Abstractions/Email` | Port to e-mail | `IEmailSender` |
| `Abstractions/Messaging` | Port to a broker | `IEventBus`, `IOutbox` |
| `Behaviors` | Cross-cutting steps of the pipeline | `ValidationBehavior<TRequest,TResponse>` |
| `Contracts` | The **public** request/response shapes | `CreateOrderRequest` → [[13 - Application Contracts]] |
| `<Entity>/Commands` | State-changing use cases | `CreateOrderCommand` |
| `<Entity>/Queries` | Read-only use cases | `GetOrderByIdQuery` |
| `<Entity>/Events` | Reactions to domain / integration events | `OrderPaidEventHandler` |

## A use case

> [!example] Thin orchestration — no business rules
> ```csharp
> // Application/Orders/Commands/CreateOrder/CreateOrderCommandHandler.cs
> public sealed class CreateOrderCommandHandler : IRequestHandler<CreateOrderCommand, Guid>
> {
>     private readonly IApplicationDbContext _db;
>     private readonly IOrderRepository _orders;
>
>     public CreateOrderCommandHandler(IApplicationDbContext db, IOrderRepository orders)
>     {
>         _db = db;
>         _orders = orders;
>     }
>
>     public async Task<Guid> Handle(CreateOrderCommand request, CancellationToken ct)
>     {
>         // 1. build the aggregate — the RULES are inside Order
>         var order = Order.Place(new CustomerId(request.CustomerId), new Money(request.Total, request.Currency));
>
>         foreach (var line in request.Lines)
>             order.AddLine(new ProductId(line.ProductId), new Money(line.Price, request.Currency), line.Quantity);
>
>         // 2. persist
>         await _orders.AddAsync(order, ct);
>         await _db.SaveChangesAsync(ct);
>
>         // 3. answer
>         return order.Id;
>     }
> }
> ```

> [!important] Keep it thin
> The Application layer **does not contain business rules or knowledge** — it only **coordinates tasks** and **delegates work** to the Domain objects. It has **no state that reflects the business situation**; it may only hold **state about the progress of a task**.

> [!warning] The leak to watch for
> An `if` that encodes a business rule (`if (order.Total > 10_000) giveDiscount()`) inside a handler belongs in the **Domain**. If the rule would still be true in a different application of the same business, it is a **Domain** rule.

> [!info] Next
> Why a separate `Contracts` project exists at all: [[13 - Application Contracts]].

---

**Prev:** [[11 - Golden Rules]] · **Index:** [[00 - Index]] · **Next:** [[13 - Application Contracts]]

#clean-architecture/application-layer
