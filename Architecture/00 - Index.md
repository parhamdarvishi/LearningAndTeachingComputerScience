---
title: Software Architecture — Index
tags:
  - architecture
  - index
created: 2026-11-15
---

> [!abstract] Software Architecture — the important stuff, whatever that is
> A complete, chapter-by-chapter reference of the **Architecture** notes: from **what architecture actually means** (structure + characteristics + decisions + principles), through **architectural thinking**, **modularity** and the **architecture characteristics**, the **monolithic styles** (Layered, Pipeline, Microkernel), the **distributed styles** (Service-Based, Event-Driven, Microservices), and finally **microservice design**: data isolation, orchestration vs choreography, sagas, resilience, service discovery.
>
> **33 notes** · ordered exactly like the source material · every Persian passage translated to English.

---

**Author:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 1. Foundations · `01 – 06`

| # | Note |
| :-: | ---- |
| 01 | [[01 - What is Software Architecture]] |
| 02 | [[02 - Architecture Decisions]] |
| 03 | [[03 - Architectural Thinking]] |
| 04 | [[04 - Technical Breadth vs Technical Depth]] |
| 05 | [[05 - Modularity]] |
| 06 | [[06 - Architecture Characteristics]] |

## 🟦 2. Characteristics and Styles · `07 – 09`

| # | Note |
| :-: | ---- |
| 07 | [[07 - Architecture Characteristics Types]] |
| 08 | [[08 - Architecture Style Catalog]] |
| 09 | [[09 - Layered Architecture Style]] |

## 🟩 3. Core Architectural Styles · `10 – 14`

| # | Note |
| :-: | ---- |
| 10 | [[10 - Pipeline Architecture Style]] |
| 11 | [[11 - Microkernel Architecture Style]] |
| 12 | [[12 - Service-Based Architecture Style]] |
| 13 | [[13 - Event-Driven Architecture Style]] |
| 14 | [[14 - Asynchronous Capabilities and Variance]] |

## 🟨 4. The Architect Role · `15 – 17`

| # | Note |
| :-: | ---- |
| 15 | [[15 - Expectations of an Architect]] |
| 16 | [[16 - Laws of Software Architecture]] |
| 17 | [[17 - The Importance of Data in Architecture]] |

## 🟧 5. History and Evolution · `18 – 27`

| # | Note |
| :-: | ---- |
| 18 | [[18 - Software Architecture History]] |
| 19 | [[19 - Architecture vs Design]] |
| 20 | [[20 - Architecture Pattern vs Architecture Style]] |
| 21 | [[21 - Clean Architecture]] |
| 22 | [[22 - Frozen Caveman Antipattern]] |
| 23 | [[23 - Architecture Characteristics Revisited]] |
| 24 | [[24 - Architecture Decisions Revisited]] |
| 25 | [[25 - Layered Architecture Revisited]] |
| 26 | [[26 - Hexagonal, Onion and Ports and Adapters]] |
| 27 | [[27 - CQRS and MediatR]] |

## 🟥 6. Microservices · `28 – 33`

| # | Note |
| :-: | ---- |
| 28 | [[28 - Microservices]] |
| 29 | [[29 - Up and Running Steps]] |
| 30 | [[30 - Good Decision Attributes]] |
| 31 | [[31 - Microservice Design Concerns]] |
| 32 | [[32 - Orchestration vs Choreography]] |
| 33 | [[33 - Resilience, Service Discovery and Scaling]] |

## ⬛ Appendix

| # | Note |
| :-: | ---- |
| — | [[34 - Style Snippet]] *(optional CSS for this folder)* |
| — | [[Architecture]] *(original source material)* |

---

> [!tip] How to read this vault
> Every note ends with **Prev / Index / Next** links, so you can walk the whole material sequentially. Each note also carries a `section` property and an `#architecture/...` tag, so you can filter by topic in the **Tags** pane.

> [!info] Styling
> See [[34 - Style Snippet]] for the optional `architecture-notes.css` snippet — it is already installed at `.obsidian/snippets/` and adds the Architecture colour palette, colour-coded callouts, card-style headings and a calmer code palette for this folder.

> [!note] Translation policy
> The original file mixes English and Persian (and was written partly right-to-left). In these notes **every Persian sentence has been rewritten in English**; the English technical term is kept everywhere, including inside tables, diagrams and the running text.

> [!info] Related folders
> **[[00 - Index|Clean Architecture]]** — the layered core, dependency rule and the *[[21 - Clean Architecture]]* pattern discussed here.
> **[[00 - Index|Domain Driven Design]]** — bounded contexts, aggregates and domain events behind *[[33 - Microservices]]*.
> **[[00 - Index|Entity Framework]]** and **[[00 - Index|Database]]** — persistence and the shared-database question in *[[12 - Service-Based Architecture Style]]*.
> **[[00 - Index|ASP.net Core gRPC]]** — the lightweight, contract-based service communication used by microservices.
> **[[00 - Index|REST API with ASP.NET Core]]** — the API layer and OpenAPI specifications from *[[29 - Up and Running Steps]]*.

#architecture/index
