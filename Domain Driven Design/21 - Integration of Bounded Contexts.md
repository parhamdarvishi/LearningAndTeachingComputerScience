---
title: Integration of Bounded Contexts
chapter: 21
section: Context Mapping
tags:
  - ddd
  - context-mapping
  - integration
  - strategic-design
created: 2026-11-14
---

> [!abstract] Chapter 21 — Context Mapping
> **Context Mapping** is the way to integrate Bounded Contexts. Seven patterns, grouped in four families — each one a decision about **who adapts to whom**.

# 21 — Integration of Bounded Contexts

## What it is

> [!quote] Context Mapping
> **Context Mapping** is the way Bounded Contexts are **integrated**. It can be said to be *the* way to connect them.

A **Context Map** is the diagram (and the document) that shows, for every pair of contexts, **who is upstream, who is downstream and which pattern is used**.

| Concept | Meaning |
| ------- | ------- |
| **Upstream / Supplier** | The context that **provides** the contract; its changes push downstream |
| **Downstream / Consumer** | The context that **adapts** to the contract |
| **Pattern** | The agreed rule for how the two are allowed to depend on each other |

## The catalogue

> [!important] Integration patterns
> 1. **Cooperation**
>    - **Partnership** → [[22 - Partnership]]
>    - **Shared Kernel** → [[23 - Shared Kernel]]
> 2. **Customer–Supplier**
>    - **Conformist** → [[24 - Conformist]]
>    - **Anti-Corruption Layer (ACL)** → [[25 - Anti-Corruption Layer]]
>    - **Open-Host Service (OHS)** → [[26 - Open-Host Service]]
> 3. **Separate Ways** → [[27 - Bubble Context]]
> 4. **Bubble Context** — for wrapping a legacy system → [[27 - Bubble Context]]

## Choosing a pattern

| Situation | Pattern | Cost |
| --------- | ------- | ---- |
| Two teams are peers, both willing to change together | **Partnership** | Coordination overhead |
| A **small**, stable model is genuinely shared | **Shared Kernel** | Strong coupling |
| Upstream contract is good enough / an industry standard | **Conformist** | Loss of autonomy |
| Downstream is a **Core Domain** | **Anti-Corruption Layer** | Translation code |
| Upstream must serve **many** consumers | **Open-Host Service** | Published-contract discipline |
| No real benefit in integrating | **Separate Ways** | Duplication |
| The other side is a legacy system you cannot change | **Bubble Context** | Extra layer |

## The dependency diagram

```text
        Cooperation                    Customer–Supplier
 ┌─────────────────────┐        ┌────────────────────────────┐
 │ Partnership ◄─────► │        │ Upstream  ──contract──►     │
 │ Shared Kernel       │        │   Downstream reacts:        │
 │  (shared code)      │        │     Conformist  (accepts)   │
 └─────────────────────┘        │     ACL         (translates)│
                                │     OHS   (upstream adapts) │
                                └────────────────────────────┘

        Isolation
 ┌─────────────────────────────────────────────┐
 │ Separate Ways      Bubble Context (legacy)  │
 └─────────────────────────────────────────────┘
```

> [!tip] The rule that decides most arguments
> **Power follows the pattern, not the other way round.** Ask: *"if the contract changes next month, who does the work?"* The answer defines upstream and downstream — and then the pattern follows.

> [!warning] Every pattern has a price
> There is no free integration. Shared Kernel buys convenience with coupling; Conformist buys speed with autonomy; ACL buys independence with translation code. Decide **which cost you can afford**, and draw it on the map.

## Documenting the map

| Element | Must be on the map |
| ------- | ------------------ |
| Contexts | Name + one-line purpose |
| Edges | Direction (upstream → downstream) |
| Pattern | The name, e.g. `ACL` |
| Contract | API / events / shared model |
| Communication | Sync (HTTP) or async (events) |

---

**Prev:** [[20 - Bounded Context vs Subdomain]] · **Index:** [[00 - Index]] · **Next:** [[22 - Partnership]]
