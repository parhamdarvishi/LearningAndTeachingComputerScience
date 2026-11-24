---
title: Open-Host Service
chapter: 26
section: Context Mapping
tags:
  - ddd
  - context-mapping
  - open-host-service
  - ohs
created: 2026-11-14
---

> [!abstract] Chapter 26 — Context Mapping
> The mirror image of the ACL: the **supplier** decouples its internal model from a **published, consumer-friendly API** — so many consumers can integrate without dictating the upstream model.

# 26 — Open-Host Service (OHS)

## The definition

> [!quote] Open-Host Service
> This integration model addresses cases where the **balance of power favours the consumers**. The supplier **decouples its implementation logic from its public API** to better serve consumers. It is the **reverse of the ACL situation**.
>
> The supplier's public interface **does not have to conform to its ubiquitous language**. Instead, the **integration contract is built to serve downstream bounded contexts best**.

## The shape

```text
                    ┌──────────────────────────────────┐
   Consumer 1 ─────►│   Published Language (contract)  │
   Consumer 2 ─────►│   stable, versioned, documented  │
   Consumer N ─────►└────────────────┬─────────────────┘
                                     │  internal translation
                    ┌────────────────▼─────────────────┐
                    │  Supplier's internal domain model│
                    │  (its own UL — freely changeable)│
                    └──────────────────────────────────┘
```

## Why it matters

| Benefit | Explanation |
| ------- | ----------- |
| **The upstream stays free** | Internal refactoring does not leak to consumers |
| **Consumers stay simple** | The contract is designed for them, not for the supplier |
| **Scales to many consumers** | One published contract instead of N bilateral agreements |
| **Clear versioning point** | The API is a product with a version policy ([[21 - Integration of Bounded Contexts]]) |

> [!example] In practice
> - A **REST API with a versioned OpenAPI document** for the outside world, while internally the context uses aggregates and events.
> - A **published event schema** on a message bus, while the internal event has a different, richer shape.
> - A **facade** that exposes three coarse operations over a rich internal model of twenty.

## ACL vs OHS

> [!important] Two sides of the same coin
> | | **ACL** | **OHS** |
> | --- | ------- | ------- |
> | Who builds it | **Downstream** (consumer) | **Upstream** (supplier) |
> | Who is protected | The consumer's model | The supplier's model |
> | Direction of translation | Their model → ours | Ours → the published contract |
> | Typical trigger | Downstream is Core | Many consumers / public API |
>
> You can (and often should) have **both**: the supplier publishes an OHS, and the downstream still wraps it in an ACL because its own model is Core.

## The cost

> [!warning] A published contract is a promise
> Once consumers depend on it, breaking it is expensive. That means: **versioning**, **deprecation policy**, **documentation**, **contract tests**. An OHS without versioning is just an internal API that accidentally escaped.

> [!tip] Design the contract for the consumer's language
> The source's point is precise: the public interface **does not have to use the supplier's ubiquitous language**. Translate *outward* — e.g. `ShipmentDispatched` internally becomes `order.shipped` in the published event.

---

**Prev:** [[25 - Anti-Corruption Layer]] · **Index:** [[00 - Index]] · **Next:** [[27 - Bubble Context]]
