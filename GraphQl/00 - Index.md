---
title: GraphQL — Index
tags:
  - graphql
  - api-design
  - index
created: 2026-11-15
---

> [!abstract] GraphQL — A Query Language for Your API
> A complete, chapter-by-chapter reference of the **GraphQL** notes: from **what GraphQL is**, through **REST vs GraphQL**, **versions and SDL**, **operations** (`query`, `mutation`), **types and nullability**, to **Hot Chocolate on .NET**, **filtering / sorting / grouping**, **Voyager** and **field-level security**.
>
> **24 notes** · ordered exactly like the source material · every Persian passage translated to English.

---

**Author:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 1. Foundations · `01 – 03`

| # | Note |
| :-: | ---- |
| 01 | [[01 - What is GraphQL]] |
| 02 | [[02 - REST vs GraphQL]] |
| 03 | [[03 - GraphQL Versions]] |

## 🟦 2. Schema and Data Types · `04 – 07`

| # | Note |
| :-: | ---- |
| 04 | [[04 - Anatomy of a GraphQL Server]] |
| 05 | [[05 - Schema Definition Language]] |
| 06 | [[06 - Data Types]] |
| 07 | [[07 - Lists and Non-Null Types]] |

## 🟩 3. Operations · `08`

| # | Note |
| :-: | ---- |
| 08 | [[08 - Anatomy of a GraphQL Operation]] |

## 🟨 4. .NET and Hot Chocolate · `09 – 11`

| # | Note |
| :-: | ---- |
| 09 | [[09 - Dotnet GraphQL Frameworks]] |
| 10 | [[10 - Packages and Project Setup]] |
| 11 | [[11 - Build a GraphQL Server Type]] |

## 🟧 5. Operations in Practice · `12 – 16`

| # | Note |
| :-: | ---- |
| 12 | [[12 - Sample Get Data]] |
| 13 | [[13 - Aliases]] |
| 14 | [[14 - Fragmentation]] |
| 15 | [[15 - Variables]] |
| 16 | [[16 - Mutation]] |

## 🟥 6. Query Features · `17 – 19`

| # | Note |
| :-: | ---- |
| 17 | [[17 - Filter and Sort]] |
| 18 | [[18 - Query in GraphQL]] |
| 19 | [[19 - Concatenate and Group By]] |

## 🟪 7. Types and the Query Type · `20`

| # | Note |
| :-: | ---- |
| 20 | [[20 - Types in GraphQL]] |

## 🟦 8. Documentation and Tooling · `21 – 22`

| # | Note |
| :-: | ---- |
| 21 | [[21 - Voyager]] |
| 22 | [[22 - Better Documentation]] |

## 🟩 9. Security · `23`

| # | Note |
| :-: | ---- |
| 23 | [[23 - Accessing a Specific Field]] |

## ⬛ 10. Recap

| # | Note |
| :-: | ---- |
| 24 | [[24 - Checklist and Recap]] |

## ⬛ Appendix

| # | Note |
| :-: | ---- |
| — | [[25 - Style Snippet]] *(optional CSS for this folder)* |
| — | [[GraphQl]] *(original source material)* |

---

> [!tip] How to read this vault
> Every note ends with **Prev / Index / Next** links, so you can walk the whole material sequentially. Each note also carries a `section` property and a `#graphql/...` tag, so you can filter by topic in the **Tags** pane.

> [!info] Styling
> See [[25 - Style Snippet]] for the optional `graphql-notes.css` snippet that adds the magenta/indigo colour scheme, coloured callouts, zebra tables and a calmer code palette. Notes render perfectly **without** it.

> [!note] Translation policy
> The original file mixes English and Persian (the two Persian passages arrived right-to-left and heavily mangled). In these notes **every Persian sentence has been rewritten in English**; the original meaning is preserved and quoted where it is the source of a chapter. No Persian text remains anywhere in the folder.

> [!warning] Tooling note
> The samples use **Hot Chocolate** and its `[UseProjection]` / `[UseFiltering]` / `[UseSorting]` / `[UsePaging]` attributes from `HotChocolate.Data.EntityFramework`. Field-level authorization uses `[Authorize]` and Hot Chocolate **field middleware**; Voyager is provided by `GraphQL.Server.Ui.Voyager`. Verify the exact package version against your target .NET version before copying.

#graphql/index