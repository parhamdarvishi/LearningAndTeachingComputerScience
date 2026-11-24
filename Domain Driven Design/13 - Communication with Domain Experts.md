---
title: Communication with Domain Experts
chapter: 13
section: Model and Language
tags:
  - ddd
  - communication
  - domain-experts
created: 2026-11-14
---

> [!abstract] Chapter 13 — Model and Language
> DDD is done **with** the business, not for it. In the development process we must **ask the business expert** — and we must understand their words before we can model them.

# 13 — Communication with Domain Experts

## The rule

> [!important] Involve the business expert
> In the development process we must **get help from the business expert**.

The business expert (domain expert) is not a stakeholder to be "interviewed once". They are a **member of the modelling team**, and their job is to keep the language honest.

## And then?

> [!info] You must understand the words
> **I have to understand the words.**

This sounds trivial and is the entire difficulty of DDD. Understanding a word means knowing:

| Level | Question | Example |
| ----- | -------- | ------- |
| Surface | What is the word? | "Order" |
| Meaning | What does it mean **to this business**? | A confirmed purchase request with a price |
| Boundary | Does it mean the same thing elsewhere? | In shipping, an "order" is a picking list — **different meaning** ([[20 - Bounded Context vs Subdomain]]) |
| Rules | What must always be true about it? | An order cannot be confirmed without a price |

## Why this is a design activity

```text
 Business expert ──speaks──► Ubiquitous Language ──becomes──► Model ──becomes──► Code
       ▲                            │                            │
       └──────────── feedback ◄──────┴───── same word? ───────────┘
```

If the three boxes use the same **word** for the same **concept**, the model survives change. If not, every future conversation is a translation, and translation changes meaning.

> [!warning] "We'll document it later"
> Language debt behaves like technical debt but is *harder* to repay: the code can be refactored by one person, the shared vocabulary needs the whole team — including the business — to change how it speaks.

## Working with experts in practice

| Practice | Why it works |
| -------- | ------------ |
| **Model the problem with them, on paper** | They cannot review class diagrams, but they can review *words and examples* |
| **Concrete examples, not generalities** | "Give me last month's five real orders" beats "describe the order process" |
| **Read your code names back to them** | If a class name sounds wrong to them, the model is wrong |
| **Write the glossary together** | A shared dictionary is the cheapest form of documentation ([[14 - Ubiquitous Language]]) |
| **Ask what breaks the rule** | Exceptions reveal the real invariants |

> [!tip] The litmus test for a good conversation
> At the end of a session, the expert should be able to point at your model elements and say *"yes, that is our X, and that is our Y"* — with no translation in between.

> [!info] Next step
> Once the words are agreed, they must become **one language used everywhere** — that is the Ubiquitous Language: [[14 - Ubiquitous Language]].

---

**Prev:** [[12 - Subdomain Distilling]] · **Index:** [[00 - Index]] · **Next:** [[14 - Ubiquitous Language]]
