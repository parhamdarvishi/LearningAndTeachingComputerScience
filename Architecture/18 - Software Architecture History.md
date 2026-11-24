---
title: Software Architecture History
chapter: 18
section: History and Evolution
tags:
  - architecture
  - history
  - timeline
created: 2026-11-15
---

> [!abstract] Chapter 18 — History and Evolution
> A timeline of software architecture: from **assembly** in the 1950s, through **OO concepts**, **modularity and layering**, **microkernel**, **event-driven programming**, **client/server**, **MVC**, **architecture styles and patterns**, all the way to **DDD/SOA**, **CQRS**, **Onion**, **microservices** and **Clean Architecture**.

# 18 — Software Architecture History

## The timeline

| Year | Milestone |
| ---- | --------- |
| **1950s** | **Assembly** |
| **1960s** | **OO concepts** — and the **monolithic** architecture starts here |
| **1968** | **Software architecture concepts, modularity & layering, components (as libraries)** |
| **1970s** | **Microkernel architecture** — shrink the base code, add the rest as plug-ins |
| **1970s** | **Event-driven programming** |
| **1978** | **2-tier client/server architecture** |
| **1979** | **Model-View-Controller (MVC)** — Model, View, Thing, Editor |
| **1988** | **Command Query Separation** |
| **1990** | **Client/server becomes popular** |
| **1991** | **First web browser, message bus** |
| **1992** | **Architecture style concept** *(an important year)* |
| **1996** | **Architecture patterns concept** |
| **2003** | **Domain-Driven Design, SOA** |
| **2006** | **CQRS** *(derived from CQS)* |
| **2008** | **Onion architecture** |
| **2009** | **Microservices** |
| **2012** | **Clean architecture** |

## The early years

> [!quote] The 1950s — assembly
> At the beginning of software, because programming languages in their current form **did not exist**, there was naturally **no architecture** either. Concepts always form **first**, and the implementation discussion follows gradually.

> [!quote] 1960 — OO concepts
> **Monolithic** architecture emerged in this window. There is **no written date** for when exactly this architecture started.

> [!quote] 1968 — structure appears
> Software architecture concepts, **modularity** and **layering** concepts, and **components** (as libraries) became explicit ideas.

## Microkernel and events

> [!quote] The 1970s — microkernel
> In this period the decision was made to keep the **base code** of software very small and add everything else as **plug-ins**. This style became known as **plug-in architecture**.

> [!quote] 1970 — event-driven programming
> The question was *how should the kernel and the plug-ins communicate?* — and along the way the concept of **event-driven programming** emerged.

## Client/server and MVC

> [!quote] 1978 — 2-tier client/server
> In this year the **client/server** vocabulary grew — and with it a challenge: *can the complexity of the server side and the client side be separated?*
>
> Exactly this question led to the introduction of **MVC** (Model, View, Thing, Editor).

## Styles, patterns, and the "forest of words"

> [!quote] 1992 / 1996 — style and pattern
> **1992** was an important year: the **architecture style** concept took shape. In **1996** the **architecture patterns** concept followed.

> [!quote] The learner's challenge
> The challenge created for us as learners is that we face a **forest of words** — for example, *what is an architecture **style** and what is an architecture **pattern**?* which of them is said to be *"the best"*? and questions of that kind.

That "forest of words" is answered in its own note → [[20 - Architecture Pattern vs Architecture Style]].

## Modern era

| Year | Style | Note |
| ---- | ----- | ---- |
| 2003 | **DDD, SOA** | strategic/tactical design, enterprise services |
| 2006 | **CQRS** | command/query separation at service level → [[27 - CQRS and MediatR]] |
| 2008 | **Onion** | domain at the centre → [[26 - Hexagonal, Onion and Ports and Adapters]] |
| 2009 | **Microservices** | independently deployable services → [[28 - Microservices]] |
| 2012 | **Clean architecture** | the dependency rule → [[21 - Clean Architecture]] |

> [!info] Next
> The distinction that the whole timeline circles around → [[19 - Architecture vs Design]].

---

**Prev:** [[17 - The Importance of Data in Architecture]] · **Index:** [[00 - Index]] · **Next:** [[19 - Architecture vs Design]]

#architecture/history
