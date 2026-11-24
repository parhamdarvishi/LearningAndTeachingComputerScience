---
title: Architecture Characteristics Revisited
chapter: 23
section: History and Evolution
tags:
  - architecture
  - characteristics
  - ilities
  - decisions
created: 2026-11-15
---

> [!abstract] Chapter 23 — History and Evolution
> We arrive at the characteristics of the system **from the business conversation**. An architecture is made of **architecture characteristics**, **architecture decisions**, **design principles** and **structure** — and saying *"our architecture is monolithic"* only covers the last one.

# 23 — Architecture Characteristics Revisited

## From the business conversation

> [!quote] From the source
> We arrive at the characteristics of the system **from the business conversation**:

- **Availability**
- **Reliability**
- **Testability**
- **Scalability**
  - **Recoverability**
  - **Performance** · **Deployability** · **Learnability**
- **Security**
- **Agility**
- **Fault tolerance**
- **Elasticity**

> [!tip] Why start from business language
> Business stakeholders will never say *"we need elasticity"* — they say *"we sell out on launch days and the site must not fall over"*. The architect's job is the **translation**: see [[07 - Architecture Characteristics Types]].
>
> *(In general, first we must extract the software's characteristics, and based on those characteristics we choose the style and the architecture — for example, choosing microservices is based on these characteristics.)*

## What actually makes up the architecture

> [!quote] From the source
> - **Architecture characteristics** — the architect is **less involved**; the **developer is more involved**.
> - **Design principles**
> - **Architecture decisions**
> - **Structure**

| Element | Architect's involvement | Example |
| ------- | ----------------------- | ------- |
| Characteristics | Defines priority, delegates realisation | *must scale horizontally* |
| Design principles | Sets guidelines | *async messaging whenever possible* |
| Decisions | Owns | *only the services layer touches persistence* |
| Structure | Owns | *service-based, 4 services* |

> [!warning] The incomplete answer, again
> When the architect says *"our architecture is monolithic"*, they have only covered the **structure** dimension — as if that were the whole architecture. Characteristics, decisions and principles are still missing.

> [!info] Next
> What an architect is (and is not) obliged to enforce → [[24 - Architecture Decisions Revisited]].

---

**Prev:** [[22 - Frozen Caveman Antipattern]] · **Index:** [[00 - Index]] · **Next:** [[24 - Architecture Decisions Revisited]]

#architecture/characteristics
