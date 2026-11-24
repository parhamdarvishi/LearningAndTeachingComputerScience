---
title: Shared Kernel
chapter: 23
section: Context Mapping
tags:
  - ddd
  - context-mapping
  - shared-kernel
  - coupling
created: 2026-11-14
---

> [!abstract] Chapter 23 — Context Mapping
> Components shared by several Bounded Contexts. Convenient, and the strongest form of coupling in DDD — use it **small**, **data-only**, and **continuously integrated**.

# 23 — Shared Kernel

## The definition

> [!quote] Shared Kernel
> Using the sharing model, you create **components used by multiple bounded contexts**. When the shared kernel gets modified, it **affects all bounded contexts that depend on it**. Thus, it creates **strong coupling**.

```text
   ┌────────────────────────────────────────────────────┐
   │                 Shared Kernel                      │
   │        (small, stable, data-only components)        │
   └───────▲────────────────────▲───────────────────▲───┘
           │                    │                   │
   ┌───────┴──────┐     ┌───────┴──────┐     ┌──────┴───────┐
   │ Context A    │     │ Context B    │     │ Context C    │
   └──────────────┘     └──────────────┘     └──────────────┘
           any change here pushes into all three
```

## Mitigating the downside

> [!important] Three things you can do
> 1. **Keep the shared kernel small** — as small as you can.
> 2. **Ideally, only data structures** that are shared between bounded contexts should be kept in the shared kernel.
> 3. **Continuous Integration** — each time the shared kernel changes, the bounded contexts need to be **updated as well and verified for conformity**.

| Rule | Rationale |
| ---- | --------- |
| **Small** | Every line is a line that three teams cannot change independently |
| **Data only, no behaviour** | Behaviour creates hidden dependencies; data is at least visible |
| **No domain logic** | Logic in the kernel means the invariants of one context leak into another |
| **CI across all consumers** | A kernel change that compiles for one consumer may break the other silently |
| **Versioned, reviewed by all owners** | The kernel is governed jointly, not by one team |

## What belongs in a Shared Kernel

| ✅ Reasonable | ❌ Dangerous |
| ------------- | ------------ |
| A shared `Money` value type | A shared `Order` aggregate |
| Common event *envelope* / message headers | Shared domain events with behaviour |
| Identifiers and primitive value objects | Shared entities with business rules |
| Serialization contracts | Shared repositories or DbContext |

> [!warning] Code dependency
> Note that this approach creates a **code dependency** between the contexts. From that moment on, the three contexts are **one release unit** in practice, whatever the build pipeline claims.

## When to choose it

| Choose Shared Kernel when… | Avoid it when… |
| -------------------------- | -------------- |
| The shared model is genuinely identical (e.g. `Money`) | The shared part is "similar but will diverge" |
| All consumers are owned by teams that talk daily | Consumers have different release cadences |
| Duplication would be worse than coupling | The kernels would need behaviour |

> [!tip] Compare with duplication
> A five-line `Money` record duplicated in two contexts costs nothing. A Shared Kernel used for *convenience* costs you every future change. Prefer **Separate Ways** ([[27 - Bubble Context]]) — and duplicate — until the duplication genuinely hurts.

> [!info] Related
> `Shared Kernel` is the strongest coupling in [[21 - Integration of Bounded Contexts]]. If you need to depend on someone **without** sharing code, use an **ACL** ([[25 - Anti-Corruption Layer]]) or an **Open-Host Service** ([[26 - Open-Host Service]]).

---

**Prev:** [[22 - Partnership]] · **Index:** [[00 - Index]] · **Next:** [[24 - Conformist]]
