---
title: Dependency Injection — Index
tags:
  - dependency-injection
  - index
created: 2026-11-15
---

> [!abstract] Dependency Injection — give a class its dependencies instead of letting it build them
> A complete, chapter-by-chapter reference of the **Dependency Injection** notes: from the **principle / pattern / framework** distinction and how **IoC** works, through **tight coupling**, the **three injection types**, the **built-in container of ASP.NET Core** (`IServiceCollection`, `IServiceProvider`, `ServiceDescriptor`), the **service lifetimes**, **keyed services**, **singleton vs static**, **multi-tenancy**, **scoped resolution** and **resolving a service at startup**.
>
> **14 notes** (13 chapters + a style appendix) · ordered exactly like the source material · every Persian passage translated to English.

---

**Author:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 1. Foundations · `01 – 02`

| # | Note |
| :-: | ---- |
| 01 | [[01 - Dependency Injection Principles]] |
| 02 | [[02 - Inversion of Control and IoC Containers]] |

## 🟦 2. Coupling and Injection Types · `03 – 04`

| # | Note |
| :-: | ---- |
| 03 | [[03 - Tight Coupling and the DI Design Pattern]] |
| 04 | [[04 - Types of Dependency Injection]] |

## 🟩 3. DI in ASP.NET Core · `05 – 09`

| # | Note |
| :-: | ---- |
| 05 | [[05 - DI in ASP.NET Core]] |
| 06 | [[06 - Framework Services and Application Services]] |
| 07 | [[07 - Important Interfaces and Classes]] |
| 08 | [[08 - Service Lifecycle]] |
| 09 | [[09 - Keyed Services]] |

## 🟧 4. Design Choices · `10 – 12`

| # | Note |
| :-: | ---- |
| 10 | [[10 - Singleton Class over Static Class]] |
| 11 | [[11 - Multi-Tenancy in DI]] |
| 12 | [[12 - Framework Registered Services]] |

## 🟨 5. Runtime Resolution · `13`

| # | Note |
| :-: | ---- |
| 13 | [[13 - Resolve a Service at Startup]] |

## ⬛ Appendix

| # | Note |
| :-: | ---- |
| — | [[Style Snippet]] *(optional CSS for this folder)* |
| — | [[Dependency Injection]] *(original source material)* |

---

> [!tip] How to read this vault
> Every note ends with **Prev / Index / Next** links, so you can walk the whole material sequentially. Each note also carries a `section` property and a `#dependency-injection/...` tag, so you can filter by topic in the **Tags** pane.

> [!info] Styling
> See [[Style Snippet]] for the optional CSS snippet — it is already installed at `.obsidian/snippets/dependency-injection-notes.css` and adds the DI colour palette, card-style headings, coloured code bars and a calmer code palette for this folder.

> [!note] Translation policy
> The original file contained a small amount of Persian text, and it was partly **double-encoded** (UTF-8 bytes read back as Windows-1252), so bullet glyphs and dashes appeared as garbled sequences instead of `●`, `—`, `→`. In these notes **every Persian sentence has been rewritten in English**; the English technical term is kept everywhere, including inside code, tables and diagrams.

> [!info] Related folders
> DI is the glue that makes the **[[04 - The Dependency Rule|Dependency Rule]]** of Clean Architecture work: the WebApi project is the *composition root* where implementations are registered against the interfaces declared by the inner layers. The same built-in container is used throughout the **[[00 - Index|Clean Architecture]]** and **[[00 - Index|Entity Framework]]** notes — e.g. `AddDbContext` in *[[04 - DbContext Lifetime]]*, interceptors in *[[08 - Interceptors]]*.
> The general design principles behind these notes are in *[[39 - SOLID Principles]]* (the **D** of SOLID is the Dependency Inversion Principle).

#dependency-injection/index
