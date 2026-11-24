---
title: Component vs Code
chapter: 7
section: Components
tags:
  - c4-model
  - component
  - code
  - programming-languages
created: 2026-11-15
---

> [!abstract] Chapter 7 — Components
> A component is **one level of abstraction above the code-level building blocks** of whatever language you use. What a component *is made of* depends on the **programming paradigm**.

# 7 — Component vs Code

> [!quote] Verbatim
> A component is a way to **step up one level of abstraction** from the code-level building blocks that you have in the programming language that you're using.

## The mapping per paradigm

| Paradigm | Languages | What a component is made of |
| -------- | --------- | --------------------------- |
| **Object-oriented** | Java, C#, C++, etc | A component is made up of **classes and interfaces**. |
| **Procedural** | C, etc | A component could be made up of **a number of C files in a particular directory**. |
| **JavaScript** | JavaScript | A component could be a **JavaScript module**, which is made up of **a number of objects and functions**. |
| **Functional** | F#, Haskell, etc | A component could be a **module** (a concept supported by languages such as F#, Haskell, etc), which is a **logical grouping of related functions, types, etc**. |

## One idea, four shapes

```text
               COMPONENT  "Accounts"
    ┌───────────────────────────────────────────────┐
    │  OOP       ─►  IAccountsService + AccountsService
    │                  + Account + IAccountRepository
    │  C         ─►  src/accounts/*.c  (*.h)
    │  JS        ─►  import * as accounts from "./accounts"
    │  F#        ─►  module Accounts
    └───────────────────────────────────────────────┘
             ▼
           CODE   (classes, interfaces, enums,
                   functions, objects, files…)
```

> [!info] The constant
> The **word** for the code element changes with the language; the **level** does not. A component is always "one zoom step below the container, one zoom step above the individual symbols you write".

> [!tip] Why this matters for reviews
> In an **architecture review** you argue about components, not about files. Nobody cares whether `AccountsService.cs` is in `Services/` or `Accounts/` — they care whether "Accounts" is allowed to talk to "Payments" directly or only through an interface.

> [!warning] Do not let the folder structure decide
> It is tempting to say "one folder = one component". That accidentally turns your **solution layout** into your **architecture**. Layout is an orthogonal packaging concern (see [[06 - Component]]); the component boundary is about **responsibility and interface**.

> [!info] Next
> The last and deepest level → [[08 - Code]].

---

**Prev:** [[06 - Component]] · **Index:** [[00 - Index]] · **Next:** [[08 - Code]]

#c4-model/component-code
