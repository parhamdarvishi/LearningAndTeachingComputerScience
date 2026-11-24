---
title: What is a Domain
chapter: 6
section: The Domain
tags:
  - ddd
  - domain
created: 2026-11-14
---

> [!abstract] Chapter 06 — The Domain
> The word itself — an **area of interest or control** — and what a **Domain Model** actually is in code.

# 06 — What is a Domain?

## The word

> [!quote] Domain
> *an area of interest, or an area over which a person has control.*

Everything else in DDD is a subdivision or a boundary drawn inside that idea.

## Domain Model

> [!info] Domain Model in simple words
> A **Domain Model** is simply the **set of classes we build for one area of the business**.

```csharp
// A tiny domain model for the "shipping" area
public class Shipment
{
    public ShipmentId Id { get; }
    public Address Destination { get; }

    public void Dispatch(DateTime at) { /* invariant: must be planned first */ }
}
```

> [!tip] Model ≠ database schema
> The model is what the **business** looks like; the schema is what the **storage** looks like. Mapping one to the other is a separate concern — see [[32 - Active Record]] and [[36 - Storing Value Objects in DB]].

## Shape domains vs colour domains

A useful illustration from the source: two different "domains" can live in the same place and never overlap.

| Example | Domain | Model it needs |
| ------- | ------ | -------------- |
| **Shape domains** | Geometry: circles, squares, areas | Formula-based; almost no state |
| **Colour domains** | Colour spaces: RGB, HSV, mixing | Value-heavy; identity-free |

The point is that the **boundary of a domain is defined by the language and the rules inside it**, not by the organisation chart or the repository.

## Where it goes next

```text
Domain
 ├── Business Domain   → [[07 - Business Domain]]
 │    └── Subdomains   → [[08 - Subdomains]]
 │         ├── Core         → [[09 - Core Subdomain]]
 │         ├── Generic      → [[10 - Generic Subdomain]]
 │         └── Supporting   → [[11 - Supporting Subdomain]]
```

> [!info] Relationship to Bounded Context
> A **Domain** is a *problem-space* concept (what the business is). A **Bounded Context** is a *solution-space* concept (where a model applies). They are **not one-to-one** — see [[20 - Bounded Context vs Subdomain]].

---

**Prev:** [[05 - Strategic vs Tactical Design]] · **Index:** [[00 - Index]] · **Next:** [[07 - Business Domain]]
