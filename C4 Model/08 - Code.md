---
title: Code
chapter: 8
section: Code
tags:
  - c4-model
  - code
  - level-4
created: 2026-11-15
---

> [!abstract] Chapter 8 — Code
> Level **4**. Components are made up of **code elements** built from the basic building blocks of the language — **classes, interfaces, enums, functions, objects, etc**. This is the level you should draw **least often**.

# 8 — Code

> [!quote] Verbatim
> Finally, components are made up of **one or more code elements** constructed with the **basic building blocks of the programming language that you're using** — **classes, interfaces, enums, functions, objects, etc**.

## What level 4 shows

| Building block | Typical language |
| -------------- | ---------------- |
| **Class** | Java, C#, C++, TypeScript, Python… |
| **Interface** | Java, C#, TypeScript, Go (implicit) |
| **Enum** | Java, C#, TypeScript, Rust… |
| **Function** | C, Go, Python, F#, JavaScript… |
| **Object** | JavaScript, Python… |

```text
 Component: "Accounts"
    │
    ├── interface IAccountsService
    │         ├── method OpenAccount(AccountId, Money) : Account
    │         └── method CloseAccount(AccountId) : void
    │
    ├── class AccountsService : IAccountsService
    │         ├── - _repository : IAccountRepository
    │         └── + OpenAccount(...)
    │
    ├── class Account
    │         ├── - _id   : AccountId
    │         └── - _balance : Money
    │
    └── enum AccountStatus { Open, Closed, Frozen }
```

> [!warning] Level 4 is usually a waste of time
> Code-level diagrams **duplicate the source code** and go stale within days. Draw them **only** for something genuinely hard to read from the code — a pattern, a complex algorithm, a risky inheritance hierarchy — and **automate** their generation where you can.

> [!tip] UML is enough
> At level 4 the C4 model does not invent a new notation: a **UML class diagram** is the natural choice. That is what "notation independent" buys you — the levels are the model, the notation is your choice.

> [!info] Next
> Back up to level 1, the diagram type you will actually use every day → [[09 - System Context Diagram]].

---

**Prev:** [[07 - Component vs Code]] · **Index:** [[00 - Index]] · **Next:** [[09 - System Context Diagram]]

#c4-model/code
