---
title: What is a Model
chapter: 15
section: Model and Language
tags:
  - ddd
  - model
  - abstraction
created: 2026-11-14
---

> [!abstract] Chapter 15 — Model and Language
> A model is a **simplified representation** of a phenomenon that deliberately emphasises some aspects and **ignores** others — always in service of one purpose.

# 15 — What is a Model?

## The three properties

> [!info] A model is a simplified representation of a phenomenon
> - It **deliberately emphasises certain aspects** while **ignoring** others.
> - **Every model can be matched to one purpose** (a model that serves no purpose is a diagram nobody reads).
> - **Modelling means removing complexity** — and it lives on **one level of abstraction**.

| Property | Meaning | Consequence |
| -------- | ------- | ----------- |
| Selective | Emphasises some aspects, ignores others | Omitting is a *feature*, not a bug |
| Purpose-bound | Each model maps to one goal | Two goals → two models |
| One level of abstraction | Not a mix of detail and overview | Do not draw the whole system in one picture |

> [!warning] The universal-model trap
> Trying to make one model serve *invoicing*, *shipping* and *analytics* means modelling the union of three purposes — which means emphasising everything and therefore nothing. This is precisely why Bounded Contexts exist: [[16 - Bounded Context (Part 1)]].

## A model is not a picture

The source's point is easy to miss: a **diagram** is a view of a model, and a **class** is an implementation of a model. The model itself is the *abstraction* — the set of concepts, rules and relationships you believe is true about the business.

```text
Business reality
      │  abstraction (remove what the purpose does not need)
      ▼
   Model  ──► code (classes, invariants, methods)
      │
      └──────► diagrams / glossary / use cases
```

> [!example] One phenomenon, three models
> A **customer** in three different purposes:
>
> | Purpose | Model emphasises | Ignores |
> | ------- | ---------------- | ------- |
> | Billing | Legal entity, VAT number, address | Browsing history |
> | Marketing | Segments, campaigns, engagement | VAT number |
> | Support | Contact channel, open tickets, language | Everything financial |

## Modelling and the language

> [!tip] Model through language, not through UML
> The most useful modelling tool is a **sentence**: *"An order can only be confirmed once it has at least one line and a delivery address."* That sentence becomes an invariant, a method and a test — see [[13 - Communication with Domain Experts]] and [[14 - Ubiquitous Language]].

## Where models are documented

| Vehicle | Best for |
| ------- | -------- |
| **Use case** | Processes — it contains the steps, the actors and the rules in one place |
| **Wiki / glossary** | The ubiquitous language itself |
| **Bounded Context canvas** | The boundary, the vocabulary and the contracts |
| **Code** | The final, executable version of the model |

---

**Prev:** [[14 - Ubiquitous Language]] · **Index:** [[00 - Index]] · **Next:** [[16 - Bounded Context (Part 1)]]
