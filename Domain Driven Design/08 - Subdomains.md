---
title: Subdomains
chapter: 8
section: The Domain
tags:
  - ddd
  - domain
  - subdomain
created: 2026-11-14
---

> [!abstract] Chapter 08 — The Domain
> A subdomain is the **internal activity** of a domain: a set of specific activities that serve one goal. There are exactly **three types**.

# 08 — Subdomains

## Definition

> [!quote] Subdomain
> A subdomain is the set of **internal activities** within a domain — the complete internal parts that together fulfil a **specific goal**.
>
> In other words: a **specific set of activities that serve the achievement of one goal**.

## Why decompose at all

You cannot model a whole business domain in one go, and you should not try:

- the vocabulary differs from area to area;
- the rules differ, and so does their rate of change;
- the value differs — some areas are the reason the company exists, others are plumbing.

## The three types

> [!important] Subdomain types
> - **Core Subdomain** — the reason the business exists. → [[09 - Core Subdomain]]
> - **Generic Subdomain** — required, but no differentiator. → [[10 - Generic Subdomain]]
> - **Supporting Subdomain** — supports the core, but is not the core. → [[11 - Supporting Subdomain]]

| Type | Business value | Complexity | Build or buy | Investment |
| ---- | -------------- | ---------- | ------------ | ---------- |
| **Core** | ⭐⭐⭐ Competitive advantage | High and changing | **Build** — in-house, best people | Maximum |
| **Generic** | ⭐ None — everyone needs it | High, but stable | **Buy / adopt standard** (off-the-shelf, SaaS) | Minimum |
| **Supporting** | ⭐⭐ Enables the core | Low to medium, mostly CRUD | **Build simply**, or outsource | Moderate |

## The two axes

The classic DDD picture places subdomains on two axes — **business differentiation** and **complexity**:

```text
                        complexity  ▲
                                    │
        Generic                     │        Core
   (complex, but not               │   (complex AND differentiating)
    differentiating —              │
    buy it, don't build it)        │
        e.g. authentication,       │   e.g. the matching algorithm,
        accounting, e-mail         │   the pricing engine
   ────────────────────────────────┼────────────────────────────────►
                                    │                       business value
        (trivial and               │        Supporting
         irrelevant —              │   (important to run, but simple:
         question whether           │    CRUD, input channels)
         it is needed)              │
```

> [!tip] The investment rule
> Put your **best people** where the diagram says **Core**. A common anti-pattern is spending the best engineers on the **Generic** boxes (a login screen, an accounting integration) while the Core gets whoever is left.

## Example: one store, three subdomains

| Subdomain | Type | Why |
| --------- | ---- | --- |
| Product recommendation / pricing engine | **Core** | It is the reason customers buy here and not elsewhere |
| Authentication, payments, e-mail | **Generic** | Every system needs it; buying it is cheaper than inventing it |
| Admin panel for entering data, reports | **Supporting** | Necessary, low complexity, mostly CRUD |

> [!info] Types can change over time
> A subdomain can be **Core today and Generic tomorrow** (your competitor open-sourced it, or a SaaS product appeared). Review the classification periodically — the model and the investment should follow the business.

---

**Prev:** [[07 - Business Domain]] · **Index:** [[00 - Index]] · **Next:** [[09 - Core Subdomain]]
