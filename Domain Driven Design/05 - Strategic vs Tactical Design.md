---
title: Strategic vs Tactical Design
chapter: 5
section: Foundations
tags:
  - ddd
  - foundations
  - strategic-design
  - tactical-design
created: 2026-11-14
---

> [!abstract] Chapter 05 — Foundations
> The two halves of DDD: **strategic design** decides *what* and *why* against the business, **tactical design** decides *how* to implement it in code.

# 05 — Strategic vs Tactical Design

## The two pattern families

> [!info] The split
> **Strategic patterns** — *what* and *why* relative to the business.
> **Tactical patterns** — *how* we do the implementation.

| | **Strategic** | **Tactical** |
| --- | ------------ | ------------ |
| Question | What is the business, and why does it matter? | How is it written in code? |
| Produces | Boundaries and vocabulary | Classes, interfaces and rules |
| Participants | Domain experts **and** developers | Developers |
| Artefacts | Domain, Subdomain, Core / Generic / Supporting, Bounded Context, Ubiquitous Language, Context Map, Integration patterns | Entity, Value Object, Aggregate, Domain Event, Domain Service, Repository, Factory |
| When | Before a single line of code | After the boundaries are agreed |
| Cost of a mistake | Very high — the whole system is built around it | Medium — refactorable |

## The discovery picture

The strategic phase, as drawn in Evans' book, is two parallel activities:

```text
   ┌─────────────────────────────┐        ┌─────────────────────────────┐
   │  Identifying the boundaries │        │  Finding the ubiquitous     │
   │  of subdomains              │        │  language                   │
   └──────────────┬──────────────┘        └──────────────┬──────────────┘
                  │                                      │
                  └──────────► using patterns ◄──────────┘
                              from Evans' book
```

> [!abstract] The strategic phase in one line
> **Identifying boundaries of subdomains** and **finding the ubiquitous language** — using the patterns from Evans' book.

## The book ladder

The material walks up this ladder, and the tactical patterns only make sense once the strategic ones are in place:

| Stage | Question | Notes |
| ----- | -------- | ----- |
| Domain and subdomains | What business are we in? | [[06 - What is a Domain]] → [[12 - Subdomain Distilling]] |
| Ubiquitous Language | What do the words mean? | [[14 - Ubiquitous Language]] |
| Bounded Context | Where does a model apply? | [[16 - Bounded Context (Part 1)]] |
| Context Map / integration | How do contexts talk? | [[21 - Integration of Bounded Contexts]] |
| Implementing business logic | How rich should the model be? | [[29 - Implementing Business Logic]] |
| Tactical patterns | How do we write it? | [[38 - Aggregates]] onward |

> [!tip] Do not invert the ladder
> A team that starts with tactical patterns ("let's write aggregates") is really doing **bottom-up design**: the aggregates end up shaped by the database, the boundaries end up shaped by the aggregates, and the domain ends up shaped by nothing at all.

> [!warning] Tactical patterns are not mandatory
> If the problem is simple, **Transaction Script** or **Active Record** is the correct answer and tactical DDD is over-engineering. See [[30 - Transaction Script]] and [[32 - Active Record]].

---

**Prev:** [[04 - DDD vs Microservices]] · **Index:** [[00 - Index]] · **Next:** [[06 - What is a Domain]]
