---
title: Microkernel Architecture Style
chapter: 11
section: Core Architectural Styles
tags:
  - architecture
  - architecture-style
  - microkernel
  - plug-in
created: 2026-11-15
---

> [!abstract] Chapter 11 — Core Architectural Styles
> The **microkernel** style (also called **plug-in** architecture) splits the system into a **small core system** plus **independent plug-in components**. It fits **product-based applications** — packaged, downloaded and installed as a single monolithic deployment, typically on the customer's site as a third-party product.

# 11 — Microkernel Architecture Style

## The style

> [!important] Definition
> The **microkernel architecture style** (also referred to as the **plug-in architecture**) was coined several decades ago and is still widely used today. It is fit for **product-based applications** — packaged and made available for download and installation as a **single, monolithic deployment**, typically installed on the customer's site as a third-party product.

```text
      plug-in            ┌──────────────────────┐            plug-in
   ┌───────────┐         │                      │         ┌───────────┐
   │ Component │◄───────►│      Core System     │◄───────►│ Component │
   └───────────┘         │  (shared, stable,    │         └───────────┘
   ┌───────────┐         │   minimal logic)     │         ┌───────────┐
   │ Component │◄───────►│                      │◄───────►│ Component │
   └───────────┘         └──────────────────────┘         └───────────┘
```

## Two kinds of core

| Core type | How it is split | Use when |
| --------- | --------------- | -------- |
| **Layered core (technically partitioned)** | Layer by technical role (presentation, business, persistence) | Variability is spread over all layers |
| **Modular core (domain partitioned)** | Module per business domain | Variability is per-domain functionality |

```text
   Layered core                       Modular core
   ────────────                       ────────────
   Presentation Layer                 ┌────────┐  ┌────────┐
   ─────────────────                  │ Domain │  │ Domain │
   Business Layer                     └────────┘  └────────┘
   ─────────────────                  ┌────────┐  ┌────────┐
   Persistence Layer                  │ Domain │  │ Domain │
                                      └────────┘  └────────┘
```

## Characteristics

| Strength | Cost |
| -------- | ---- |
| Add / remove variants **without touching the core** | Plug-in contracts must be designed up front |
| Small, stable, testable core | Plug-ins can still break the host |
| Incremental customisation per customer | Many variants = many builds to verify |

> [!example] Where you already see it
> IDEs (Eclipse, VS Code extensions), browsers, CMS platforms, ERP products with modules, game engines.

> [!warning] The contract is the architecture
> If the plug-in interface changes on every release, the style collapses into a normal monolith. Keep the **core API** minimal, versioned and extremely stable.

> [!info] Next
> The pragmatic distributed style → [[12 - Service-Based Architecture Style]].

---

**Prev:** [[10 - Pipeline Architecture Style]] · **Index:** [[00 - Index]] · **Next:** [[12 - Service-Based Architecture Style]]

#architecture/styles
