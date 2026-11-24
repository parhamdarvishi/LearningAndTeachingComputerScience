---
title: Software Process and Deployment Strategy
chapter: 42
section: Reliability
tags:
  - system-design
  - process
  - deployment
created: 2026-11-15
---

> [!abstract] Chapter 41 — Reliability
> Design is not finished at the diagram: it has to be **delivered**. The material touches the **software process** and **deployment strategy**, and lists the common strategies a design must be compatible with.

# 42 — Software Process and Deployment Strategy

> [!info] Reference from the material
> `https://www.geeksforgeeks.org/software-engineering/software-engineering-software-process-framework/`

## The process in one line

```text
 requirements ─► design ─► implementation ─► testing ─► deployment ─► operations
       ▲                                                                    │
       └──────────────────── feedback / incidents / metrics ───────────────┘
```

| Phase | Design-relevant output |
| ----- | ---------------------- |
| **Requirements** | BRD, functional / non-functional list |
| **Design** | HLD, LLD, decisions |
| **Implementation** | code, contracts, migrations |
| **Testing** | tests per boundary, load tests |
| **Deployment** | environments, rollback plan |
| **Operations** | dashboards, alerts, runbooks |

## Deployment strategies

| Strategy | How | Rollback | Risk |
| -------- | --- | -------- | ---- |
| **Recreate** | stop the old, start the new | slow, downtime | high |
| **Rolling** | replace instances in batches | medium | medium |
| **Blue/green** | two identical environments, switch traffic | instant | double cost |
| **Canary** | send 1–5 % of traffic to the new version | fast | needs good metrics |
| **Feature flag** | deploy dark, switch on by flag | instant | code complexity |

> [!warning] Schema changes are the real deployment problem
> The application rolls back instantly; a **database migration** does not. Use **expand → migrate → contract**: add the new column, write both, back-fill, switch reads, then drop the old one — each step deployable and reversible.

> [!tip] Design for rollback
> Every message and API version needs to survive **two versions running at once** during a rolling deploy. That constraint shapes your contracts more than any diagram.

> [!info] Next
> Why one small fault becomes an outage → [[43 - Cracks Propagate]].

---

**Index:** [[00 - Index]] · **Prev:** [[41 - RTO and RPO]] · **Next:** [[43 - Cracks Propagate]]

#system-design/reliability
