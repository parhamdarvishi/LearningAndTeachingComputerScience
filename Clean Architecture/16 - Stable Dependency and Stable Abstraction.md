---
title: Stable Dependency and Stable Abstraction
chapter: 16
section: Package Principles
tags:
  - clean-architecture
  - sdp
  - sap
  - stability
  - abstractness
created: 2026-11-14
---

> [!abstract] Chapter 16 — Package Principles
> **SDP** — depend in the direction of stability. **SAP** — a stable package should be abstract. Together they tell you *which* project in the solution may depend on *which*.

# 16 — Stable Dependency and Stable Abstraction

## The two principles

> [!quote] Stable Dependency Principle (SDP) · Stable Abstraction Principle (SAP)
> - **Stable Dependency Principle (SDP)** — depend in the direction of **stability**.
> - **Stable Abstraction Principle (SAP)** — a **stable** package should be **abstract**.

| Principle | One-line statement | What it forbids |
| --------- | ------------------ | --------------- |
| **SDP** | A module may only depend on modules **more stable** than itself | A stable core depending on a volatile detail (the `Domain` referencing EF Core) |
| **SAP** | Stable = abstract; concrete code belongs in volatile packages | A stable but **concrete** package (hard to extend, risky to change) |

## Measuring stability

> [!info] The two metrics
> - **Instability** `I = Ce / (Ca + Ce)` — *efferent* (outgoing) couplings over all couplings. `I = 0` → maximally stable; `I = 1` → maximally unstable.
> - **Abstractness** `A = abstract types / all types` in the package. `A = 0` → fully concrete; `A = 1` → fully abstract.

```text
   A
   1 ┤  Zone of Uselessness            ✦ "ideal" line
     │  (abstract, nobody uses it)      A + I = 1
     │        ╲
     │         ╲
     │          ╲
     │           ╲
   0 ┤  Zone of Pain ──────────────────────────────  I
     0                                             1
```

| Zone | Where | Smell |
| ---- | ----- | ----- |
| **Zone of Pain** | `A ≈ 0`, `I ≈ 0` — stable **and** concrete | A core that is concrete and depended on by everything |
| **Zone of Uselessness** | `A ≈ 1`, `I ≈ 1` — abstract **and** unused | Interfaces nobody implements or calls |

## How this applies to the solution

> [!important] The mapping to the four projects
> | Project | Instability `I` | Abstractness `A` | Comment |
> | ------- | :-------------: | :--------------: | ------- |
> | **Domain** | **0** (depends on nothing) | low–medium | Stable by design — keep it free of technology |
> | **Application** | low | medium | Depends inward; declares ports |
> | **Infrastructure** | high | low | Volatile adapters — replace freely |
> | **WebApi** | **1** (nothing depends on it) | low | The most concrete, most volatile end |

> [!example] The fix for the Zone of Pain
> If `Application` must call a technology, it declares an **interface** (abstraction, no dependency) and the `Infrastructure` implements it — that single move raises `A` in the inner layer and keeps `I ≈ 0`:
> ```csharp
> // Application/Abstractions/Data/IApplicationDbContext.cs   (A ↑ on the stable side)
> public interface IApplicationDbContext
> {
>     Task<int> SaveChangesAsync(CancellationToken ct);
> }
>
> // Infrastructure/Persistence/ApplicationDbContext.cs        (concrete, volatile)
> public sealed class ApplicationDbContext : DbContext, IApplicationDbContext { /* … */ }
> ```

> [!tip] Practical check
> For each new project reference ask: **"is the target more stable than me?"** If not, replace the reference with an interface. This is the same question that justifies the `Application.Contracts` project → [[13 - Application Contracts]].

> [!info] Next
> The other half of the story — cohesion inside a package: [[17 - Principle of Package Cohesion]].

---

**Prev:** [[15 - Presentation Layer]] · **Index:** [[00 - Index]] · **Next:** [[17 - Principle of Package Cohesion]]

#clean-architecture/principles
