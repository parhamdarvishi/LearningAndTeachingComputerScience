---
title: Abstraction
chapter: 2
section: Foundations
tags:
  - c4-model
  - abstraction
  - use-and-benefit
created: 2026-11-15
---

> [!abstract] Chapter 2 — Foundations
> Why the C4 model exists: **good diagrams are a communication tool**, not a deliverable. The model gives you **four nested abstractions**, and a **small vocabulary** that lets any developer read any C4 diagram without a legend.

# 2 — Abstraction

## The nesting

> [!quote] The core sentence
> A **software system** is made up of one or more **containers** (applications and data stores), each of which contains one or more **components**, which in turn are implemented by one or more **code elements** (classes, interfaces, objects, functions, etc).

```text
    Software System ──contains──► Container(s)
                                       │
                                     contains
                                       ▼
                                 Component(s)
                                       │
                                  implemented by
                                       ▼
                                 Code elements
                              (classes, interfaces,
                              objects, functions…)
```

> [!important] One direction only
> The nesting is strictly **top-down**: a system holds containers, a container holds components, a component holds code. There is no "code that holds a container". If your diagram contradicts this, you have mixed two levels on one page — split it.

## Use and benefit

> [!quote] The C4 model is
> ● an easy to learn ● developer friendly ● approach to **software architecture diagramming**

> [!success] Good software architecture diagrams
> - ● assist with **communication** inside and outside of software development/product teams
> - ● efficient **onboarding** of new staff
> - ● **architecture reviews / evaluations**
> - ● **risk identification**

> [!warning] A diagram is not the architecture
> The C4 model diagrams the architecture; it does not *create* it. Two teams can draw the same boxes and arrows and still ship very different systems. Keep the diagram **honest and current**, otherwise the "risk identification" benefit turns into a false sense of safety.

> [!tip] Why small matters
> Four abstractions and four diagram types fit in a person's head. That is the whole point: a notation with fifty symbols needs training, a notation with four levels needs one sentence.

## Where this leads

> [!info] Next
> The first nesting step — from *system* to *container* → [[03 - Container]].

---

**Prev:** [[01 - What is the C4 Model]] · **Index:** [[00 - Index]] · **Next:** [[03 - Container]]

#c4-model/abstraction
