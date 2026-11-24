---
title: Bubble Context
chapter: 27
section: Context Mapping
tags:
  - ddd
  - context-mapping
  - legacy
  - separate-ways
created: 2026-11-14
---

> [!abstract] Chapter 27 — Context Mapping
> Two isolation strategies: **Separate Ways** (do not integrate) and **Bubble Context** (wrap the legacy system in a clean context and publish a clean model outward).

# 27 — Bubble Context

## The idea

> [!quote] Bubble Context
> When we are facing an **old codebase** (a legacy system) we can use this approach. In this method we place a **context** on top of the **legacy service**, which **fetches the data from the previous system**, **cleans it up**, **fixes its shape** and **exposes it to the outside**.

```text
   ┌───────────────────────────────────────────────┐
   │              Bubble Context                   │
   │   ┌──────────┐   ┌──────────┐   ┌───────────┐ │
   │   │  Fetch   │──►│  Clean   │──►│  Publish  │ │
   │   │ (legacy) │   │ + shape  │   │  (clean)  │ │
   │   └──────────┘   └──────────┘   └─────┬─────┘ │
   └───────────────────────────────────────┼───────┘
              ▲                            │
     ┌────────┴────────┐                   ▼
     │ Legacy system   │            new consumers
     │ (cannot change) │
     └─────────────────┘
```

| Step | What happens |
| ---- | ------------ |
| **Fetch** | Read from the old system — DB, API, files, batch exports |
| **Clean** | Fix dirty data, nulls, encodings, broken references |
| **Shape** | Translate into the new model's language (this is an ACL in disguise) |
| **Publish** | Expose a clean contract to the outside — often an OHS |

## Why it works

| Benefit | Explanation |
| ------- | ----------- |
| **No big-bang rewrite** | The legacy system keeps running |
| **New consumers see a clean model** | Your UL is not polluted by legacy naming |
| **Retirement becomes possible** | Once every consumer goes through the bubble, the legacy can be switched off |
| **Incremental migration** | Features are moved into the bubble one at a time |

> [!warning] The trap
> A bubble that only **mirrors** the legacy shape is not a bubble — it is a proxy, and it preserves every defect while adding latency. The value comes from the **clean** and **shape** steps.

## Separate Ways

The other isolation strategy from [[21 - Integration of Bounded Contexts]]:

> [!quote] Separate Ways
> Sometimes the cost of integration is greater than its value. In that case the contexts simply **do not integrate** — they each solve their own problem, and the duplication is accepted deliberately.

| | **Separate Ways** | **Bubble Context** |
| --- | ----------------- | ------------------ |
| Integration | None | One-way, through the bubble |
| Duplication | Accepted | Removed by the clean step |
| Use when | The overlap is small | The legacy holds real data |
| Cost | Duplication | Translation + migration work |

> [!tip] Choose deliberately
> Both patterns are legitimate. What is not legitimate is **accidental** separation (two teams quietly rebuilding the same thing) or **accidental** integration (a shared database nobody owns).

---

**Prev:** [[26 - Open-Host Service]] · **Index:** [[00 - Index]] · **Next:** [[28 - Life Cycle of Domain Objects]]
