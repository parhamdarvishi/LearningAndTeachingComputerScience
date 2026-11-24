---
title: Entities
chapter: 34
section: Tactical Design
tags:
  - ddd
  - entity
  - identity
created: 2026-11-14
---

> [!abstract] Chapter 34 — Tactical Design
> An **Entity** is an object defined primarily by its **identity** — a concept tied to the business logic, whose nature does not change when its attributes do.

# 34 — Entities

## Definition

> **An object defined primarily by its identity is called an entity.**

A class is a **template** for an object and a very general concept. An **entity** has **more semantic importance**: it is about a **real object** — an employee, a student… — and it is **tied to a concept** (and, usually, to the **business logic**).

## The two properties

> [!important] What makes an entity an entity
> - It is **tied to a domain concept** and carries business logic.
> - **It does not change its nature when its attributes change.**

| Question | Entity answer |
| -------- | ------------- |
| What identifies it? | Its **Id** (not its name, not its data) |
| Can two entities have the same data? | Yes — they are still different entities |
| Can its attributes change? | Yes — that is normal |
| Does it change identity when attributes change? | **No** |
| Equality | `Id` comparison |

## Identity vs attributes

```text
   Object diagram                         Database representation
   ──────────────────────────             ─────────────────────────
   matriculationNumber = 1                MATRICULATION_NUMBER | EMAIL
   name = "Wempe"                         ---------------------+----------------
   email = smail@example.com                       1          | smail@example.com
```

The row can be updated (a new e-mail, a new name), and it is still **the same student**, because `matriculationNumber` did not change.

> [!example] In code
> ```csharp
> public sealed class Student
> {
>     public int MatriculationNumber { get; }   // identity — immutable
>     public string Name { get; private set; }  // attribute — changeable
>     public Email Email { get; private set; }  // value object
>
>     public void Rename(string name) { /* rules here */ Name = name; }
>
>     public override bool Equals(object? obj) =>
>         obj is Student other && other.MatriculationNumber == MatriculationNumber;
>
>     public override int GetHashCode() => MatriculationNumber.GetHashCode();
> }
> ```

## Entity vs Value Object

> [!warning] The classic mistake
> Using a **Value Object** where an Entity is needed (or the reverse) is the most common modelling error in DDD:

| Symptom | Cause |
| ------- | ----- |
| Two "different" customers are merged | Value-object equality used for an entity |
| An address change creates a new customer | Entity identity not modelled |
| The Id is generated from the data | Identity confused with attributes |
| `Equals` compares all properties on an entity | Entity behaves like a value object |

> [!tip] The test
> *"If this object's data changes completely, is it still the same thing?"*
> **Yes** → Entity (a customer who changes address is the same customer).
> **No** → Value Object (an address that changes street is a different address).

## Entities in the model

| Aspect | Guidance |
| ------ | -------- |
| Identity | A **typed Id** (e.g. `StudentId`) beats a raw `int` |
| Mutability | Only through **methods** that express business operations |
| Constructors | Must produce a **valid** entity — no invalid-in-between state ([[28 - Life Cycle of Domain Objects]]) |
| References | Hold other entities by **Id** across aggregates ([[41 - Golden Rules]]) |
| Persistence | Mapped by an ORM, but the model does not know how ([[32 - Active Record]]) |

> [!info] Next
> Entities carry identity; the rest of the model is made of things that do not — the **Value Objects**: [[35 - Value Objects]].

---

**Prev:** [[33 - Domain Model]] · **Index:** [[00 - Index]] · **Next:** [[35 - Value Objects]]
