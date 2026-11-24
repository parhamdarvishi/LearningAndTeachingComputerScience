---
title: Anti-Corruption Layer
chapter: 25
section: Context Mapping
tags:
  - ddd
  - context-mapping
  - acl
  - core-domain
created: 2026-11-14
---

> [!abstract] Chapter 25 — Context Mapping
> When the downstream context is **Core**, conformity is not an option: the **Anti-Corruption Layer** translates the upstream contract into your own model, so the outside world cannot reshape your domain.

# 25 — Anti-Corruption Layer (ACL)

## When conformity is not enough

> [!quote] Anti-Corruption Layer
> When the downstream bounded context is a **Core Subdomain** (vital to the business), the **conformist** approach **does not work**, even if the power scale is still inclined towards the **upstream** team.

## What the ACL does

> [!quote] The translation
> In this case, the downstream team **refuses to conform**. It **cannot dictate** the integration contract but it **decouples itself** from it. It can **translate** the integration contract the supplier team created into something **meaningful and valid for them**. This layer of abstraction **protects their bounded context from outside interference** and allows their domain model to **evolve and not be dependent on external factors**.

```text
  ┌──────────────────────────────┐        ┌──────────────────────────────┐
  │ Bounded Context A            │        │ Bounded Context B            │
  │ (SUPPLIER / UPSTREAM)        │ ──────►│ (CONSUMER / DOWNSTREAM)      │
  └──────────────────────────────┘        └──────────────┬───────────────┘
                                                         │
                              ┌──────────────────────────▼───────────────┐
                              │        Anti-Corruption Layer (ACL)       │
                              │  their DTO  ──►  their model             │
                              │  our model  ◄──  translation + mapping   │
                              └──────────────────────────────────────────┘
```

## The three responsibilities

| Responsibility | Meaning |
| -------------- | ------- |
| **Translate** | Convert the supplier's contract into concepts that make sense in your domain |
| **Isolate** | No type from the supplier appears inside your domain model |
| **Protect** | Your invariants stay valid even when the supplier changes shape |

> [!example] Typical ACL in .NET
> ```csharp
> // Infrastructure — the supplier's shape
> public sealed record SupplierPriceDto(string sku, decimal amount, string currency);
>
> // Domain — our shape
> public readonly record struct Money(decimal Amount, string Currency);
>
> // ACL — the translation
> public sealed class PricingGateway : IPriceProvider
> {
>     private readonly ISupplierClient _client;
>
>     public async Task<Money> GetPriceAsync(Sku sku, CancellationToken ct)
>     {
>         var dto = await _client.GetPriceAsync(sku.Value, ct);
>
>         if (!string.Equals(dto.currency, "EUR", StringComparison.OrdinalIgnoreCase))
>             throw new UnsupportedCurrencyException(dto.currency);   // we protect our invariant
>
>         return new Money(dto.amount, dto.currency.ToUpperInvariant());
>     }
> }
> ```
> The domain never sees `SupplierPriceDto`, never sees a nullable `string`, and never has to change when the supplier renames a field.

## Benefits

| Benefit | Detail |
| ------- | ------ |
| **Model independence** | The domain evolves on its own schedule |
| **Testability** | The domain can be tested without the supplier |
| **Contained change** | A supplier change is localised in the ACL |
| **Cleaner language** | Your UL no longer contains the supplier's vocabulary |

> [!warning] The cost
> An ACL is **extra code**: DTOs, mapping, error handling, and its own tests. Build it where it pays for itself — a **Core** context, or any context whose model would otherwise be dictated by somebody else.

## When to build one

> [!question] Checklist
> - The downstream context is **Core** ([[09 - Core Subdomain]]) → **yes**.
> - The upstream model is **ugly, unstable or semantically poor** → **yes**.
> - The upstream is a **legacy system** → **yes** (often as a [[27 - Bubble Context]]).
> - The downstream is Supporting and the contract is fine → **no**, conform ([[24 - Conformist]]).

> [!info] Placement
> The ACL lives in **Infrastructure**, not in the Domain. The Domain defines the **interface it needs** (`IPriceProvider`); Infrastructure implements it using the supplier. That is dependency inversion, and it is what keeps the Domain clean — see [[37 - Value Objects in Clean Architecture]].

---

**Prev:** [[24 - Conformist]] · **Index:** [[00 - Index]] · **Next:** [[26 - Open-Host Service]]
