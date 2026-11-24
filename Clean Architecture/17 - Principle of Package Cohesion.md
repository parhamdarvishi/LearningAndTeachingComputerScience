---
title: Principle of Package Cohesion
chapter: 17
section: Package Principles
tags:
  - clean-architecture
  - rep
  - crp
  - ccp
  - package-principles
created: 2026-11-14
---

> [!abstract] Chapter 17 — Package Principles
> **REP**, **CRP** and **CCP** — the three principles that decide **what belongs together in one package** (project).

# 17 — Principle of Package Cohesion

## The three principles

> [!quote] Principle of package cohesion
> - The **Release Reuse Equivalency Principle (REP)**
> - **Common Reuse Principle (CRP)**
> - **Common-Closure Principle (CCP)**

| Principle | Statement | Answers | Grain of change |
| --------- | --------- | ------- | --------------- |
| **REP** — Release Reuse Equivalency | *The granule of reuse is the granule of release* — a package is the unit of **reuse**, **release** and **versioning** | *What does a consumer take a dependency on?* | **Release / version** |
| **CCP** — Common Closure | *Classes that change together belong together* — a change to one requirement should touch **one** package | *Where does a change land?* | **Change** |
| **CRP** — Common Reuse | *Classes that are reused together belong together* — do not force a consumer to depend on things it does not use | *What must be coupled to what?* | **Dependency** |

## How they fight each other

> [!info] They pull in opposite directions
> - **REP + CCP** want packages to be **bigger** — one release, one change, everything in one place.
> - **CRP** wants packages to be **smaller** — the consumer should not drag in what it never uses.
> The balance point is project-specific, and it moves as the system grows.

```text
   small ─────────────────────────────────────────────► big
     CRP argues for small, focused packages
                                  REP + CCP argue for release-sized, change-sized packages
```

## Applied to the Clean Architecture layers

> [!example] Each layer is a package that follows all three
> ```text
> AuctionManagement.RestApi            ← release = the deployable API
> ├── AuctionManagement.Domain        ← Repositories, Entities, ValueObjects
> ├── AuctionManagement.Application   ← use cases, Behaviors
> ├── AuctionManagement.Contracts     ← request/response DTOs
> └── AuctionManagement.Infrastructure← Persistence, Services, BackgroundJobs
> ```
> - **REP:** each project has its own `.csproj`, so it can be versioned and reused alone.
> - **CCP:** `Domain` changes when a **rule** changes; `Infrastructure` changes when a **technology** changes — they are never edited for the same reason.
> - **CRP:** the `WebApi` does not need `Infrastructure.Migrations`; the `Domain` does not need the DTOs. Dependencies stay narrow.

| Anti-pattern | Which principle it breaks |
| ------------ | ------------------------- |
| One `AuctionManagement.Common` project referenced by everything | **CRP** — every consumer drags in the whole kitchen sink |
| `Domain` split into one project per entity | **REP/CCP** — a single rule change touches ten packages |
| DTOs mixed with entities in `Domain` | **CRP** — the wire contract forces changes into the core |
| Infrastructure code inside `Application` | **SDP** → the package stops being stable ([[16 - Stable Dependency and Stable Abstraction]]) |

> [!tip] The decision rule
> Put two classes in the **same** package if (a) they are released together, (b) they change for the same reason, and (c) they are used together. If any of the three fails, split.

> [!info] Related
> The stability side of packaging: [[16 - Stable Dependency and Stable Abstraction]].

---

**Prev:** [[16 - Stable Dependency and Stable Abstraction]] · **Index:** [[00 - Index]] · **Next:** [[18 - Tooling and NDepend]]

#clean-architecture/principles
