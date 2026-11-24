---
title: Interfaces, Embedding and defer
chapter: 19
section: Functions and Behaviour
tags:
  - golang
  - go
  - interface
  - embedding
  - defer
created: 2026-11-15
---

> [!abstract] Chapter 19 — Functions and Behaviour
> **Interfaces** are Go's polymorphism: a type *declares* behaviour, and any type that has those methods satisfies it **implicitly**. **Type embedding** reuses behaviour without inheritance. **`defer`** guarantees cleanup when a function returns.

# 19 — Interfaces, Embedding and defer

## Interface

> [!quote] From the source
> Polymorphism is the ability to write code that can take on **different behaviour** through the **implementation of types**. Once a type implements an interface, an entire world of functionality opens up to values of that type.
>
> Interfaces are types that **just declare behaviour**. This behaviour is never implemented by the interface type directly, but by **user-defined types via methods**.

```go
type Speaker interface {
    Speak() string
}

type Human struct{ Name string }
func (h Human) Speak() string { return "Hi, I am " + h.Name }

type Parrot struct{}
func (Parrot) Speak() string { return "Squawk!" }

func Announce(s Speaker) { fmt.Println(s.Speak()) }   // polymorphism

Announce(Human{Name: "Parham"})   // Hi, I am Parham
Announce(Parrot{})                // Squawk!
```

> [!quote] From the source (translated)
> Let's explain this with an example. We say: **anything that can `speak` is a `speaker`.** That thing can be a **human** or a **parrot**.
>
> In Go there is **no need to state statically** that the `Human` type is a `speaker` — the relationship is determined **by the method name itself**. If it has `Speak()`, it is a `Speaker`.

> [!info] Implicit satisfaction — the defining Go idea
> There is **no `implements` keyword**. The compiler checks structurally: *does the type have all the methods?* Then it satisfies the interface. That is why `io.Writer` can be implemented by `os.File`, `bytes.Buffer` and your own type without any of them knowing `io.Writer` exists.

| Small interface | Standard library | Methods |
| --------------- | ---------------- | ------- |
| `fmt.Stringer` | `fmt` | `String() string` |
| `io.Reader` | `io` | `Read([]byte) (int, error)` |
| `io.Writer` | `io` | `Write([]byte) (int, error)` |
| `error` | builtin | `Error() string` |
| `sort.Interface` | `sort` | `Len`, `Less`, `Swap` |

> [!tip] The Go proverb
> **The bigger the interface, the weaker the abstraction.** Prefer interfaces with **one or two methods** — `io.Reader` has one and powers half the standard library.

> [!warning] Accept interfaces, return structs
> Functions should **accept** interfaces (flexible, testable) and **return** concrete types (callers keep access to every method). Returning an interface hides information the caller may need.

> [!danger] The typed-nil trap
> ```go
> var err *MyError = nil
> var e error = err
> fmt.Println(e == nil)   // false! — the interface holds a type + a nil value
> ```
> A non-nil interface wrapping a nil pointer is **not** `nil`. Return an explicit `nil` from your error paths.

## Type embedding

> [!quote] From the source
> Go allows you to take existing types and both **extend** and **change** their behaviour. This capability is important for **code reuse** and for changing the behaviour of an existing type to suit a new need. This is accomplished through **type embedding**.

```go
type Animal struct{ Name string }
func (a Animal) Describe() string { return "I am " + a.Name }

type Dog struct {
    Animal        // embedded — NOT a field name: promoted methods + fields
    Breed string
}

d := Dog{Animal: Animal{Name: "Rex"}, Breed: "Husky"}
fmt.Println(d.Describe())   // "I am Rex" — promoted from Animal
fmt.Println(d.Name)         // promoted field
```

> [!example] Embedding an interface
> ```go
> type Logger interface{ Log(msg string) }
>
> type Service struct {
>     Logger          // embedding the interface: Service now has Log()
> }
>
> svc := Service{Logger: zapLogger}   // plug in any implementation
> svc.Log("started")
> ```
> This is how you build middleware and decorators in Go — see [[23 - OOP in Go vs CSharp]].

> [!info] Embedding ≠ inheritance
> - The embedded type is **not** a base class, and `Dog` **is not** an `Animal`.
> - It is **composition with method promotion** — the same method set, no vtable hierarchy, no `override` keyword.
> - Overriding happens simply by **declaring a method with the same name** on the outer type.

## `defer`

> [!quote] From the source
> In Go, `defer` schedules a function call to run **when the surrounding function returns**.

```go
func readFile(path string) error {
    f, err := os.Open(path)
    if err != nil { return err }
    defer f.Close()          // runs even on the error path or a panic

    // ... use f ...
    return nil
}
```

| `defer` rule | Detail |
| ------------ | ------ |
| Order | **LIFO** — last deferred runs first |
| Arguments | evaluated **immediately**, not at call time |
| Runs on | normal return **and** panic unwinding |
| Cost | negligible (open-coded in modern Go) |
| Use for | `Close`, `Unlock`, `Rollback`, `Flush`, timing |

```go
// argument evaluation happens now, not later:
for i := 0; i < 3; i++ {
    defer fmt.Println(i)     // prints 2, 1, 0
}

// classic pitfalls
f, _ := os.Create("x.txt")
defer f.Close()              // good
// defer f.Close() inside a long loop → leaks until the function returns
```

> [!tip] `defer` + named returns for error handling
> ```go
> func do() (err error) {
>     tx, _ := db.Begin()
>     defer func() {
>         if err != nil { tx.Rollback() } else { err = tx.Commit() }
>     }()
>     return work(tx)
> }
> ```
> This is the standard Go transaction pattern.

---

**Prev:** [[18 - Functions, Methods and Errors]] · **Index:** [[00 - Index]] · **Next:** [[20 - Concurrency, Standard Library and HTTP]]

#go/functions/interfaces
