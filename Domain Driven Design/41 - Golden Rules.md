---
title: Golden Rules
chapter: 41
section: Aggregates
tags:
  - ddd
  - aggregate
  - rules
  - best-practices
created: 2026-11-14
---

> [!abstract] Chapter 41 — Aggregates
> The **golden seven** — the rules that keep aggregates correct, small and cheap to change.

# 41 — Golden Rules

## The golden seven

> [!important] Key rules
> 1. **One root** — all external access goes through it.
> 2. **Transaction = one aggregate** — avoid multi-aggregate transactions.
> 3. **Protect invariants** inside the boundary.
> 4. **Small is beautiful** — keep aggregates as small as possible, to reduce locking and contention.
> 5. **References** — only store **IDs** to other aggregates (no object graphs).
> 6. **Repositories** per aggregate root (not per entity).
> 7. Cross-aggregate operations use **domain events** / **sagas / process managers** (eventual consistency).

## Rule by rule

### 1. One root

| ✅ | ❌ |
| -- | -- |
| `order.AddLine(product, 2)` | `order.Lines.Add(new OrderLine(...))` |
| `order.Confirm()` | `order.Status = OrderStatus.Confirmed` |

> [!info] Why
> The root is the only place where invariants can be enforced. Any other entry point is a hole.

### 2. Transaction = one aggregate

| ✅ | ❌ |
| -- | -- |
| Save `Order` inside a transaction; publish `OrderConfirmed` afterwards | `SaveChanges()` on `Order`, `Customer` and `Stock` in one transaction |

> [!warning] What to do instead
> Use a **domain event** + a handler on the second aggregate, or a **saga / process manager** for a longer flow. The result is **eventual consistency** — declared, not accidental.

### 3. Protect invariants inside the boundary

```csharp
public void Confirm()
{
    if (_lines.Count == 0)              throw new DomainException("Empty order.");
    if (ShippingAddress is null)        throw new DomainException("No shipping address.");
    if (Status != OrderStatus.Draft)    throw new DomainException("Already confirmed.");

    Status = OrderStatus.Confirmed;
    AddDomainEvent(new OrderConfirmed(Id));
}
```

### 4. Small is beautiful

| Symptom of a too-large aggregate | Effect |
| -------------------------------- | ------ |
| Loading 10 000 children to change one | Slow reads |
| Two users editing unrelated parts conflict | Lock contention |
| Every query needs `Include(...)` around the world | Coupling |

> [!tip] The design question
> *"Must this rule hold **immediately**, or is it enough that it holds **eventually**?"* Only immediate rules belong inside the aggregate.

### 5. References by Id

| ✅ | ❌ |
| -- | -- |
| `OrderLine { ProductId ProductId; int Quantity; }` | `OrderLine { Product Product; }` |
| `Shipment { WarehouseId WarehouseId; }` | `Shipment { Warehouse Warehouse; }` |

> [!danger] The graph trap
> An object graph across aggregates turns three small aggregates into **one huge implicit aggregate** — with one transaction, one lock and one team.

### 6. One repository per aggregate root

| ✅ | ❌ |
| -- | -- |
| `IOrderRepository` | `IOrderLineRepository` |
| `ICustomerRepository` | `IAddressRepository` (it is a Value Object — [[36 - Storing Value Objects in DB]]) |

### 7. Events, sagas, process managers

| Tool | Use |
| ---- | --- |
| **Domain event** | Something happened inside my context |
| **Integration event** | Something happened that another context needs |
| **Saga / process manager** | A long-running flow that coordinates several aggregates over time |

> [!info] Related
> - Why these rules exist: [[39 - Why Aggregates]]
> - The three communication cases: [[40 - Communication between Aggregates]]
> - The events themselves: [[42 - Domain Events]]

---

**Prev:** [[40 - Communication between Aggregates]] · **Index:** [[00 - Index]] · **Next:** [[42 - Domain Events]]
