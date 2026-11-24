---
title: Software Architecture Patterns
chapter: 79
section: Architecture
tags:
  - rest-api
  - aspnet-core
  - architecture
  - design-patterns
created: 2026-11-14
---

> [!abstract] Chapter 79 — Architecture
> Five UI/application architecture patterns compared: **MVC**, **MVP**, **MVI**, **MVVM**, **VIPER**.

# 79 — Software Architecture Patterns

## The five patterns

| Pattern | Full name | Core idea |
| ------- | --------- | --------- |
| **MVC** | Model–View–Controller | Three layers, controller updates model and view |
| **MVP** | Model–View–Presenter | Presenter mediates between view and model |
| **MVI** | Model–View–Intent | Unidirectional flow driven by user intents |
| **MVVM** | Model–View–ViewModel | Two-way binding to a view model |
| **VIPER** | View–Interactor–Presenter–Entity–Router | Five layers for large applications |

## Comparison

| Aspect | MVC | MVP | MVI | MVVM | VIPER |
| ------ | --- | --- | --- | ---- | ----- |
| Layers | 3 | 3 | 3 | 3 | **5** |
| Data flow | Two-way | Two-way (via presenter) | **Unidirectional** | Two-way binding | Modular, routed |
| Testability | Medium | **High** | **High** | High | **High** |
| Boilerplate | Low | Medium | Medium | Medium | **High** |
| Best fit | Web apps | Desktop/UI with heavy logic | Reactive UIs | Data-binding frameworks | Massive apps |

## Decision guide

```text
Small app, simple screens        → MVC
Needs testable presentation      → MVP
Reactive, state-driven UI        → MVI
Framework with data binding      → MVVM
Huge app, many teams, many flows → VIPER
```

> [!info] Which ones matter for an API?
> For a pure REST API, **none of them directly** — they describe UI architecture. What transfers is the underlying principle: **separate orchestration from business rules**. In an ASP.NET Core API that maps to **thin controllers → application services → domain model** (see [[53 - CQRS Pattern]]).

> [!warning] Pattern ≠ architecture
> Adopting a pattern name does not produce good structure. A "MVC" project where the controller talks to EF Core directly is still a tightly coupled app.

---

**Prev:** [[78 - SSL vs TLS (Part 3)]] · **Next:** [[80 - MVC]]

#rest-api/architecture
