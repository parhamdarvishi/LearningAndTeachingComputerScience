---
title: Software Design Principles
chapter: 11
section: Language Foundations
tags:
  - golang
  - go
  - solid
  - design
created: 2026-11-15
---

> [!abstract] Chapter 11 — Language Foundations
> Four acronyms that keep Go code maintainable: **SOLID**, **KISS**, **DRY** and **YAGNI**. Go's standard library and its culture (small interfaces, explicit code) are essentially these principles applied.

# 11 — Software Design Principles

## SOLID

> [!quote] From the source
> **SOLID** stands for **S**ingle Responsibility, **O**pen-Closed, **L**iskov Substitution, **I**nterface Segregation, and **D**ependency Inversion. These principles aim to make software designs more **robust**, **scalable** and **maintainable** by focusing on **separation of concerns**, **modularity** and **loosely coupled** components.

| Letter | Principle | How it looks in Go |
| :-: | --------- | ------------------ |
| **S** | Single Responsibility | One package / one type / one job — `http.Request` does not know about your database |
| **O** | Open-Closed | Extend behaviour with **interfaces and embedding**, not by editing the original type |
| **L** | Liskov Substitution | Two implementations of an interface must be **interchangeable**; the caller must not care which one it holds |
| **I** | Interface Segregation | Many tiny interfaces (`io.Reader`, `io.Writer`, `fmt.Stringer`) instead of one fat one |
| **D** | Dependency Inversion | Depend on an **interface you own**, not on a concrete package |

```go
// Dependency inversion, Go style: the consumer defines the interface.
type UserStore interface {
    ByID(ctx context.Context, id string) (User, error)
}

type Service struct { store UserStore }   // depends on the abstraction
func NewService(s UserStore) *Service { return &Service{store: s} }
```

## KISS

> [!quote] From the source
> **KISS** stands for **Keep It Simple, Stupid**. It emphasises the importance of **simplicity in software design**, which leads to easier **maintenance, debugging and testing**.

> [!example] KISS in Go
> - Prefer a `for` loop over a clever generic pipeline.
> - Prefer an explicit `if err != nil { return err }` chain over a custom error-framework.
> - Prefer the standard library over a dependency, when the difference is small.

## DRY

> [!quote] From the source
> **DRY** stands for **Don't Repeat Yourself**. It encourages software developers to **avoid duplication of code**, which can lead to **inconsistencies and maintenance issues**.

> [!warning] DRY has a Go-shaped caveat
> Go's standard library adds:
> - **A little copying is better than a little dependency.**
> - **Duplication is far cheaper than the wrong abstraction.**
>
> Repeating three lines in two packages is fine. Coupling two packages together through a shared helper "just in case" is not.

## YAGNI

> [!quote] From the source
> **YAGNI** stands for **You Ain't Gonna Need It**. It advises developers to **avoid adding unnecessary features or functionality** to software designs, as they can **complicate the codebase** and **increase maintenance costs**.

> [!tip] YAGNI decides interface size
> Do not pre-create `Repository`, `Factory` and `Strategy` layers "for the future". Write the concrete type; extract an interface **when a second implementation actually appears** (usually when you write the test double).

## Applying all four together

```text
        ┌── KISS ──────────────► smallest thing that works
        │
Design ─┼── YAGNI ─────────────► do not build the future today
        │
        ├── DRY ───────────────► no duplicated logic (but copy > wrong abstraction)
        │
        └── SOLID ─────────────► small interfaces, one reason to change
```

> [!success] The Go standard library as a case study
> `io.Reader` / `io.Writer` are **single-purpose** (S, I), implementations are **interchangeable** (L), new behaviour comes from **wrapping** (O), and consumers declare exactly the interface they need (D). That is SOLID without the ceremony.

---

**Prev:** [[10 - Programming Paradigms]] · **Index:** [[00 - Index]] · **Next:** [[12 - Hello World]]

#go/foundations/design
