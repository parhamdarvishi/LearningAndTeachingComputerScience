---
title: Tooling and NDepend
chapter: 18
section: Appendix
tags:
  - clean-architecture
  - ndepend
  - metrics
  - tooling
created: 2026-11-14
---

> [!abstract] Chapter 18 — Appendix
> **NDepend** — the tool that shows the **dependencies** of an application's projects and DLLs, and plots the **abstractness / instability** of each one.

# 18 — Tooling and NDepend

## What the material says

> [!quote] NDepend
> We have a tool called **NDepend**, where we can see the **dependencies** of an application's projects and **DLLs**.

## What it gives you in practice

| Capability | What it answers | Links to |
| ---------- | --------------- | -------- |
| **Dependency graph** | Which project/DLL references which | [[04 - The Dependency Rule]] |
| **Abstractness vs Instability chart** | Is a package in the *Zone of Pain* or the *Zone of Uselessness*? | [[16 - Stable Dependency and Stable Abstraction]] |
| **Namespaces / types used** | Which `using` statements actually cross a boundary | [[17 - Principle of Package Cohesion]] |
| **CQLinq rules** | "Domain must not use EF Core", enforced in CI | — |
| **Debt / code metrics** | Complexity and coupling trends per release | — |

> [!example] The chart from the material
> ```text
>   Project: AuctionManagement.RestApi
>   ─────────────────────────────────────
>   Abstractness        < 0
>   Instability Dist.   < 0 4
>   (distance from the main sequence A + I = 1)
> ```
> A negative **distance from the main sequence** means the package sits **on the wrong side**: either too concrete for how stable it is, or too abstract for how isolated it is.

> [!tip] The one rule worth enforcing first
> A CQLinq rule — or simply a **unit test over the assembly references** — that fails the build when `Domain` or `Application` references `Microsoft.EntityFrameworkCore`, `Microsoft.AspNetCore.*` or `Infrastructure`. Cheap, and it protects the whole architecture.

> [!info] Alternatives
> Roslyn analyzers (`NetArchTest`, `ArchUnitNET`), the built-in **Solution Architecture** diagrams, or a simple `.csproj` review — NDepend is the most complete, not the only option.

> [!info] Next
> The optional styling for this folder: [[19 - Style Snippet]].

---

**Prev:** [[17 - Principle of Package Cohesion]] · **Index:** [[00 - Index]] · **Next:** [[19 - Style Snippet]]

#clean-architecture/tooling
