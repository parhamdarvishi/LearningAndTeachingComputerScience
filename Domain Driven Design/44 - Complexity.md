---
title: Complexity
chapter: 44
section: Events and Services
tags:
  - ddd
  - complexity
  - modelling
created: 2026-11-14
---

> [!abstract] Chapter 44 — Events and Services
> A working definition of complexity: **a state change that carries many requirements together with many rules**.

# 44 — Complexity

## The definition

> [!quote] What can we call complexity?
> We can say that when the **state change of an object** comes with **many requirements together with many rules**, we can call that **complexity**.

## Breaking it down

| Element | Meaning | Example |
| ------- | ------- | ------- |
| **State change** | Something in the model moves from one state to another | `Order: Draft → Confirmed` |
| **Many requirements** | Many facts must be known first | Customer status, stock, credit, shipping window |
| **Many rules** | The requirements interact in non-obvious ways | VIP + 5 orders + prepaid → 10 % discount |

```text
   simple change            complex change
   ─────────────            ──────────────
   name = "Ali"             confirm(order):
                               1. at least one line
                               2. address present
                               3. stock reserved
                               4. credit approved
                               5. price window valid
                               6. no duplicate confirmation
```

## Why this definition is useful

> [!important] It is the decision criterion
> Complexity is **not** "many classes", "many users" or "many endpoints". It is **the density of rules around a state change**. That is exactly what decides the implementation style:

| Complexity | Implementation | Chapter |
| ---------- | -------------- | ------- |
| Low | Transaction Script / Active Record | [[30 - Transaction Script]] · [[32 - Active Record]] |
| High | **Domain Model** + aggregates + events | [[33 - Domain Model]] |
| High and spread over aggregates | Domain Service / sagas | [[43 - Domain Services]] |

## Where complexity hides

| Sign | What it tells you |
| ---- | ----------------- |
| A method with 15 `if`s on different objects | Rules about several aggregates |
| The same validation in three services | No owner of the invariant |
| A state machine nobody can draw | Implicit rules — make them explicit |
| "Only finance knows this rule" | The rule is missing from the model |
| Every change breaks something else | Coupling through data, not through behaviour |

> [!tip] Count the rules, not the classes
> When reviewing a design, ask *"how many rules must hold for this state change to be legal?"*. More than three or four interacting rules → the state change deserves a method on an aggregate, not a procedure in a service.

> [!warning] Complexity is not the goal
> The point is not to make the model complex — it is to make the **existing** complexity **explicit and protected**. A rich model of a simple domain is just ceremony.

---

**Prev:** [[43 - Domain Services]] · **Index:** [[00 - Index]] · **Next:** [[45 - DDD Cycle]]
