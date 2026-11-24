---
title: Cracks Propagate
chapter: 43
section: Reliability
tags:
  - system-design
  - stability
  - antipattern
created: 2026-11-15
---

> [!abstract] Chapter 42 — Reliability
> **Cracks propagate** means *cracks spread*. The idea: when a small fault occurs in one place and the system is **not designed correctly**, that fault **travels to other parts** and creates far bigger problems. This is the mental model behind every stability pattern in the material.

# 43 — Cracks Propagate

> [!quote] The idea
> **Cracks propagate** means the **spreading of cracks**. When a small error happens at one point, if the system is not designed properly, that error **moves to other parts** and creates much bigger problems.

> [!info] Reference from the material
> Causal chain: `https://www.thwink.org/sustain/glossary/CausalChain.htm`

## Incidents — the same, but never exactly the same

> [!quote] Every incident is different… but not completely
> - **Hundreds of production failures** have been observed.
> - No two failures are **exactly identical** — the *trigger*, the *failure path* and the *order of events* differ.
> - But over time, one thing becomes clear: **behavioural patterns repeat**.
>
> Examples of recurring patterns:
> - a type of **brittleness** in the system,
> - a dangerous **dependency**,
> - a **problem that amplifies** itself.

| Pattern | What it looks like |
| ------- | ------------------ |
| **Brittleness** | one malformed input or one extra field breaks the flow |
| **Dangerous dependency** | a single downstream service on the critical path of everything |
| **Amplification** | a small retry, a fan-out or a rebuild multiplies the load |

## Stability patterns and antipatterns

> [!quote] Definition
> An **antipattern** is a design pattern that **systematically makes the system unstable**.

> [!example] Examples of instability antipatterns
> - **Strong synchronous dependency** between services.
> - **No timeout.**
> - Using **limited resources without control**.
> - **Sharing global state.**
>
> These are **structural weak points**. When a **crack** appears, these weak points make it **spread**.

> [!important] If we have failure patterns, we also have pattern-shaped solutions
> Each antipattern has a named counter-pattern. Naming both is what turns an incident review into a design change.

## The interaction diagram

```text
   ANTIPATTERN                                   COUNTER-PATTERN
   ───────────                                   ───────────────
   Unbounded use of resources ────────────────►  Bulkheads
   Blocked threads          ──────────────────►  decoupling middleware
   Chain reactions          ──────────────────►  Decoupling middleware
   Cascading failures       ──────────────────►  Circuit breaker
   Slow responses           ──────────────────►  Fail fast, timeout
   Unbalanced capacities    ──────────────────►  Load levelling
   Steady state             ──────────────────►  Scaling effects
   Self-denial              ──────────────────►  attacks of a different kind
   Integration points       ── find problems in ──► the whole chain
```

| Antipattern | Leads to | Countered by |
| ----------- | -------- | ------------ |
| **Unbounded resources** | exhaustion | **Bulkheads** |
| **Blocked threads** | stalled requests | **decoupling middleware** |
| **Chain reactions** | one slow call sinks the caller | **decoupling middleware** |
| **Cascading failures** | outage across services | **Circuit breaker** |
| **Slow responses** | queues and timeouts | **Fail fast** |
| **Unbalanced capacities** | one tier saturates before others | **load levelling** |
| **Violating steady state** | no room for normal variation | **scaling effects** |

> [!warning] The three most common cracks in production
> 1. **A missing timeout** on an HTTP client — threads pile up and the whole service stops.
> 2. **A retry without backoff** — a blip becomes a self-inflicted DDoS.
> 3. **A shared connection pool** — one slow dependency starves all others.

> [!info] Next
> The exercise that makes the propagation concrete → [[44 - Half-Open Connections and Dead Connection Detection]].

---

**Index:** [[00 - Index]] · **Prev:** [[42 - Software Process and Deployment Strategy]] · **Next:** [[44 - Half-Open Connections and Dead Connection Detection]]

#system-design/stability
