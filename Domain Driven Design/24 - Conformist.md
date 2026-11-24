---
title: Conformist
chapter: 24
section: Context Mapping
tags:
  - ddd
  - context-mapping
  - conformist
created: 2026-11-14
---

> [!abstract] Chapter 24 — Context Mapping
> Sometimes the pragmatic answer is to **give up control**: accept the upstream team's contract as it is, and conform.

# 24 — Conformist

## The definition

> [!quote] Conformist
> You might be wondering **why a team would give away control and autonomy to another**. If the integration contract provided by the **upstream** team adheres to an **industry-recognised standard**, or if it is **good enough for the downstream team**, then this might be a **pragmatic choice**. **Ego is a dangerous thing in software development. You have to know when to let it go.**

## Why a team conforms

| Reason | Explanation |
| ------ | ----------- |
| **Industry standard** | The contract implements a known standard — conforming *is* interoperability |
| **Good enough** | The downstream team's own model would add little value |
| **Cost of divergence** | Building an ACL costs more than the benefit it delivers |
| **Small team** | No capacity to maintain a translation layer |
| **Not Core** | A Supporting/Generic context does not justify autonomy ([[11 - Supporting Subdomain]]) |

## The shape

```text
   ┌───────────────────────┐          ┌───────────────────────┐
   │ Context A (UPSTREAM)  │ ──model─►│ Context B (DOWNSTREAM)│
   │ owns the contract     │          │ uses it AS IS         │
   └───────────────────────┘          └───────────────────────┘
                                       no translation layer
```

## What conformity really costs

| Cost | Impact |
| ---- | ------ |
| **Upstream priorities rule** | Your feature waits for their roadmap |
| **Their model leaks in** | Their naming becomes your naming |
| **Their breaking change is your incident** | No buffer, no translation |
| **Hard to reverse later** | The more code depends on their model, the harder to insert an ACL |

> [!warning] The dangerous case
> Conformist is **wrong** when the downstream context is a **Core Domain** (vital to the business). Then the upstream model becomes the shape of your competitive advantage — see [[25 - Anti-Corruption Layer]].

## Decision guide

> [!question] Conform, or protect?
> Ask two questions:
> 1. **Is this context part of my Core Domain?**
>    - **Yes** → do **not** conform. Build an ACL.
>    - **No** → continue.
> 2. **Is the upstream contract a standard, or genuinely good enough?**
>    - **Yes** → conform. Save the money.
>    - **No** → build an ACL, an OHS, or take Separate Ways.

> [!tip] Ego is the enemy
> The source's phrase is worth keeping: *"Ego is a dangerous thing in software development. You have to know when to let it go."* Rebuilding an upstream's payment integration "properly" is often a pure loss of value.

> [!info] Relationship to OHS
> Conformist and **Open-Host Service** are the two ends of the same bargain: with Conformist, the **downstream adapts**; with OHS, the **upstream publishes** a consumer-friendly contract — see [[26 - Open-Host Service]].

---

**Prev:** [[23 - Shared Kernel]] · **Index:** [[00 - Index]] · **Next:** [[25 - Anti-Corruption Layer]]
