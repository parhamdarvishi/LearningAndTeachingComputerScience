---
title: Expectations of an Architect
chapter: 15
section: The Architect Role
tags:
  - architecture
  - architect-role
  - leadership
created: 2026-11-15
---

> [!abstract] Chapter 15 — The Architect Role
> An architect is expected to **make architecture decisions**, **continually analyze** the architecture, **keep current with trends**, **ensure compliance**, keep **diverse exposure**, hold **business domain knowledge**, **possess interpersonal skills** and **navigate politics**.

# 15 — Expectations of an Architect

## The eight expectations

> [!quote] From the source
> - Make architecture decisions
> - Continually analyze the architecture
> - Keep current with latest trends
> - Ensure compliance with decisions
> - Diverse exposure and experience
> - Have business domain knowledge
> - Possess interpersonal skills
> - Understand and navigate politics

| # | Expectation | What it looks like in practice |
| :-: | ----------- | ------------------------------ |
| 1 | **Make decisions** | Guide the team, don't dictate the framework. |
| 2 | **Analyze continually** | Architecture is a living thing, not a one-off document. |
| 3 | **Keep current** | New styles, new platforms, new failure modes. |
| 4 | **Ensure compliance** | Fitness functions and reviews, not police work. |
| 5 | **Diverse exposure** | Breadth of technologies and teams. |
| 6 | **Domain knowledge** | Enough to judge feasibility and priorities. |
| 7 | **Interpersonal skills** | Coaching, explaining, disagreeing well. |
| 8 | **Navigate politics** | Align architecture with real organisational power. |

## Make architecture decisions

> [!important] Guide, don't specify
> **Guide** is the key operative word in this first expectation. An architect should **guide** rather than **specify** technology choices.
>
> For example, an architect might make a decision to use **React.js** for frontend development. In this case the architect is making a **technical decision** rather than an **architectural decision** or **design principle** that will help the development team make choices.

| Kind of choice | Level | Example |
| -------------- | ----- | ------- |
| **Architecture decision** | System-wide, hard to reverse | *Only the services layer touches persistence.* |
| **Design principle** | Guidance for teams | *Prefer async messaging whenever possible.* |
| **Technical decision** | Implementation detail | *Use React.js for the frontend.* |

> [!warning] The over-specifying architect
> Choosing libraries and frameworks for the team removes their ownership — and puts you on the critical path of every pull request.

## Diverse exposure and experience

> [!important] Not expertise
> This expectation **does not** mean an architect **must be an expert** in every framework, platform and language — but rather that an architect must at least be **familiar with a variety of technologies**.

> [!info] Next
> Two rules that summarise the architect's mindset → [[16 - Laws of Software Architecture]].

---

**Prev:** [[14 - Asynchronous Capabilities and Variance]] · **Index:** [[00 - Index]] · **Next:** [[16 - Laws of Software Architecture]]

#architecture/architect-role
