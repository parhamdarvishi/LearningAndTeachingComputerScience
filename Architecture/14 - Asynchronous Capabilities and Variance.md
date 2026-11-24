---
title: Asynchronous Capabilities and Variance
chapter: 14
section: Core Architectural Styles
tags:
  - architecture
  - event-driven
  - asynchronous
  - variance
  - design-principles
created: 2026-11-15
---

> [!abstract] Chapter 14 — Core Architectural Styles
> Event-driven architecture relies **solely on asynchronous communication** — both **fire-and-forget** (no response) and **request/reply** (a response from the consumer). When an architecture decision **cannot** be applied everywhere, the rule can be broken through a **variance**.

# 14 — Asynchronous Capabilities and Variance

## Asynchronous capabilities

> [!important] Definition
> The event-driven architecture style offers a **unique characteristic** over other architecture styles in that it relies **solely on asynchronous communication** for both:
> - **fire-and-forget** processing — *no response required*
> - **request/reply** processing — *response required from the event consumer*

| Mode | Producer waits? | Use for |
| ---- | --------------- | ------- |
| **Fire-and-forget** | No | Notifications, audit, side effects |
| **Request/reply** | Yes (correlated reply) | Queries, command acknowledgements |

> [!example] A design principle from the source
> *"Whenever possible, leverage **async messaging** between services to increase performance."*
> Read the words **whenever possible**: this is a **principle** (a guideline), not an absolute decision — which is exactly why the next section exists.

## Variance

> [!important] Definition
> What is **variance** in software design? If a particular **architecture decision cannot be implemented in one part of the system** due to some condition or other constraint, that decision (or rule) can be **broken** through something called a **variance**.

```text
   Architecture decision:  "Services communicate asynchronously."
                 │
                 ├── applies normally ──► 95% of the system
                 │
                 └── VARIANCE ──────────► one endpoint needs a
                                           synchronous reply
                                           (documented, scoped, temporary)
```

| Variance must be… | Otherwise |
| ----------------- | --------- |
| **Scoped** — one component, one boundary | It silently becomes the new rule |
| **Justified** — a named constraint | It looks like laziness |
| **Recorded** — in a decision record | Nobody knows why the code differs |
| **Reviewed** — revisited when the constraint goes away | It survives forever |

> [!warning] Variances are not free
> Each variance weakens the rule. A handful of documented variances is healthy engineering; an unwritten pile of exceptions means the rule was wrong from the start.

## Design principles

> [!info] Definition
> A **design principle** is a **guideline**.

| | Decision | Principle |
| --- | -------- | --------- |
| Wording | *must / must not* | *whenever possible* |
| Enforcement | Review blocks the change | Reviewer discusses the trade-off |
| Escape hatch | Only a **variance** | Everyday judgement |

> [!info] Next
> From styles to the person applying them → [[15 - Expectations of an Architect]].

---

**Prev:** [[13 - Event-Driven Architecture Style]] · **Index:** [[00 - Index]] · **Next:** [[15 - Expectations of an Architect]]

#architecture/styles
