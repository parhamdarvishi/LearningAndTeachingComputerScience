---
title: Value vs Reference Types and Pointers
chapter: 22
section: Runtime and the Standard Library
tags:
  - golang
  - go
  - pointers
  - value-semantics
  - reference-types
created: 2026-11-15
---

> [!abstract] Chapter 22 — Runtime and the Standard Library
> Go has **value types** (copied on assignment) and a small set of **reference types** (slice, map, channel, interface, function) whose *header value* is copied while the **underlying data structure is shared**. Pointers make the distinction explicit.

# 22 — Value vs Reference Types and Pointers

## Pointers

> [!quote] From the source
> - Go has pointers. A **pointer holds the memory address of a value**.
> - The type **`*T`** is a pointer to a `T` value. Its **zero value is `nil`**.
> - The **`&`** operator generates a pointer to its operand.

```go
var p *int          // nil pointer — points nowhere
i := 42
p = &i              // p holds the address of i
fmt.Println(*p)     // 42 — dereference reads through the pointer
*p = 100            // writes through the pointer
fmt.Println(i)      // 100
```

> [!warning] There is no pointer arithmetic
> Unlike C, you cannot do `p++` on a `*int` or cast arbitrary addresses. This is a large part of Go's memory safety — combined with the garbage collector, a pointer can never point to freed memory.

## Reference types vs value types

> [!quote] From the source
> **Reference types** in Go are the set of **slice, map, channel, interface and function types**. When you declare a variable from one of these types, the **value** that's created is called a **header value**. Technically, **a string is also a reference type value**.
>
> All the different header values from the different reference types contain a **pointer to an underlying data structure**. Each reference type also contains a set of **unique fields** used to manage the underlying data structure.
>
> **You never share reference type values** — because the header value is designed to be **copied**. The header value contains a pointer; therefore you can pass a **copy** of any reference type value and share the underlying data structure **intrinsically**.

```text
VALUE TYPE  (int, bool, struct, array)
   a := b            → the WHOLE value is copied

REFERENCE TYPE (slice, map, chan, func, interface, string)
   header = { pointer, len, cap, … }
   a := b            → the HEADER is copied,
                       both point to the SAME underlying data
```

| Type | Kind | Assignment copies |
| ---- | ---- | ----------------- |
| `int`, `float64`, `bool`, `rune` | value | the value |
| `struct` | value | all fields (shallow) |
| `array` `[5]int` | value | all elements |
| `string` | reference-like | header (ptr + len) — immutable |
| `slice` `[]T` | reference | header (ptr + len + cap) |
| `map` | reference | header (ptr to hmap) |
| `chan` | reference | header (ptr) |
| `func` | reference | header (ptr to closure) |
| `interface` | reference | header (type + data) |
| `*T` | pointer | the address |

```go
func modifySlice(s []int) { s[0] = 99 }        // visible to the caller
func appendSlice(s []int) { s = append(s, 1) } // NOT visible — the header was copied

func modifyArray(a [3]int) { a[0] = 99 }       // NOT visible — a copy
func modifyPtr(p *[3]int) { p[0] = 99 }        // visible
```

> [!danger] The classic slice surprise
> `append` inside a function cannot change the caller's **length**, because only the header was copied. Return the new slice, or pass a pointer to the slice.

## Create a value instance vs a reference instance

> [!quote] From the source
> **Use a pointer (`&Person{}`) when:**
> - Struct is **large**
> - You want to **modify it in functions**
> - Methods use **pointer receivers**
> - **Performance matters** (avoid copying)
>
> **Use a value (`Person{}`) when:**
> - Struct is **small**
> - **Immutable-style** usage
> - **Simpler logic**

> [!quote] `&Person{}` vs `*Person`
> - `var p *Person` → the **pointer exists**, the object does **NOT**
> - `p := &Person{}` → the pointer exists, the object **exists**
> - `p := Person{}` → the object exists, the **pointer does NOT**

```go
var a *Person      // nil: no object at all
b := &Person{}     // allocated, zero-valued object behind a pointer
c := Person{}      // the object itself (on the stack, usually)
```

> [!tip] When in doubt
> Start with **values**. Move to pointers when the value is large (rough rule: more than ~3–4 words), must be mutated, or must be shared. Consistency across a type's methods matters more than saving a byte.

## Script scenarios (exercises from the source)

> [!example] Small programs to practise these ideas
> - **Health-check multiple services:** call APIs and report unhealthy services.
> - **Docker container monitor:** check running containers.
> - **Log analyzer:** read logs and find errors.
> - **Disk-space monitor:** check disk usage and alert.
> - **Infrastructure / API agent:** run a background monitoring agent.

```go
// Health-check — value vs reference in practice
type Service struct {
    Name string
    URL  string
}

func (s Service) Check() bool {                      // value receiver: read-only
    resp, err := http.Get(s.URL)
    if err != nil { return false }
    defer resp.Body.Close()
    return resp.StatusCode == http.StatusOK
}

func report(services []Service) []string {           // slice = reference type
    var down []string                                // nil slice — appendable
    for _, s := range services {
        if !s.Check() {
            down = append(down, s.Name)
        }
    }
    return down
}
```

> [!success] Why these exercises are good
> Each one touches a **reference type** (slice/map for results), an **error path**, and a **decision about value vs pointer** (immutable inputs vs mutable state). That is the whole chapter in miniature.

---

**Prev:** [[21 - Built-in Functions and nil]] · **Index:** [[00 - Index]] · **Next:** [[23 - OOP in Go vs CSharp]]

#go/runtime/pointers
