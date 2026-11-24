---
title: Life Cycle of Domain Objects
chapter: 28
section: Implementing Business Logic
tags:
  - ddd
  - lifecycle
  - persistence
created: 2026-11-14
---

> [!abstract] Chapter 28 — Implementing Business Logic
> Domain objects are not static: they are **created, changed, validated, stored and destroyed**. Knowing that cycle is what tells you where the logic must live.

# 28 — Life Cycle of Domain Objects

## The four states

| State | Question | Where the rules live |
| ----- | -------- | -------------------- |
| **Created** | Can this object exist in an invalid state? | Constructor / factory |
| **Changed** | Who is allowed to change it, and under which rules? | Methods on the object |
| **Persisted** | How does it survive the process? | Repository / ORM ([[32 - Active Record]]) |
| **Retired** | What happens to the data afterwards? | Domain events, policies |

```text
   new ──► valid instance ──► modified (always valid) ──► stored ──► archived
             ▲                       │
             └────── invariants ─────┘   (never violated, not even briefly)
```

## Why this matters for DDD

> [!important] The link between life cycle and model richness
> - If the object **has a life cycle you must manage**, model it as an **Entity**.
> - If it only **describes values** and has no identity of its own, model it as a **Value Object** — see [[35 - Value Objects]].
>
> That single question — *does it need to be tracked through time?* — decides more of your model than any other.

## Creation: the only safe moment

> [!example] Validity by construction
> ```csharp
> public sealed class Email
> {
>     public string Value { get; }
>
>     public Email(string value)               // the only entry point
>     {
>         if (string.IsNullOrWhiteSpace(value) || !value.Contains('@'))
>             throw new DomainException("Invalid e-mail.");
>
>         Value = value.Trim().ToLowerInvariant();
>     }
> }
> ```

> [!warning] The invalid-in-between state
> ```csharp
> var email = new Email();          // ❌ no value yet
> email.Value = "not-an-email";     // ❌ invalid, and compiles
> ```
> Once you allow construction without invariants, every later line has to re-validate, and someone will forget. See [[35 - Value Objects]].

## Change: the rich model

| Aspect | Anemic | Rich |
| ------ | ------ | ---- |
| Mutation | Public setters | Methods with a business name |
| Validation | In the service layer | Inside the object |
| Invariant | Enforced "hopefully" | Enforced by construction |

## Persistence: the two classic answers

| Approach | How it persists | Use when |
| -------- | --------------- | -------- |
| **Transaction Script** | Procedure writes rows | Simple CRUD — [[30 - Transaction Script]] |
| **Active Record** | The object knows how to save itself | Simple domain, ORM-heavy stack — [[32 - Active Record]] |
| **Domain Model + Repository** | The object knows nothing; a repository does the work | Complex domain — [[33 - Domain Model]] |

> [!info] The bridge to the next chapters
> Until complexity grows, *how* we implement business logic is a free choice. That freedom is exactly what the next three chapters describe — and then loses.

---

**Prev:** [[27 - Bubble Context]] · **Index:** [[00 - Index]] · **Next:** [[29 - Implementing Business Logic]]
