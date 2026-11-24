---
title: Types and Type Conversion
chapter: 16
section: Variables and Types
tags:
  - golang
  - go
  - types
  - conversion
created: 2026-11-15
---

> [!abstract] Chapter 16 — Variables and Types
> Go has a **small, fixed set of built-in types**. Because it is statically typed, **no implicit conversions exist** — every cross-type operation must be an explicit conversion, which is exactly what prevents a whole class of bugs.

# 16 — Types and Type Conversion

## Basic types

> [!quote] From the source
> ```go
> bool
> string
> int  int8  int16  int32  int64
> uint uint8 uint16 uint32 uint64 uintptr
> byte    // alias for uint8
> rune    // alias for int32 — represents a Unicode code point
> float32 float64
> complex64 complex128
> ```

| Category | Types |
| -------- | ----- |
| Boolean | `bool` |
| Text | `string` |
| Signed integers | `int`, `int8`, `int16`, `int32`, `int64` |
| Unsigned integers | `uint`, `uint8`, `uint16`, `uint32`, `uint64`, `uintptr` |
| Aliases | `byte` = `uint8`, `rune` = `int32` |
| Floating point | `float32`, `float64` |
| Complex | `complex64`, `complex128` |

## Sizes and the `int` trap

> [!quote] From the source
> The `int`, `uint` and `uintptr` types are usually **32 bits wide on 32-bit systems** and **64 bits wide on 64-bit systems**. When you need an integer value you should use `int` **unless you have a specific reason** to use a sized or unsigned integer type.

> [!warning] Very important
> `Go int` = **platform-dependent** (32 or 64 bits). For a fixed size use **`int32`** or **`int64`**.
>
> `int` and `uint` both contain the **same size** on a given platform — either 32 or 64 bit.

| Type | Size | Range (approx.) |
| ---- | ---- | --------------- |
| `int8` | 8 bit | −128 … 127 |
| `int16` | 16 bit | −32 768 … 32 767 |
| `int32` / `rune` | 32 bit | −2.1 × 10⁹ … 2.1 × 10⁹ |
| `int64` | 64 bit | −9.2 × 10¹⁸ … 9.2 × 10¹⁸ |
| `int` | 32 **or** 64 bit | platform dependent ⚠️ |
| `uint8` / `byte` | 8 bit | 0 … 255 |
| `uint` | 32 **or** 64 bit | platform dependent ⚠️ |
| `float32` | 32 bit | ~7 significant digits |
| `float64` | 64 bit | ~15 significant digits |

> [!tip] Choosing a floating type
> `float64` is the default — all `math` functions take and return it. Use `float32` only when memory or wire size matters (graphics, large arrays, protobuf `float`).

## C# ↔ Go type mapping

> [!example] Integers
> | C# | Go | Note |
> | -- | -- | ---- |
> | `byte` | `byte` (`uint8`) | same meaning |
> | `sbyte` | `int8` | |
> | `short` | `int16` | |
> | `ushort` | `uint16` | |
> | `int` | `int32` **or** `int` | C# `int` is **always** 32-bit; Go `int` is platform sized |
> | `uint` | `uint32` **or** `uint` | |
> | `long` | `int64` | |
> | `ulong` | `uint64` | |
> | `nint` / `nuint` | `int` / `uint` | closest equivalent |
> | `char` | `rune` / `string` | C# `char` is UTF-16; Go `rune` is a code point |

> [!example] Floating point
> | C# | Go |
> | -- | -- |
> | `float` | `float32` |
> | `double` | `float64` |
> | `decimal` | **no equivalent** — use `float64`, `big.Float` or an integer in minor units |

## Type conversion

> [!quote] From the source
> A conversion is written as `T(v)`:
> ```go
> var i int = 42
> var f float64 = float64(i)   // int   → float64
> var j int     = int(f)       // float64 → int  (truncates toward zero!)
> ```

### The conversion table you need

| Conversion | Code |
| ---------- | ---- |
| smaller → bigger | `int64(int32Value)` |
| bigger → smaller | `int32(int64Value)` ⚠️ may truncate |
| string → int | `n, err := strconv.Atoi(s)` |
| int → string | `s := strconv.Itoa(n)` |
| struct → JSON | `b, err := json.Marshal(v)` |
| JSON → struct | `err := json.Unmarshal(b, &v)` |

> [!quote] Note from the source
> - **Atoi** = **A**SCII **to** **i**nteger
> - **Itoa** = **i**nteger **to** **ASCII**

```go
n, err := strconv.Atoi("42")     // n = 42
s := strconv.Itoa(42)            // s = "42"

// ParseInt gives you control over bit size and base:
v, err := strconv.ParseInt("ff", 16, 64)   // base 16, 64-bit → 255
```

> [!warning] `string(65)` is **not** `"65"`
> `string(intValue)` converts a **code point**, so `string(65)` is `"A"`. To turn a number into its digits use **`strconv.Itoa`**. This is the single most common Go beginner bug.

### Illegal vs legal mixing

```go
var1 := 10      // int
var2 := 10.5    // float64

// illegal:
// var3 := var1 + var2      // mismatched types int and float64

// legal:
var3 := var1 + int(var2)    // 20 — float64 truncated to 10 first
```

> [!danger] Truncation is silent
> `int(10.9)` is `10`, and `int32(aLargeInt64)` wraps around. Go never warns you. Use explicit bounds checks or `math.Round` when it matters.

## Type alias vs defined type

> [!quote] From the source
> `type aliasName aliasTo` — for example `type float float64`.

```go
type Celsius float64          // a NEW defined type — not interchangeable with float64
type MyInt = int              // an ALIAS — 100% identical to int

var c Celsius = 21.5
// var f float64 = c          // illegal
var f float64 = float64(c)    // legal — explicit conversion

func (c Celsius) ToF() float64 { return float64(c)*9/5 + 32 }   // methods allowed on defined types
```

| | `type X T` (defined) | `type X = T` (alias) |
| -- | -------------------- | -------------------- |
| Identical to `T`? | ❌ needs conversion | ✅ yes |
| Can have methods? | ✅ yes | ❌ no |
| Use for | Domain types (`Celsius`, `UserID`, `Money`) | Incremental refactoring |

> [!tip] Domain types pay off
> `type UserID int64` means you cannot accidentally pass a `ProductID` — the compiler stops you. It costs one conversion at the boundary and saves a production incident.

---

**Prev:** [[15 - Variables and Zero Values]] · **Index:** [[00 - Index]] · **Next:** [[17 - Constants and iota]]

#go/types/conversion
