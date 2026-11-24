---
title: The Importance of Data in Architecture
chapter: 17
section: The Architect Role
tags:
  - architecture
  - data
  - operational-data
  - analytic-data
  - domain
created: 2026-11-15
---

> [!abstract] Chapter 17 — The Architect Role
> **Data is everything.** Every enterprise system must deal with data, and data tends to **outlive systems and architectures** — which means all software architecture is **in the service of data**. The architect separates **operational data** from **analytic data** and does *not* need the details of the business domain.

# 17 — The Importance of Data in Architecture

## Data outlives architecture

> [!important] Definition
> For many in architecture, **data is everything**. Every enterprise building any system must deal with data, as it tends to **live much longer than systems or architecture**, requiring diligent thought and design.
>
> This reliance on data means that **all software architecture is in the service of data**, ensuring the right data is available and usable by all parts of the enterprise.

```text
   System v1 ─┐
   System v2 ─┼──► DATA  ──► still here after every rewrite
   System v3 ─┘
```

## Separation is important

| Kind | What it holds | Examples |
| ---- | ------------- | -------- |
| **Operational data** | The day-to-day operation of the business | **Sales**, **transaction data**, **inventory** |
| **Analytic data** | Aggregated / historical data for reporting | DWH, BI marts, metrics |

> [!tip] Why the split matters
> Operational data needs **correctness and low latency**; analytic data needs **volume and history**. Mixing them produces the classic problem: reporting queries slow down the transaction path.

## Domain knowledge

> [!quote] From the source
> The architect **doesn't need to know any details about the domain**.

**But what is a domain in software?** It is the *business area* the system operates in — sales, logistics, banking, gaming.

> [!info] Why we don't need the domain
> Because for example when we say we want **"elasticity"**, it is **not important** whether it is an e-commerce website or an online game. The **architecture characteristic is domain-independent** — that is exactly what makes it reusable across businesses. Details of the domain are the responsibility of the developers building it.

> [!warning] Don't take it too far
> The architect does need **enough** domain knowledge to judge **feasibility** and priorities (see [[15 - Expectations of an Architect]]) — just not the implementation details.

> [!info] Next
> Where all of these ideas came from → [[18 - Software Architecture History]].

---

**Prev:** [[16 - Laws of Software Architecture]] · **Index:** [[00 - Index]] · **Next:** [[18 - Software Architecture History]]

#architecture/architect-role
