---
title: Built-in Functions and nil
chapter: 21
section: Runtime and the Standard Library
tags:
  - golang
  - go
  - builtin
  - nil
  - range
created: 2026-11-15
---

> [!abstract] Chapter 21 — Runtime and the Standard Library
> Go has roughly **fifteen built-in functions** you can call without importing anything: length and capacity, allocation, type conversion, error recovery and complex numbers. And everything that "has no value" in Go is **`nil`**.

# 21 — Built-in Functions and nil

## Basic functions

> [!quote] From the source
> - **`len()`** — returns the **length** of an array, slice, string or map.
> - **`cap()`** — returns the **capacity** of an array, slice or channel.
> - **`new()`** — allocates memory and returns a **pointer** to the zero-initialised value of the specified type.
> - **`make()`** — initialises and returns a **slice, map or channel**.

```go
len("hello")                    // 5
cap(s)                          // capacity of the underlying array
p := new(int)                   // *int, points to 0
m := make(map[string]int, 16)   // initialised, with a size hint
ch := make(chan int, 10)        // buffered channel
```

| | `new(T)` | `make(T, …)` |
| -- | -------- | ------------ |
| Returns | `*T` | `T` (not a pointer) |
| Works for | **any** type | only slice, map, channel |
| Initialised | zero value | ready to use |
| Example | `p := new(User)` | `s := make([]int, 0, 8)` |

> [!danger] `make` and `new` are not interchangeable
> `new([]int)` gives you a **pointer to a nil slice** — rarely what you want. `make([]int, 0)` gives you a usable, empty slice.

## Type conversion functions

> [!quote] From the source
> **Type conversion functions:** `int()`, `float64()`, `string()`.

```go
int(3.9)               // 3     — truncates
float64(7)             // 7
string(65)             // "A"   — code point, NOT "65"
string([]byte("hi"))   // "hi"  — the useful case
```

> [!warning] `string(int)` is a trap
> Use `strconv.Itoa(65)` → `"65"`. The `string()` builtin converts a **rune**, not a number. See [[16 - Types and Type Conversion]].

## Error handling functions

> [!quote] From the source
> Go offers mechanisms to handle runtime errors effectively:
> - **`panic()`** — stops normal execution and begins **unwinding the stack**.
> - **`recover()`** — regains control of a **panicking goroutine**.

```go
func safe(fn func()) (err error) {
    defer func() {
        if r := recover(); r != nil {
            err = fmt.Errorf("recovered: %v", r)
        }
    }()
    fn()
    return nil
}
```

> [!warning] `recover()` only works inside a deferred function
> Called anywhere else it returns `nil`. And `recover` in a goroutine cannot rescue the parent — **each goroutine must recover on its own**, otherwise the whole process crashes.

### `panic`

> [!quote] From the source (translated)
> `panic` means the program has entered an **abnormal and serious** state and cannot continue normally.
>
> For example, when the **configuration is broken**, the program should simply not come up at all.

```go
cfg, err := loadConfig()
if err != nil {
    panic(fmt.Sprintf("invalid configuration: %v", err))   // fail fast at startup
}
```

| Use `error` | Use `panic` |
| ----------- | ----------- |
| Anything the **caller can handle** | A **programmer bug** (nil map write, index out of range) |
| I/O, network, validation, business rules | Broken invariants at **startup** |
| Returned up the call stack | Unrecoverable state |

## Memory and pointer functions

> [!quote] From the source
> - **`new()`** — allocates memory and returns a pointer to a zero-initialised variable.
> - **`make()`** — initialises slices, maps or channels with the specified **capacity and length**.

## Complex number functions

> [!quote] From the source
> Go provides built-in functions for working with complex numbers:
> - **`complex(real, imag)`** — creates a complex number.
> - **`real(c)`** — extracts the real part.
> - **`imag(c)`** — extracts the imaginary part.

```go
c := complex(3, 4)              // (3+4i)
fmt.Println(real(c), imag(c))   // 3 4
fmt.Println(cmplx.Abs(c))       // 5  — from math/cmplx
```

> [!example] The complete built-in list
> `append`, `cap`, `clear`, `close`, `complex`, `copy`, `delete`, `imag`, `len`, `make`, `max`, `min`, `new`, `panic`, `print`, `println`, `real`, `recover`.

## `nil` in Go

> [!quote] From the source (translated)
> `nil` in Go is the same as `null`. When the value of a variable is `nil`, it means the variable is **empty**, and — for a **pointer** — that it points **nowhere in memory**.

```go
var p *int            // nil pointer
var s []int           // nil slice   — len 0, readable, appendable
var m map[string]int  // nil map     — reading OK, WRITING PANICS
var ch chan int       // nil channel — send/receive block forever
var f func()          // nil func    — calling panics
var i interface{}     // nil interface
```

| Type | `nil`-safe operations | Panics |
| ---- | --------------------- | ------ |
| pointer | comparison | dereference `*p` |
| slice | `len`, `cap`, `range`, `append` | index out of range (len is 0) |
| map | read, `len`, `range`, `delete` | **write** → *assignment to entry in nil map* |
| channel | — | send / receive block forever (deadlock) |
| func | comparison | calling it |

> [!tip] Idiomatic nil handling
> - Return `nil` for "no value" (e.g. a nil `*User` with a nil error).
> - Prefer `len(s) == 0` over `s == nil` for slices — both empty cases are usually fine.
> - Use `make(...)` for maps before writing to them.

## `range`

> [!quote] From the source
> ```go
> strings := []string{"hello", "world"}
> for i, s := range strings {
>     fmt.Println(i, s)
> }
> ```

| Container | `range` yields |
| --------- | -------------- |
| slice / array | index, element |
| string | **byte index**, **rune** |
| map | key, value (*random* order) |
| channel | value (until closed) |
| integer (Go 1.22+) | counter — `for i := range 5` |

```go
for i, r := range "héllo" {
    fmt.Printf("%d:%c ", i, r)   // the byte index jumps by 2 for "é"
}

for k, v := range mapVar { /* random order on purpose */ }

for i := range 3 { fmt.Println(i) }   // 0 1 2  (Go 1.22+)
```

> [!warning] `range` copies the element
> `for _, u := range users { u.Name = "x" }` modifies a **copy**. Iterate by index (`for i := range users { users[i].Name = "x" }`) or store pointers in the slice.

---

**Prev:** [[20 - Concurrency, Standard Library and HTTP]] · **Index:** [[00 - Index]] · **Next:** [[22 - Value vs Reference Types and Pointers]]

#go/runtime/builtins
