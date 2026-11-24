---
title: Anemic vs Rich Domain Model
chapter: 85
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - ddd
  - domain-model
created: 2026-11-14
---

> [!abstract] Chapter 85 — Architecture
> **Data-only models** vs **behaviour-carrying models** — the single most influential design decision in a domain layer.

# 85 — Anemic vs Rich Domain Model

## Definitions

> **What is the Anemic Domain model?**
> Anemic domain models are models that are **easy to manipulate data**, contain almost **no logic**, and are open to any kind of manipulation.

> **What is the Rich Domain model?**
> Rich domain models are models that are **highly encapsulated**, with almost **no way to corrupt data**.

## Anemic Domain Model

> **Anemic Domain Model**

1. Open to data corruption
2. Hard to maintain invariants
3. Almost no encapsulation
4. Possibility of inconsistency
5. Easy to work at the beginning of implementation
6. Contains only data, not behaviour
7. Easy to introduce bugs

```csharp
// Anemic — anyone can break the balance
public class Account
{
    public decimal Balance { get; set; }
}

account.Balance = -5000;   // ❌ compiles, business rule violated
```

## Rich Domain Model

> **Rich Domain Model**

1. No data corruption
2. Single place to maintain invariants
3. Highly encapsulated data integrity process
4. Exposes minimum APIs outside
5. No inconsistency
6. Decreases development time if the project is **mid/big size**
7. Avoiding the possibility of bugs
8. Contains data **and behaviour**
9. Takes some more time to think about the moving parts

```csharp
// Rich — the model protects itself
public class Account
{
    public decimal Balance { get; private set; }

    public void Withdraw(decimal amount)
    {
        if (amount <= 0)          throw new ArgumentOutOfRangeException(nameof(amount));
        if (amount > Balance)     throw new InsufficientFundsException(amount);

        Balance -= amount;
    }
}
```

## Side-by-side

| Aspect | Anemic | Rich |
| ------ | ------ | ---- |
| Logic location | Services | Inside the model |
| Invariants | Enforced (maybe) in services | Enforced by construction |
| Encapsulation | ❌ Public setters | ✅ Private setters + methods |
| Speed to start | ✅ Fast | ⚠️ Slower |
| Long-term cost | ❌ High | ✅ Low |
| Bug surface | Large | Small |

> [!tip] The test
> Ask: *"Can I create an object in an invalid state?"* If yes, the model is anemic. With validation in a constructor/factory, the invalid state is unreachable.

> [!warning] EF Core and private setters
> EF Core **can** map private setters and backing fields — so "rich" does not mean "EF incompatible". Configure it with `entity.Property(x => x.Balance).HasColumnName("Balance")` and EF will write through the field.

> [!info] Relation to DTOs
> Keep **DTOs anemic** (they are just transport contracts) and **domain entities rich**. Conflating the two is the usual cause of leaking internals to clients.

---

**Prev:** [[84 - VIPER]] · **Next:** [[86 - What is EF and ORM]] · **Related:** [[53 - CQRS Pattern]]

#rest-api/domain-model
