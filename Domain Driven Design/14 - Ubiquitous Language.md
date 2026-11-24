---
title: Ubiquitous Language
chapter: 14
section: Model and Language
tags:
  - ddd
  - ubiquitous-language
  - communication
created: 2026-11-14
---

> [!abstract] Chapter 14 — Model and Language
> **UL** — the shared language of DDD. One vocabulary, used by experts and developers alike, defined **once per Bounded Context**, free of technical jargon and ambiguous words.

# 14 — Ubiquitous Language

## Definition

> [!quote] What is the Ubiquitous Language (UL)?
> In DDD, **UL** is the **shared language**. Correct communication means that **everyone must have the same view of the subject** — and if communication is not shared, a disaster will happen, either now or in the future.

## The disaster scenario

> [!warning] If the communication is not shared
> Different people, using the same word, will build different things. The mismatch is not visible in code review, in tests, or in the UI — it becomes visible when the business says *"that is not what we asked for"*.

| Symptom | Usually blamed on | Actually caused by |
| ------- | ----------------- | ------------------ |
| Constant rework of the same feature | "Changing requirements" | Two meanings of one word |
| A class nobody can name | "Bad naming" | No agreement on the concept |
| Endless clarification meetings | "Slow team" | No single source of vocabulary |

## The rules

> [!important] Rules for the ubiquitous language
> 1. **Translation changes the original meaning.** Therefore: **do not translate**. Use the business's own words — in code, too.
> 2. **Do not use technical jargon** in the domain conversation. In dealing with **business terms**, technical vocabulary is not used.
> 3. **Do not use ambiguous words**, or words that have **several meanings**.

| ✅ Do | ❌ Don't |
| ----- | ------- |
| `Order`, `Shipment`, `Invoice` | `OrderManager`, `OrderHelper`, `OrderServiceUtil` |
| The business's own term, even if unusual | A translation of the business's term into "nicer" English |
| One word → one concept | `Account` meaning *user* here and *bank account* there |
| Short, concrete nouns | `ProcessOrderWorkflowHandler` |

## One per Bounded Context

> [!important] The scope of the UL
> The ubiquitous language is **defined per Bounded Context**.

There is no universal language for the whole business. The word "product" in the **warehouse** context and the word "product" in the **sales** context are two different words that happen to be spelled the same

```text
┌──────────────────────────┐      ┌──────────────────────────┐
│  Sales Context           │      │  Warehouse Context       │
│  UL: "Product" =         │      │  UL: "Product" =         │
│   price + discount +     │      │   SKU + location +       │
│   market segment         │      │   quantity on hand       │
└──────────────────────────┘      └──────────────────────────┘
```

> [!info] The technical exception
> The *only* legitimate exception to "no technical vocabulary": the UL may contain terms that are genuinely part of the domain (e.g. "IBAN", "SKU", "VIN"). The test is **whether the business expert uses the term**, not whether it looks technical.

## Keeping the UL alive

| Practice | Effect |
| -------- | ------ |
| A **glossary** in the repository, one per context | Terms stop drifting |
| Names in code = names in the glossary | Refactoring becomes a language change |
| Read class names to the expert during review | Detects drift early |
| The **Bounded Context canvas** lists the UL | Every context has a visible contract ([[17 - Bounded Context (Definition)]]) |

> [!example] Where to document it
> The best vehicle for documenting the UL can be a **Wiki** or a **use case** — and a use case is often the best choice, because **the processes are inside it** too.

> [!tip] Test of a good UL
> Hand the glossary to a new developer and a domain expert. If both can read every term **without asking a question**, the language is working.

---

**Prev:** [[13 - Communication with Domain Experts]] · **Index:** [[00 - Index]] · **Next:** [[15 - What is a Model]]
