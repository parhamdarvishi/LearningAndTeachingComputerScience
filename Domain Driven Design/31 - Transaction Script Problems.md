---
title: Transaction Script Problems
chapter: 31
section: Implementing Business Logic
tags:
  - ddd
  - transaction-script
  - transactions
  - outbox
created: 2026-11-14
---

> [!abstract] Chapter 31 — Implementing Business Logic
> The questions a transaction script forces you to answer: **do we need a transaction, is it distributed, and is it even the right pattern** at this complexity?

# 31 — Transaction Script Problems

## The transactional questions

> [!important] Three questions before you write the procedure
> - Do we actually **need a transaction** — and if we do, it **must be implemented correctly**?
> - Is the **transaction distributed**, or not?
> - Are we sure this pattern still fits the complexity?

## Question 1 — Do we need a transaction?

| Situation | Transaction needed? |
| --------- | ------------------- |
| A single row update | Not necessarily |
| Several rows that must change together (order + lines) | **Yes** |
| Data written across two systems | **Yes — and it is distributed** |
| Read-only reporting | No |

> [!warning] "Just wrap it in a transaction"
> A transaction is a **consistency boundary**, not a technical decoration. If the procedure touches two aggregates, two tables or two services, the transaction has become a design decision — and possibly a **wrong** one (see [[41 - Golden Rules]]).

## Question 2 — Is the transaction distributed?

```text
   ┌──────────────┐   write   ┌──────────────┐
   │  Service A   │ ────────► │   Database   │
   └──────────────┘           └──────────────┘
          │  publish
          ▼
   ┌──────────────┐
   │  Service B   │   ◄── if this step fails, the first write is already committed
   └──────────────┘
```

> [!danger] The classic failure
> Write to the database → commit → publish an event → **the broker is down**. The state has changed and nobody knows. Or the reverse: publish first, then the commit fails, and consumers react to something that never happened.

### The answer: Outbox Pattern

> [!important] Be pessimistic here
> In this case one must be **pessimistic** and use patterns like the **Outbox Pattern**.

| Step | What happens |
| ---- | ------------ |
| 1 | In the **same transaction**, write the business change **and** an `outbox` row |
| 2 | A background process reads the outbox and publishes the message |
| 3 | The outbox row is marked as sent |
| 4 | Consumers must be **idempotent** (at-least-once delivery) |

```csharp
await using var tx = await _db.Database.BeginTransactionAsync();

_db.Orders.Add(order);
_db.Outbox.Add(OutboxMessage.From(new OrderPlaced(order.Id)));

await _db.SaveChangesAsync();   // both, atomically
await tx.CommitAsync();         // a publisher sends it afterwards
```

## Question 3 — Is the pattern still right?

> [!warning] The complexity ceiling
> - **If you have complexity, this pattern is not very suitable.**
> - Transaction scripts do not compose. Once rules must hold **across** use cases, each procedure re-implements them, and the implicit model drifts.

| Symptom | Action |
| ------- | ------ |
| The same invariant in several procedures | Extract a Domain Model ([[33 - Domain Model]]) |
| The procedure exceeds ~100 lines | Split by use case *or* re-model |
| Business people cannot follow the code | The model is missing |
| Distributed transaction in the procedure | Outbox + eventual consistency, or redesign the boundary |

> [!tip] Transaction Script + Outbox is a valid combination
> You do not need a rich domain model to use the Outbox Pattern. A simple procedure + transactional outbox is a perfectly respectable architecture for a Supporting subdomain.

---

**Prev:** [[30 - Transaction Script]] · **Index:** [[00 - Index]] · **Next:** [[32 - Active Record]]
