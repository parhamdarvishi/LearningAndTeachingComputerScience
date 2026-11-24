---
title: Communication between Aggregates
chapter: 40
section: Aggregates
tags:
  - ddd
  - aggregate
  - domain-events
  - integration-events
created: 2026-11-14
---

> [!abstract] Chapter 40 — Aggregates
> Three communication scenarios — **inside** an aggregate, **between aggregates in the same context**, and **across contexts** — and the event type that belongs to each.

# 40 — Communication between Aggregates

## The three scenarios

> [!important] There are three different cases
> For communication between aggregates there are **three** different cases:
>
> 1. **Internal to the aggregate** — inside one consistency boundary.
> 2. **Aggregate → aggregate inside the current Bounded Context**.
> 3. **Aggregate of one Bounded Context → aggregate of another Bounded Context**.

```text
  ┌─────────────────── Bounded Context A ───────────────────┐
  │                                                          │
  │  ┌── Aggregate 1 ──┐  ──(2)──►  ┌── Aggregate 2 ──┐      │
  │  │  root           │           │  root           │      │
  │  │  ├ entity       │           │                 │      │
  │  │  └ value object │           │                 │      │
  │  └─────────────────┘           └─────────────────┘      │
  │        (1) method calls inside the boundary              │
  └───────────────────────────┬──────────────────────────────┘
                              │ (3) integration event
                              ▼
  ┌─────────────────── Bounded Context B ───────────────────┐
  │  ┌── Aggregate 3 ──┐                                    │
  │  └─────────────────┘                                    │
  └─────────────────────────────────────────────────────────┘
```

## 1. Internal to the aggregate

> [!important] No events here
> **In this scenario we do not use Domain Events.**
>
> A method on the root changes its own children directly — it is all one object graph, one transaction.

```csharp
public void AddLine(ProductId productId, int quantity)   // inside the root
{
    _lines.Add(new OrderLine(productId, quantity));       // no event needed
    Total = _lines.Sum(l => l.Price * l.Quantity);        // recomputed
}
```

## 2. Aggregate → aggregate in the same context

> [!info] The dispatch happens in the Application layer
> For example, an **Application** layer works with one `Aggregate Root` and the outside world does not notice anything about it.
>
> In this case the **dispatch takes place in the Application layer**. It is possible that the dispatch is **internal** (the other aggregate lives in the same context) or **external**.
>
> In the internal case it works like **`INotification` in MediatR**.

| Aspect | Internal dispatch |
| ------ | ----------------- |
| Who dispatches | Application layer — **after** the aggregate changed |
| Mechanism | In-process event (e.g. MediatR `INotification`) |
| Consistency | Same request; usually one transaction **per aggregate** |
| Event type | **Domain Event** ([[42 - Domain Events]]) |

```csharp
public async Task Handle(ConfirmOrderCommand cmd)
{
    var order = await _orders.GetAsync(cmd.OrderId);
    order.Confirm();                                   // raises OrderConfirmed

    await _orders.SaveAsync(order);
    await _mediator.Publish(new OrderConfirmed(order.Id));   // dispatch in the Application layer
}
```

> [!warning] Do not dispatch from inside the entity
> An aggregate that calls `_mediator.Publish(...)` itself cannot be tested without the container, and it can publish **before** the state is saved. Collect the events on the root, and dispatch them **after** persistence.

## 3. Across Bounded Contexts

> [!important] The rule
> **Aggregate of one Bounded Context → aggregate of another Bounded Context** — this requires an **Integration Event**, i.e. **event-driven** communication.

| | Domain Event | Integration Event |
| --- | ------------ | ----------------- |
| Scope | Pure in-process; **internal** to the context | **Crosses** the Bounded Context boundary |
| Purpose | Notify the model of a state change | Integrate with another model |
| Transport | MediatR / in-process bus | Message broker, HTTP, queue |
| Shape | Rich, may hold domain types | **Published language**, flat DTOs |
| Consistency | Immediate (same request) | **Eventual** |

> [!example] The example the source gives
> When **an event occurs**, we raise a **Domain Event** — for example `OrderConfirmed`.

## The common foundation

> [!important] All of these are built on one idea
> **The foundation of all of this is a Domain Event.**

```text
  aggregate.Confirm()
        │
        ├──► Domain Event  ──► in-process handler (same context)
        │                      └─► may publish an
        └──► Integration Event ──► other Bounded Context (event-driven)
```

> [!tip] One event, two shapes
> Publish **one** event in the domain, and let the **outbox / publisher** ([[31 - Transaction Script Problems]]) translate it into an **integration event** with a stable, published schema ([[26 - Open-Host Service]]).

---

**Prev:** [[39 - Why Aggregates]] · **Index:** [[00 - Index]] · **Next:** [[41 - Golden Rules]]
