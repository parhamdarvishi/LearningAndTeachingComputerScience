---
title: Strangler Pattern
chapter: 5
section: Decomposition & Migration
tags:
  - microservices
  - decomposition
  - migration
  - patterns
created: 2026-11-15
---

> [!abstract] Chapter 05 — Decomposition & Migration
> A **migration strategy**: replace the monolith **incrementally**, behind a façade, while it keeps serving traffic — **without a complete rewrite and without downtime**.

# 05 — Strangler Pattern

## Definition

> [!quote] Strangler Pattern
> The **Strangler Pattern** is a **migration strategy** used to gradually **replace a monolithic application** with a new microservices-based system — **without a complete rewrite or downtime**.
>
> It is named after the **Strangler Fig Tree**, which grows around an existing tree, slowly replacing it until the old tree disappears.

Instead of rewriting your entire monolithic app from scratch — which is **risky, expensive and time-consuming** — you **incrementally replace pieces** of it with new microservices.

> [!info] The metaphor matters
> The strangler fig does not chop the host tree down. It grows around it, takes over its sunlight, and the host disappears **as a consequence**, not as a step. Every piece of the old system that still earns its keep keeps running.

## What the system looks like while it is half-migrated

> [!important] Two systems, one behaviour
> At any given time:
> - Part of the functionality still runs in the **old monolith**.
> - The rest is handled by the **new microservices**.
>
> Over time the monolith is **"strangled"** out of existence.

```text
   Before                  During (the interesting part)              After
┌────────────┐      ┌──────────────┐        ┌──────────────┐     ┌──────────────┐
│            │      │   Façade /   │──10%──►│ new service  │     │              │
│  Monolith  │ ───► │     proxy    │──90%──►│  Monolith    │ ──► │ new services │
│            │      └──────────────┘        └──────────────┘     └──────────────┘
                                                      shrink ──► removed
```

## The steps

> [!example] Strangler Pattern (steps)
> 1. **Set up a façade or proxy layer** — one entry point that can route each request to either side.
> 2. **Identify a module or feature to replace** — the smallest valuable, low-risk slice.
> 3. **Build the new service** — implement that slice properly as a microservice.
> 4. **Redirect traffic** — move requests to the new service, ideally gradually (1 % → 10 % → 50 % → 100 %).
> 5. **Repeat the process** — pick the next slice; the monolith shrinks on every iteration.

| Step | The question it must answer |
| ---- | --------------------------- |
| 1. Façade / proxy | Can I route per-request, without the client knowing which side served it? |
| 2. Identify a slice | Is it valuable, self-contained and low enough risk to be first? |
| 3. Build | Who owns this data now — the old DB, the new DB, or both for a while? |
| 4. Redirect | Can I send *some* traffic and roll back in seconds? |
| 5. Repeat | Is the remaining monolith still worth its operational cost? |

> [!warning] Steps 1 and 4 are where migrations die
> Without a façade, "redirect traffic" means changing DNS or clients, which is a big-bang release by another name. Without gradual routing and a rollback switch, you cannot ship the new service on a Friday — so you never ship it at all.

> [!tip] Data is the real migration
> The code is the easy half. Strangling the **database** — deciding who owns which table, and how the old and new side stay consistent during the overlap — is the part that decides whether the migration finishes. See [[13 - Data Integration]].

---

**Prev:** [[04 - Decompose by Business Capability]] · **Index:** [[00 - Index]] · **Next:** [[06 - Bulkhead Pattern]]

#microservices/migration
