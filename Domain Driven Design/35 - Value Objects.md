---
title: Value Objects
chapter: 35
section: Tactical Design
tags:
  - ddd
  - value-object
  - immutability
created: 2026-11-14
---

> [!abstract] Chapter 35 — Tactical Design
> **Value Objects** describe a characteristic of something. They have **no identity**, are defined entirely by their **values**, are **immutable**, validate themselves, and complete an Entity.

# 35 — Value Objects

## The idea

> [!quote] Value Objects
> Many objects **do not have a conceptual identity**. They **describe the characteristics of a thing**. They are defined **by their attributes** instead of an identifier. You can think of them as a **complex attribute of an entity**. In fact, Value Objects are objects that are known **only through their attributes and values** and **do not have an independent identity** — but they **complete the entity**.

## Definition

> [!quote] What is a Value Object (VO)?
> In DDD, a **Value Object** is an **immutable type** that represents a concept in the domain **by its attributes only** (not by identity).
>
> - **Identity-less** → two VOs with the same data are considered *equal*.
> - **Immutable** → once created it cannot change (you **replace** it with a new instance).
> - **Self-validation** → it enforces its own invariants (e.g. an `Email` VO always holds a valid e-mail).
> - If a Value Object changes, we must **change it as a new Value Object**.
> - **Please implement equality in Value Objects.**

## The classic example: Address

> [!example] A student and an address
> Think of the **student** example from [[34 - Entities]]. A student can have an address consisting of **city, street, street number and postcode**.
>
> - In our application domain, the address is a **Value Object**.
> - **Changing one of the attributes makes it a different address.**
> - An address is more like a **complex attribute type** (rather than a primitive data type such as `string`, `bool`, …).
> - And it should **complete the Entity**.

```csharp
public sealed record Address(string City, string Street, string StreetNumber, string PostalCode);
```

With a C# `record`, **value equality**, immutability (unless you use `with`) and `ToString` come for free.

## Why we use Value Objects in our domain

> [!important] The reasons
> - We pull a **set of primitive data** out into a VO — because **there can be logic between those parts**.
> - Because we can then **consider validation and logic on it**; if the same data were kept as separate primitives, there would be nowhere to put the rules.

| Reason | Without a VO | With a VO |
| ------ | ------------ | --------- |
| Validation | `if (s.Length > 0)` repeated in 20 places | One constructor |
| Logic | Nowhere to put `FullAddress()` | A method on the VO |
| Language | `string city, string street` | `Address` |
| Equality | Manual, error-prone | Automatic |
| Change tracking | Silent mutation | Explicit replacement |

## Full implementation

```csharp
public sealed class Email : IEquatable<Email>
{
    public string Value { get; }

    public Email(string value)
    {
        if (string.IsNullOrWhiteSpace(value) || !value.Contains('@'))
            throw new DomainException("Invalid e-mail address.");

        Value = value.Trim().ToLowerInvariant();
    }

    public bool Equals(Email? other) =>
        other is not null && Value == other.Value;

    public override bool Equals(object? obj) => Equals(obj as Email);
    public override int GetHashCode() => Value.GetHashCode();
    public override string ToString() => Value;
}
```

> [!warning] Do not forget equality
> The source says it explicitly: **please implement equality in Value Objects**. Without it, two identical addresses are "different", lookups fail, deduplication fails, and tests become surprising.

## Do Value Objects have a life cycle?

> [!question] Does a Value Object have a life cycle?
> **No.** If something has a life cycle and you want to manage it, then it is an **Entity** ([[34 - Entities]]).
>
> A Value Object is **created, used and discarded**. It is never "updated" — it is **replaced**, and the old instance simply disappears.

| | Value Object | Entity |
| --- | ------------ | ------ |
| Life cycle | **None** | Yes — tracked |
| Mutation | ❌ Replace it | ✅ Through behaviour |
| Identity | ❌ None | ✅ Required |
| Equality | By value | By Id |
| Storage | Owned type / flattened columns | Its own table |

> [!tip] The refactoring to look for
> Three or four properties that always travel together (`City`, `Street`, `PostalCode`) are a **Value Object waiting to be extracted**. The moment you extract it, the validation has a home.

> [!info] Related
> - Persisting them: [[36 - Storing Value Objects in DB]]
> - Where they live in an architecture: [[37 - Value Objects in Clean Architecture]]

---

**Prev:** [[34 - Entities]] · **Index:** [[00 - Index]] · **Next:** [[36 - Storing Value Objects in DB]]
