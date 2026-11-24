---
title: Functions, Methods and Errors
chapter: 18
section: Functions and Behaviour
tags:
  - golang
  - go
  - functions
  - methods
  - errors
created: 2026-11-15
---

> [!abstract] Chapter 18 — Functions and Behaviour
> A **function** is standalone; a **method** is a function with a **receiver** bound to a type. And because Go has **no exceptions**, every fallible function returns an **`error`** as its last value — errors are values, not control flow.

# 18 — Functions, Methods and Errors

## Function vs method

> [!quote] From the source
> - A **function** is **standalone** — it is not associated with any struct or custom type.
> - A **method** is a function with a **receiver**. The receiver connects the method to a specific type (struct, alias, etc.). Methods provide a way to add **behaviour to user-defined types**.

```go
// function — no receiver
func Add(a, b int) int { return a + b }

// method — has a receiver (u User)
type User struct{ Name string }
func (u User) Greet() string { return "Hello, " + u.Name }
```

> [!quote] From the source (translated)
> - If the first letter of a method is **uppercase**, it can be used **outside the package**; if it is **lowercase**, it is package-private.
> - It is **recommended** that methods always carry a **comment**.

```go
// Greet returns a greeting for the user.
func (u User) Greet() string { return "Hello, " + u.Name }   // exported → usable outside the package

// greet is internal to this package.
func (u User) greet() string { return "hi " + u.Name }        // unexported
```

## When to use which

> [!quote] From the source
> **Use a method when:**
> - Behaviour **belongs** to a struct / type
> - You want **encapsulation**
> - You are designing **APIs or libraries**
> - You need **interfaces** (very important in Go)
>
> **Use a function when:**
> - Logic is **generic**
> - It is **not tied** to a specific type

> [!info] When a function has a receiver, that function is called a **method**.

| | Function | Method |
| -- | -------- | ------ |
| Syntax | `func Name(...)` | `func (r T) Name(...)` |
| Belongs to a type | ❌ | ✅ |
| Can satisfy an interface | ❌ | ✅ |
| Typical use | helpers, pure logic | behaviour of `User`, `Order`, `Money` |

## Two kinds of receiver

> [!quote] From the source
> - **value receivers** — `func (u User) …`
> - **pointer receivers** — `func (u *User) …`

```go
func (u User)  WithName(n string) User { u.Name = n; return u }  // value: returns a NEW value
func (u *User) SetName(n string)      { u.Name = n }             // pointer: MUTATES the existing value
```

> [!quote] The decision rule (from the source)
> After declaring a new type, answer this question before declaring methods: **does adding or removing something from a value of this type need to create a new value, or mutate the existing one?**
> - If the answer is **create a new value** → use **value receivers**.
> - If the answer is **mutate** the value → use **pointer receivers**.
>
> This also applies to how values of this type should be passed to other parts of your program. **Be consistent.** The idea is not to focus on what the method does with the value, but on what the **nature of the value** is.

| Value receiver | Pointer receiver |
| -------------- | ---------------- |
| Works on a **copy** | Works on the **original** |
| Safe for concurrent reads | Can mutate shared state |
| Small, immutable-style types (`time.Time`, `Money`) | Larger structs, caches, counters, `sync.Mutex` |
| Implements an interface **and** so does `*T` | Only `*T` implements it ⚠️ |

> [!warning] Mixing receivers breaks interfaces
> If a type has **any** pointer-receiver method, use pointer receivers for **all** methods. Otherwise the type and its pointer implement **different** interface sets, and passing a value where the interface is expected fails at compile time.

## Exceptions

> [!quote] From the source
> - Go **does not have exception handling**.
> - Instead of exceptions, it has **errors**.

```go
func Divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("division by zero")
    }
    return a / b, nil
}

v, err := Divide(10, 0)
if err != nil {
    log.Printf("failed: %v", err)   // errors are just values — check them
}
```

## `fmt.Errorf` vs `errors.New`

> [!quote] From the source (translated)
> `fmt.Errorf` is used **more often** when we want to show **formatted text** inside the error.

```go
// static message → errors.New
var ErrNotFound = errors.New("user not found")

// message with values → fmt.Errorf
return fmt.Errorf("user %q not found in region %q", id, region)

// wrap an existing error → %w keeps the chain intact
return fmt.Errorf("load user: %w", err)

// the caller can then test the chain
if errors.Is(err, ErrNotFound) { /* ... */ }
var vErr *ValidationError
if errors.As(err, &vErr) { /* ... */ }
```

| | `errors.New` | `fmt.Errorf` |
| -- | ------------ | ------------ |
| Message | static | formatted (`%s`, `%d`, `%w`) |
| Wrapping | ❌ | ✅ with `%w` |
| Use for | sentinel errors | contextual errors |

> [!tip] Practical conventions
> 1. `error` is always the **last** return value.
> 2. Wrapping with `%w` preserves the chain — use it unless you deliberately want to hide the cause.
> 3. `panic` is **not** error handling; it is for programmer errors and unrecoverable states.

> [!example] The exercise referred to in the source
> The material points to **`WorkWithErrors-008`** in the course source code for runnable error-handling examples. There is no Go module in this vault, so the snippets above are the complete, runnable equivalents.

## Parameters and return values — quick reference

```go
func Sum(nums ...int) int                     // variadic
func Split(s string) (string, string)         // multiple returns
func Parse(s string) (v int, err error)       // named returns
func Map[T, R any](in []T, f func(T) R) []R   // generics (Go 1.18+)
```

---

**Prev:** [[17 - Constants and iota]] · **Index:** [[00 - Index]] · **Next:** [[19 - Interfaces, Embedding and defer]]

#go/functions/methods
