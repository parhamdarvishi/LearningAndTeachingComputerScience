---
title: System Stability Factors
chapter: 9
section: System Stability
tags:
  - microservices
  - stability
  - resilience
created: 2026-11-15
---

> [!abstract] Chapter 09 — System Stability
> Two things destabilise a production system more than any bug: **humans touching it by hand**, and **resource consumption that nobody is balancing**. Both have a name, and both have a countermeasure.

# 09 — System Stability Factors

## 1. Fiddling — manual manipulation of the system

> [!danger] Fiddling
> Any change made **by hand** — on a server, in a database, in a container — is a stability risk. It is invisible to code review, absent from source control, and impossible to reproduce.

Examples of the same class of risk:

- **deleting a file** on a production host,
- **changing config** in place,
- **killing a process**,
- **manually restarting a service**.

> The main idea: a system must be able to run **without human intervention, for an unlimited time**.

| Why fiddling is dangerous | The stable alternative |
| ------------------------- | ---------------------- |
| No audit trail — nobody knows it happened | Every change goes through a reviewed commit / pipeline |
| Works on one node, silently diverges on the other nine | Declarative, versioned configuration applied to all |
| Not reproducible, so it cannot be tested | Immutable images + automated deployment |
| It is a fix that hides a defect | Alerting on the defect instead of patching the symptom |

> [!important] Rule
> If a change is worth making in production, it is worth making **in code**, reviewed, and redeployed — that is exactly what [[14 - Monolithic vs Microservice Deployment]] and the CI/CD pipeline are for.

## 2. Steady State — balancing resource consumption

> [!info] The idea behind it
> Imagine a bucket of water. If the **rate at which water flows in** and the **rate at which water flows out** are **equal**, the level stays **constant**. If the inflow is greater than the outflow, the bucket must **eventually overflow**.

So for every resource the system consumes, ask two questions:

1. **What comes in?** (requests, rows, messages, log lines, files)
2. **What takes it out?** — and is that rate *equal or greater*?

> [!example] Steady state in queues, disks and caches
> - **A queue** is in steady state when consumers drain messages at least as fast as producers publish them.
> - **A disk** is in steady state when log rotation and data purge remove bytes at least as fast as the application writes them.
> - **A cache** is in steady state when eviction happens, instead of the process slowly eating all memory.

See [[10 - Steady State]] for the "always think of the opposite" checklist.

---

**Prev:** [[08 - Sidecar Pattern]] · **Index:** [[00 - Index]] · **Next:** [[10 - Steady State]]

#microservices/stability
