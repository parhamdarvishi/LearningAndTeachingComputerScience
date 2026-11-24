---
title: Encapsulation
chapter: 9
section: The Four Pillars of OOP
tags:
  - csharp
  - oop
  - encapsulation
created: 2026-11-14
---

> [!abstract] Chapter 09 — The Four Pillars of OOP
> **Encapsulation** = bundling data with the code that works on it, and controlling who can touch it.

# 09 — Encapsulation

> [!quote] In one line
> **Encapsulation means hiding or covering! In C#, encapsulation is achieved by access modifiers!**

## Part 01 — Bundling

The idea of **encapsulation** is about the **contents of an object**:

- It is **not only** about *keeping* the data — it is also about **protecting** it.
- We **bundle** an object's **attributes** (data) together with the **methods** that work on that data **in the same unit (class)**.

> [!example] The box of chocolates
> Think of a box of chocolates. The chocolates are inside the box; you take one through the opening the box offers you — you do not reach into the factory. What would happen if **everyone** had direct access to the chocolates (or could write anything into `Balance`)? The box would be empty or full of nonsense.

## Part 02 — Data + actions, and control

> [!quote] By reference
> Encapsulation is the **combination of the data and actions that are related to an object**. For example, a `BankAccount` type might have data such as `Balance` and `AccountName`, as well as actions such as `Deposit` and `Withdraw`. When encapsulating, you often want to **control what can access those actions and the data** — for example, restricting how the internal state of an object can be accessed or modified **from the outside**.

```csharp
public class BankAccount
{
    public string AccountName { get; init; }
    private decimal _balance;                  // hidden state

    public decimal Balance => _balance;        // read-only to the outside

    public void Deposit(decimal amount)
    {
        if (amount <= 0) throw new ArgumentOutOfRangeException(nameof(amount));
        _balance += amount;
    }

    public void Withdraw(decimal amount)
    {
        if (amount <= 0) throw new ArgumentOutOfRangeException(nameof(amount));
        if (amount > _balance) throw new InvalidOperationException("Insufficient funds");
        _balance -= amount;
    }
}
```

Why this matters:

| Without encapsulation | With encapsulation |
| --------------------- | ------------------ |
| `account.Balance = -5000;` compiles | impossible — no setter |
| any code can corrupt the state | all writes go through `Deposit` / `Withdraw` |
| the rule "no overdraft" lives nowhere | the rule lives in **one** place |

## The tools of encapsulation in C#

| Tool | What it controls |
| ---- | ---------------- |
| **Access modifiers** (`private`, `protected`, `internal`, `public`) | **visibility** — see [[14 - Access Modifiers]] |
| **Properties with `get` / `set` / `init`** | **read/write policy** — see [[19 - Properties, Indexers and Accessors]] |
| **`readonly` fields** | assignment only in the constructor |
| **Immutable types / `record`** | no change after construction — see [[33 - Immutable Types]] |
| **Methods that validate** | the only legal way to change state |

> [!tip] Rule of thumb
> Start with the **most restrictive** modifier (`private`), then open up only what the outside really needs. `public` should be a **decision**, not a default.

---

**Prev:** [[08 - Abstraction]] · **Next:** [[10 - Composition and Aggregation]]

#csharp/oop/encapsulation
