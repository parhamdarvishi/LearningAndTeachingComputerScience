---
title: Technical Breadth vs Technical Depth
chapter: 4
section: Foundations
tags:
  - architecture
  - foundations
  - breadth
  - depth
created: 2026-11-15
---

> [!abstract] Chapter 4 — Foundations
> As an architect, **breadth is more important than depth**. Depth lets you build *one* thing extremely well; breadth lets you choose *which* thing is worth building — and see solutions other people miss.

# 4 — Technical Breadth vs Technical Depth

## Depth

**Depth** is *specialised* knowledge: the internals of one framework, one database, one language. It is what makes a developer excellent at a single technology — the *"stack of knowledge"* that grows downwards.

> [!warning] The depth trap
> Staying an expert in everything technical is **not** the architect's job. An architect who insists on being the best coder in the team has stopped being an architect.

## Breadth

**Breadth** is *diverse* knowledge across many technologies, patterns and styles. It is what lets an architect **map a problem to a solution space** instead of forcing a favourite technology onto every problem.

> [!quote] The rule of thumb
> *"As an architect, breadth is more important than depth."*

```text
   Depth only                    Breadth + depth
   ──────────                    ───────────────
      ┌───┐                       ┌─┐┌─┐┌─┐┌─┐┌─┐
      │   │                       └─┘└─┘└─┘└─┘└─┘   ← breadth
      │   │                          ┌─────────┐
      │   │                          │ depth in│
      └───┘                          │ 1-2 area│
    narrow, deep                    └─────────┘
```

| | Depth | Breadth |
| --- | --- | --- |
| Answers | *How does this work inside?* | *Which of these ten options fits?* |
| Risk of lacking it | Implementation bugs | **Choosing the wrong architecture** |
| Who is best at it | Senior developer | Architect |

> [!tip] A healthy balance
> Keep **real depth in one or two areas** (so you can judge feasibility honestly) and invest continuously in **breadth** — new styles, new platforms, new paradigms — so the *trade-off conversation* is informed.

> [!info] Next
> Breadth starts with the building blocks every architecture shares → [[05 - Modularity]].

---

**Prev:** [[03 - Architectural Thinking]] · **Index:** [[00 - Index]] · **Next:** [[05 - Modularity]]

#architecture/foundations
