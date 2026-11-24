---
title: Golden Rules
chapter: 11
section: Aggregates
tags:
  - clean-architecture
  - aggregate
  - rules
  - best-practices
created: 2026-11-14
---

> [!abstract] Chapter 11 — Aggregates
> The **golden seven** — the rules that keep aggregates correct, small and cheap to change.

# 11 — Golden Rules

## Key rules (the "golden seven")

> [!important] The golden seven
> - **One root**; all external access goes through it.
> - **Transaction = one aggregate** (avoid multi-aggregate transactions).
> - **Protect invariants** inside the boundary.
> - **Small is beautiful**: keep aggregates as small as possible to reduce locking and contention.
> - **References**: only store **IDs** to other aggregates (no object graphs).
> - **Repositories** per aggregate root (not per entity).
> - Cross-aggregate operations use **domain events** / **sagas / process managers** (eventual consistency).

## Rule by rule

| # | Rule | In Clean Architecture | Typical symptom when broken |
| :-: | ---- | --------------------- | --------------------------- |
| 1 | **One root** | Only the root is public; inner entities are `internal`/private | A controller modifies an `OrderLine` directly |
| 2 | **Transaction = one aggregate** | One `SaveChangesAsync` per aggregate | `Order` + `Customer` saved in one transaction |
| 3 | **Protect invariants** | Rules enforced in the root's methods, not in a service | An invalid order exists in the database |
| 4 | **Small is beautiful** | Split big clusters; keep the write unit small | Long locks, deadlocks, timeouts |
| 5 | **References by Id** | `CustomerId`, `ProductId` — value objects over `Guid` | Navigation properties across aggregates |
| 6 | **Repository per root** | `IOrderRepository`, `ICustomerRepository` | `IOrderLineRepository` |
| 7 | **Events for cross-aggregate work** | Domain events handled by the Infrastructure | A "god" service that updates five aggregates |

> [!example] References by Id, not by object
> ```csharp
> // ✅ Order knows the customer only by Id
> public sealed class Order
> {
>     public CustomerId CustomerId { get; private set; }
> }
>
> // ❌ This drags a second aggregate into the Order aggregate's boundary
> public sealed class Order
> {
>     public Customer Customer { get; private set; } = default!;
> }
> ```

> [!warning] Multi-aggregate transactions
> When two aggregates must change together *eventually*, raise a **domain event** on the first root and handle it in a handler (or a saga / process manager). The consistency becomes **eventual**, which is the price of a **small** transaction — in exchange you gain throughput and avoid distributed locks.

> [!tip] The design checklist
> 1. Can I name **one** root and one `Id`?
> 2. Does every rule of this cluster live **inside** that root?
> 3. Does the aggregate hold **any other aggregate by object reference**? → replace it with an `Id`.
> 4. Is the transaction **one** aggregate?
> 5. Is there **one** repository for it — and no repository for the inner entities?

> [!info] Related DDD material
> *[[41 - Golden Rules]]* and *[[42 - Domain Events]]*.

---

**Prev:** [[10 - Why Aggregates]] · **Index:** [[00 - Index]] · **Next:** [[12 - Application Layer]]

#clean-architecture/aggregates
