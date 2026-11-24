---
title: Database Normalization
chapter: 3
section: Database Design
tags:
  - ado-net
  - sql
  - database-design
  - normalization
created: 2026-11-14
---

> [!abstract] Chapter 03 — Database Design
> **Normalization** is the step-by-step process of removing **redundancy** and **dependency anomalies** from a relational schema: `1NF → 2NF → 3NF → BCNF → 4NF → 5NF`.

# 03 — Database Normalization (NF)

> [!quote] From the source
> **Normal Form (NF)** — the schema is refined step by step: **First Normal Form (`1NF`)**, **Second Normal Form (`2NF`)**, **Third Normal Form (`3NF`)**, then `BCNF`, `4NF` and `5NF`.

```text
 ┌──────┐   ┌──────┐   ┌──────┐   ┌──────┐   ┌──────┐   ┌──────┐
 │ 1NF  │──►│ 2NF  │──►│ 3NF  │──►│ BCNF │──►│ 4NF  │──►│ 5NF  │
 └──────┘   └──────┘   └──────┘   └──────┘   └──────┘   └──────┘
  atomic     no partial  no transitive  no "non-key
  values     dependencies dependencies   determines non-key" rule
```

## The first three forms

| Form | Rule | What must be removed |
| :--: | ---- | -------------------- |
| **`1NF`** — First Normal Form | **Single atomic value in each column** | Repeating groups, lists inside one cell (`"red, green, blue"`), non-atomic values |
| **`2NF`** — Second Normal Form | **Satisfies all `1NF` conditions** | **Partial dependencies** — a non-key attribute that depends on **only part of** a composite key |
| **`3NF`** — Third Normal Form | **Satisfies all `2NF` conditions** | **Transitive dependencies** — a non-key attribute that depends on **another non-key** attribute instead of the key |

## Minimal definitions in one line each

- **`1NF`** — *each row has a unique identifier, and each column holds one value.*
- **`2NF`** — *`1NF`, and no column depends on part of the key.*
- **`3NF`** — *`2NF`, and no column depends on another non-key column.*

## A small worked example

```text
✗  Unnormalized                    ✓  Third Normal Form
┌────────┬───────────────┬──────────────┬──────────────┐
│ OrderId│ Products      │ CustomerName │ CustomerCity │   ← 1NF fails:
├────────┼───────────────┼──────────────┼──────────────┤     "Products" is a list
│ 1      │ Pen, Paper    │ Alice        │ Tehran       │   ← 3NF fails:
└────────┴───────────────┴──────────────┴──────────────┘     City depends on Customer, not OrderId
```

```text
Orders(order_id PK, customer_id FK)              -- one row per order
OrderItems(order_id FK, product_id FK, qty)      -- 1NF: one product per row (2NF: full composite key)
Customers(customer_id PK, name)                  -- 3NF: name depends on customer_id only
Cities(city_id PK, name)                         -- 3NF: no transitive customer → city → city data
```

> [!tip] The classic mnemonic
> Every non-key column must depend on **the key, the whole key, and nothing but the key.**

> [!warning] Don't over-normalize
> Rules of thumb: **normalize to `3NF` for OLTP** (correctness, no update anomalies) and **denormalize deliberately for read-heavy reporting / analytics** (fewer joins, faster reads). A fully normalized `5NF` schema is rarely the right answer in application code.

Next, how that normalized schema maps onto C# code: [[04 - Mapping a Class to a Table]].

---

**Prev:** [[02 - Connected and Disconnected Data Access]] · **Next:** [[04 - Mapping a Class to a Table]]

#ado-net/database-design/normalization
