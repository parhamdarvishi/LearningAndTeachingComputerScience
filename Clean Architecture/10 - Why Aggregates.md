---
title: Why Aggregates
chapter: 10
section: Aggregates
tags:
  - clean-architecture
  - aggregate
  - consistency
  - coupling
  - concurrency
created: 2026-11-14
---

> [!abstract] Chapter 10 — Aggregates
> Aggregates exist to keep **invariants consistent atomically**, to **reduce coupling** by hiding internals, to make **concurrency manageable**, and to give **clear places** for repositories and domain events.

# 10 — Why Aggregates

## The four reasons

> [!important] Why Aggregates?
> - Keep invariants consistent **atomically** (within a single transaction).
> - Reduce coupling by hiding internals behind the root.
> - Make concurrency manageable (smaller write hotspots).
> - Give you clear places for repositories and domain events.

| Reason | Without aggregates | With aggregates |
| ------ | ------------------ | --------------- |
| **Atomic invariants** | Rules are checked in services, half-applied | The root checks them before the transaction commits |
| **Coupling** | Any code can touch any inner object | Only the root's public methods change the state |
| **Concurrency** | Locking a whole table or a big object graph | Locking one small aggregate = a small write hotspot |
| **Repositories** | One repository per table | One repository **per aggregate root** |
| **Events** | Events raised "somewhere" | The root raises the events of its own cluster |

## How it plays out in Clean Architecture

> [!info] Each reason maps to a layer
> - **Atomic invariants** → the **Domain** ([[05 - Domain Layer]]): the root's methods throw `DomainException` before an invalid state exists.
> - **Coupling** → the **Domain** exposes `IReadOnlyCollection<…>` instead of mutable lists.
> - **Concurrency** → the **Infrastructure** ([[14 - Infrastructure Layer]]): EF Core adds a rowversion / `xmin` concurrency token on the aggregate root.
> - **Repositories** → the **Application** declares `IOrderRepository`; there is **one per aggregate root**, never one per entity.
> - **Domain events** → collected on the root, dispatched by the **Infrastructure** after the transaction commits.

> [!example] One repository per aggregate root
> ```csharp
> // Application/Common/Interfaces/IOrderRepository.cs
> public interface IOrderRepository                 // Order = aggregate root
> {
>     Task<Order?> GetAsync(Guid id, CancellationToken ct);
>     Task AddAsync(Order order, CancellationToken ct);
> }
>
> // There is NO IOrderLineRepository — OrderLine is reachable only through Order.
> ```

> [!tip] The size rule
> **Small is beautiful.** A big aggregate means a big transaction, more locking and more contention. Split it and connect the parts with **domain events** → [[11 - Golden Rules]].

> [!info] Related DDD material
> *[[39 - Why Aggregates]]* and *[[40 - Communication between Aggregates]]*.

---

**Prev:** [[09 - Aggregate]] · **Index:** [[00 - Index]] · **Next:** [[11 - Golden Rules]]

#clean-architecture/aggregates
