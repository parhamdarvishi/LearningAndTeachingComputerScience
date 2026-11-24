---
title: Variables and Zero Values
chapter: 15
section: Variables and Types
tags:
  - golang
  - go
  - variables
  - zero-value
created: 2026-11-15
---

> [!abstract] Chapter 15 — Variables and Types
> A **variable** is a **named storage location** in computer memory. Go is **statically typed**, so every variable has a type that is fixed at declaration — and every variable **starts life with a zero value**, never with garbage.

# 15 — Variables and Zero Values

## What is a variable?

> [!quote] From the source (translated)
> In programming, a **variable** is a **name for a piece of memory** in the computer in which **data** is stored. Variables in programming can be imagined as a **box with a name** inside which information is stored. At any size the program needs, variables can be **created, edited and deleted**.

```text
        name              value
   ┌───────────┐   ┌──────────────────┐
   │   "age"   │──►│  37  (int)       │   ← a named box in memory
   └───────────┘   └──────────────────┘
```

> [!tip] How to think about types (source advice, translated)
> It is recommended to look at values through **Value Type / Reference Type** eyes, and to reason in terms of **Value Semantics / Reference-like types** — and to keep **pointers** in mind. See [[22 - Value vs Reference Types and Pointers]].

## Declaring variables

> [!quote] From the source
> - Golang is **statically typed** — you must specify its data types.
> - **Inside a function**, the `:=` short assignment statement can be used in place of a `var` declaration with implicit type.
> - **Outside a function**, every statement begins with a keyword (`var`, `func`, and so on), so the `:=` construct is **not available**.

```go
var x int = 15      // explicit type + value
var y = 15          // type inferred from the value
var z int           // declared, zero value = 0

func main() {
    x := 15         // short declaration — only inside functions
    name := "Parham"
    _ = name
    fmt.Println(x, y, z)
}
```

| Form | Where | Example |
| ---- | ----- | ------- |
| `var name Type = value` | anywhere | `var port int = 8080` |
| `var name = value` | anywhere | `var port = 8080` |
| `var name Type` | anywhere | `var port int` → `0` |
| `name := value` | **inside functions only** | `port := 8080` |

> [!warning] `:=` outside a function is a syntax error
> Package-level variables must use `var`. `x := 15` at the top of a file fails with *"non-declaration statement outside function body"*.

> [!example] Factored declarations
> `var` (like `import`) can be grouped into a block:
> ```go
> var (
>     host    string = "localhost"
>     port    int    = 8080
>     verbose bool   = true
> )
> ```

## Zero values

> [!quote] From the source
> In Go, all variables are initialized to their **zero value**. For numeric types that value is `0`; for strings it's an **empty string**; for booleans it's `false`; for pointers, the zero value is **`nil`**.

| Type | Zero value |
| ---- | ---------- |
| `int`, `int64`, `uint`, `float64`, … | `0` / `0.0` |
| `string` | `""` (empty, **not** nil) |
| `bool` | `false` |
| pointer (`*T`), `map`, `slice`, `chan`, `func`, `interface` | `nil` |
| `struct` | each field set to **its own** zero value |
| `array` | every element set to its zero value |

```go
var i int        // 0
var s string     // ""
var b bool       // false
var p *int       // nil
var m map[string]int // nil  (reading is fine, writing panics — use make)
var sl []int     // nil  (readable, len 0)
```

> [!info] Why zero values matter
> Because of zero values, **`var` declarations are always safe and idiomatic**. You do not need a constructor that assigns "sane defaults" — an empty struct is valid and usable. This is what makes Go structs easy to serialise (JSON), compare and test.

## Debugging a variable's value

> [!example] `scanf` and the address of a variable
> ```go
> var name string
> fmt.Print("What is the value? ")
> fmt.Scanf("%s", &name)         // "&" = "where is the variable?" — pass its address
> fmt.Println("Hello,", name)
> ```

```text
   stdin ──► fmt.Scanf("%s", &name)
                          │
                          ▼
                  ┌──────────────┐
                  │  name  [  ]  │   ← the variable (a box)
                  └──────────────┘
                          ▲
                     &name = its address
```

> [!warning] Forgetting `&`
> `fmt.Scanf("%s", name)` compiles and then **panics at run time** (`reflect: call of reflect.Value.SetString on zero Value`) or leaves `name` empty. Always pass a pointer to `Scan`-family functions.

## Constants

> [!quote] From the source
> - Constants are declared like variables, but with the **`const`** keyword.
> - Constants can be **character, string, boolean or numeric** values.
> - Constants **cannot** be declared using the `:=` syntax.

```go
const Pi = 3.14159
const Greeting string = "hello"
const Debug = false

const (
    KB = 1024
    MB = KB * 1024
    GB = MB * 1024
)
```

> [!info] Constants are untyped until they need a type
> `const Pi = 3.14159` is an **untyped** floating constant — it can be used wherever any numeric type is expected without a conversion. Declare `const Pi float32 = 3.14159` only when you need to pin the type.

> [!tip] Related: `iota` for enumerated constants
> Consecutive integer constants are generated with `iota` — covered in [[17 - Constants and iota]].

---

**Prev:** [[14 - Packages and Modules]] · **Index:** [[00 - Index]] · **Next:** [[16 - Types and Type Conversion]]

#go/types/variables
