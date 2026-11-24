---
title: Constants and iota
chapter: 17
section: Variables and Types
tags:
  - golang
  - go
  - constants
  - iota
created: 2026-11-15
---

> [!abstract] Chapter 17 — Variables and Types
> **Constants** are compile-time values declared with `const`. When the values are a sequential list, **`iota`** generates them one by one — the idiomatic way to write enumerations in Go, since Go has no `enum` keyword.

# 17 — Constants and iota

## Constants

> [!quote] From the source
> - Constants are declared like variables, but with the **`const`** keyword.
> - Constants can be **character, string, boolean or numeric** values.
> - Constants **cannot** be declared using the `:=` syntax.

```go
const MaxRetries = 3
const ServiceName = "billing"
const Enabled = true

const (
    StatusOK       = 200
    StatusNotFound = 404
)
```

| Rule | Detail |
| ---- | ------ |
| Declared with | `const` (never `:=`) |
| Allowed types | numbers, strings, booleans, runes |
| Evaluated | at **compile time** |
| Addressable? | ❌ no `&const` |
| Changeable? | ❌ never |

> [!info] Why constants are more than "read-only variables"
> A constant has **no storage** in the binary. Its value is inlined at every use site, so arithmetic on constants happens **at compile time** — `const Big = 1 << 40` costs nothing at run time.

## iota

> [!quote] From the source (translated)
> `iota` is used when we want a **list of constants** and want them to be **incremented one by one**.
>
> Predefined limited values:
> ```go
> const (
>     a = iota   // a == 0
>     b = iota   // b == 1
>     c = iota   // c == 2
>     d          // d == 3  (implicitly d = iota)
> )
> ```

```go
const (
    _        = iota   // 0 — skip
    KB int64 = 1 << (10 * iota)   // 1 << 10
    MB                            // 1 << 20
    GB                            // 1 << 30
    TB                            // 1 << 40
)
fmt.Println(KB, MB, GB, TB)       // 1024 1048576 1073741824 1099511627776
```

> [!example] Enumerations the Go way
> ```go
> type OrderStatus int
>
> const (
>     StatusPending OrderStatus = iota  // 0
>     StatusPaid                        // 1
>     StatusShipped                     // 2
>     StatusCancelled                   // 3
> )
>
> // Optional: make logs readable
> func (s OrderStatus) String() string {
>     return [...]string{"Pending", "Paid", "Shipped", "Cancelled"}[s]
> }
> ```

| `iota` behaviour | Result |
| ---------------- | ------ |
| Restarts at `0` | in every new `const` block |
| Increments | per **line** inside the block, not per identifier |
| Repeats the last expression | when the line only lists a name |
| `_ = iota` | skips a value (useful to make `0` invalid) |

> [!warning] `iota` is not a run-time value
> You cannot use it outside a `const` block, and you cannot print it directly (`fmt.Println(iota)` is a compile error). It only exists **while the constant declaration is being evaluated**.

> [!tip] Enumerations and JSON
> `iota`-based types serialise as numbers by default. If your API should emit `"Paid"` instead of `1`, add the `MarshalJSON` / `UnmarshalJSON` pair (or a `String()` method plus a custom marshaller) — see [[24 - Data Structures - Arrays, Slices and Maps]] for the JSON tags themselves.

---

**Prev:** [[16 - Types and Type Conversion]] · **Index:** [[00 - Index]] · **Next:** [[18 - Functions, Methods and Errors]]

#go/types/constants
