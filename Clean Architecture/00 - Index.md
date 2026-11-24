---
title: Clean Architecture — Index
tags:
  - clean-architecture
  - index
created: 2026-11-14
---

> [!abstract] Clean Architecture — a layered structure with the dependency rule
> A complete, chapter-by-chapter reference of the **Clean Architecture** notes: from **what an architecture pattern is** and the **four layers**, through **advantages and costs**, the **dependency rule** and the **Domain** layer (**Entities**, **Value Objects**, **Aggregates**), to the **Application**, **Infrastructure** and **Presentation** layers, the **Contracts** project and the **package cohesion principles**.
>
> **20 notes** (18 chapters + a style appendix) · ordered exactly like the source material · every Persian passage translated to English.

---

**Author:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 1. Foundations · `01 – 04`

| # | Note |
| :-: | ---- |
| 01 | [[01 - What is Clean Architecture]] |
| 02 | [[02 - The Four Layers]] |
| 03 | [[03 - Advantages and Disadvantages]] |
| 04 | [[04 - The Dependency Rule]] |

## 🟦 2. Domain Layer · `05 – 08`

| # | Note |
| :-: | ---- |
| 05 | [[05 - Domain Layer]] |
| 06 | [[06 - Entities]] |
| 07 | [[07 - Value Objects]] |
| 08 | [[08 - Storing Value Objects in the Database]] |

## 🟩 3. Aggregates · `09 – 11`

| # | Note |
| :-: | ---- |
| 09 | [[09 - Aggregate]] |
| 10 | [[10 - Why Aggregates]] |
| 11 | [[11 - Golden Rules]] |

## 🟨 4. Application Layer · `12 – 13`

| # | Note |
| :-: | ---- |
| 12 | [[12 - Application Layer]] |
| 13 | [[13 - Application Contracts]] |

## 🟧 5. Outer Layers · `14 – 15`

| # | Note |
| :-: | ---- |
| 14 | [[14 - Infrastructure Layer]] |
| 15 | [[15 - Presentation Layer]] |

## 🟥 6. Package Principles · `16 – 17`

| # | Note |
| :-: | ---- |
| 16 | [[16 - Stable Dependency and Stable Abstraction]] |
| 17 | [[17 - Principle of Package Cohesion]] |

## ⬛ Appendix

| # | Note |
| :-: | ---- |
| 18 | [[18 - Tooling and NDepend]] |
| 19 | [[19 - Style Snippet]] *(optional CSS for this folder)* |
| — | [[Clean Architecture]] *(original source material)* |

---

> [!tip] How to read this vault
> Every note ends with **Prev / Index / Next** links, so you can walk the whole material sequentially. Each note also carries a `section` property and a `#clean-architecture/...` tag, so you can filter by topic in the **Tags** pane.

> [!info] Styling
> See [[19 - Style Snippet]] for the optional `clean-architecture-notes.css` snippet — it is already installed at `.obsidian/snippets/` and adds the Clean Architecture colour palette, layer-coloured callouts, card-style headings and a calmer code palette for this folder.

> [!note] Translation policy
> The original file mixes English and Persian (and was written partly right-to-left). In these notes **every Persian sentence has been rewritten in English**; the English technical term is kept everywhere, including inside code, tables and diagrams.

> [!info] Related folders
> The Domain layer of Clean Architecture is built with the tactical patterns of Domain-Driven Design: **[[00 - Index|Domain Driven Design]]** — especially *[[34 - Entities]]*, *[[35 - Value Objects]]*, *[[36 - Storing Value Objects in DB]]*, *[[38 - Aggregates]]* and *[[41 - Golden Rules]]*.
> Persistence of the outer layers is covered in **[[00 - Index|Entity Framework]]** — especially *[[07 - Configuration in EF]]*, *[[10 - Owned Types and Table Splitting]]* and *[[14 - Migrations]]*.

#clean-architecture/index
