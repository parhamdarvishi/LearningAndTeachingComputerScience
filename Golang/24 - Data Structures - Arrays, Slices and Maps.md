---
title: Data Structures - Arrays, Slices and Maps
chapter: 24
section: Design and Data Structures
tags:
  - golang
  - go
  - array
  - slice
  - map
created: 2026-11-15
---

> [!abstract] Chapter 24 — Design and Data Structures
> Four data structures cover almost everything: **arrays** (fixed size, values), **slices** (dynamic, header + backing array), **maps** (hash tables, reference types) and **structs** (composite values). Understanding the **header** of a slice explains most Go surprises.

# 24 — Data Structures - Arrays, Slices and Maps

> [!quote] From the source
> **4 basic types of data structures in Go:**
> - **Arrays**
> - **Slices**
> - **Maps**
> - **Structs**

## Arrays

> [!quote] From the source
> - **Array**: an **ordered sequence** of elements.
> - **Array**: stores a **fixed number** of elements → `var myArray [size]type`
> - Array size is **limited** (array sizes are **static**).
> - Each element contains the **same type** and can be accessed through a **unique index position**.
> - An array is **consistent and fast**.
> - Arrays **are values** (they are **not** a pointer to the first item). So if you pass an array to a function, it sends **values**.

```go
var a [5]int                  // [0 0 0 0 0] — zero values
b := [3]string{"x", "y", "z"} // length is part of the type
c := [...]int{1, 2, 3}        // length inferred → [3]int

fmt.Println(len(a), cap(a))   // 5 5 — length and capacity are equal for arrays
a[0] = 42
```

> [!warning] Arrays are copied on assignment and on call
> `f(a)` passes a **full copy** — mutating `a` inside `f` does nothing to the caller's array. That is why Go code uses **slices** almost everywhere, and `*[N]T` when you really must pass a large array.

```go
func zero(a [5]int)     { a[0] = 99 }   // no effect for the caller
func zeroPtr(a *[5]int) { a[0] = 99 }   // works
```

> [!info] Two-dimensional arrays
> ```go
> var grid [3][4]int          // 3 rows × 4 columns, all zero
> grid[1][2] = 7
>
> // a "jagged" version using slices
> rows := make([][]int, 3)
> for i := range rows { rows[i] = make([]int, 4) }
> ```

> [!tip] Performance note
> Arrays are contiguous and cache-friendly, and the compiler can keep them on the stack when they do not escape. For fixed small sizes (matrices, hashes, buffers) an array can beat a slice — but prefer a slice for anything that grows.

## Slices

> [!quote] From the source
> - **Slice**: an **ordered sequence** of elements.
> - Manages **collections of data**.
> - Built around the concept of **dynamic arrays**.
> - Slices are **built on top of arrays** and are used **much more often** than arrays.
> - A **slice is a struct** that consists of a **pointer to an array** (plus length and capacity).
> - Because the slice **is a pointer type**, you should **make** it first: `s := make([]int, n)`

```text
        slice header (copied on assignment)
   ┌──────────┬────────┬──────────┐
   │ pointer  │  len   │   cap    │
   └────┬─────┴────────┴──────────┘
        │
        ▼
   ┌────┬────┬────┬────┬────┐
   │ 0  │ 1  │ 2  │ 3  │ 4  │  backing array (shared!)
   └────┴────┴────┴────┴────┘
```

### The ten ways to create a slice

> [!quote] Create a slice — different options (from the source)
> 1. Using the **`make()`** function
> 2. Using a **slice literal**
> 3. From an **array**
> 4. From **another slice**
> 5. Using the **`new()`** function (rarely used)
> 6. Using **`copy()`** with an existing slice
> 7. Using **`append()`**
> 8. **Composite literal** with `new()`
> 9. Convert from an **array pointer**
> 10. Using **type conversion**

```go
s1 := make([]int, 3)                        // 1. [0 0 0]            len 3, cap 3
s1b := make([]int, 0, 16)                   //    empty, cap 16      — best when size is known
s2 := []int{1, 2, 3}                        // 2. slice literal
arr := [5]int{10, 20, 30, 40, 50}
s3 := arr[1:4]                              // 3. from an array      → [20 30 40]
s4 := s2[1:]                                // 4. from a slice       → [2 3]
p := new([]int)                             // 5. *[]int → nil slice (rarely what you want)
s6 := make([]int, len(s2)); copy(s6, s2)    // 6. independent copy
s7 := append([]int{}, s2...)                // 7. append onto an empty slice
s8 := &[]int{1, 2}                          // 8. composite literal with new → *[]int
s9 := (*[3]int)(nil)[:0]                    // 9. array pointer → empty slice
type Ints []int
s10 := Ints(s2)                             // 10. type conversion → Ints
```

> [!danger] The shared-array trap
> ```go
> a := []int{1, 2, 3, 4, 5}
> b := a[1:3]        // b shares the SAME backing array as a
> b[0] = 99
> fmt.Println(a)     // [1 99 3 4 5]  ← a changed!
> ```
> Slicing does **not** copy. Copy explicitly with `copy(dst, src)` or `slices.Clone(s)` (Go 1.21+) when you need independence.

### Length vs capacity

```go
s := make([]int, 2, 5)
fmt.Println(len(s), cap(s))   // 2 5

s = s[:4]                     // reslice up to capacity — no allocation
s = append(s, 1)              // still within cap 5 — no allocation
s = append(s, 2)              // exceeds cap 5 → new array, everything copied
```

| Operation | Effect on `len` | Effect on `cap` |
| --------- | --------------- | --------------- |
| `make([]T, n, c)` | `n` | `c` |
| `append(s, x)` within cap | +1 | unchanged |
| `append(s, x)` over cap | +1 | usually **doubled** (new array) |
| `s[i:j]` | `j-i` | `cap(s)-i` |
| `s[i:j:k]` (3-index) | `j-i` | `k-i` — limits future growth |

## Nil and empty slices

> [!quote] From the source
> Sometimes you may need to declare a **nil slice**. A nil slice is created by **declaring a slice without any initialization**.
>
> A **nil slice is the most common way** you create slices in Go. They can be used with many of the standard library and built-in functions that work with slices. They are useful when you want to represent a slice that **doesn't exist** — for example, when an error occurs in a function that returns a slice.

```go
var nilSlice []int              // nil:   len 0, cap 0, no backing array
emptySlice := []int{}           // empty: len 0, cap 0, non-nil header
made := make([]int, 0)          // empty as well

fmt.Println(nilSlice == nil)    // true
fmt.Println(emptySlice == nil)  // false
```

| | nil slice | empty slice |
| -- | --------- | ----------- |
| `len` / `cap` | 0 / 0 | 0 / 0 |
| `range`, `append` | safe | safe |
| `s == nil` | ✅ true | ❌ false |
| JSON output | `null` | `[]` |
| Meaning | "does not exist" | "exists but is empty" |

> [!tip] Which one to use
> `var s []T` is idiomatic for "no results". For JSON APIs return `[]T{}` when clients expect an array — otherwise they receive `null`. Test with `len(s) == 0` rather than `s == nil`.

## Maps

> [!quote] From the source
> - A **map is a pointer to `runtime.hmap`**.
> - One of the most useful data structures in computer science is the **hash table**: `map[KeyType]ValueType`
>   - **KeyType**: a **comparable** type (no slice, map or function)
>   - **ValueType**: **any** type
> - Map types are **reference types**, like pointers or slices.
> - The `make` function **allocates and initialises** a hash-map data structure and returns a map value that points to it.
> - A map is a **reference type that you're required to `make`** in Go.
> - We use the built-in `make` to create an unbuffered channel as well.

```go
var m map[string]int            // declared — nil, cannot be written
m = make(map[string]int)        // initialised — writable

n := make(map[string][]string, 32)              // with a size hint
g := map[string]int{"go": 2009, "rust": 2010}   // literal

m["a"] = 1
v := m["a"]
v, ok := m["missing"]           // comma-ok idiom: v == 0, ok == false
delete(m, "a")
len(g)                          // 2
```

> [!quote] From the source
> - A map is a data structure that provides you with an **unordered collection of key/value pairs**.
> - You store values into the map **based on a key**. The strength of a map is its ability to **retrieve data quickly** based on the key. A key works like an **index**, pointing to the value associated with it.
> - Even if you store your key/value pairs in the same order, **every iteration over a map could return a different order**. This is because a map is **implemented using a hash table**.

```text
   key ──► hash function ──► bucket index ──► value
   "go"        h("go")           [3]          2009

   internal layout (Go in Action, fig. 4.24):
   ┌────┬────┬────┬────┬────┬────┬────┬────┐
   │ 0  │ 1  │ 2  │ 3  │ 4  │ 5  │ 6  │ 7  │  ← buckets
   └────┴────┴────┴────┴────┴────┴────┴────┘
   keys and values packed together in each bucket
   K = key   V = value   E = empty
```

> [!warning] Map rules you must remember
> - **The key must be comparable** — `[]byte`, `map` and `func` are **not** allowed as keys. `struct` and `array` **are** (if their fields are comparable).
> - **Iteration order is random by design** — never rely on it; sort the keys if order matters.
> - **Writing to a nil map panics** (`assignment to entry in nil map`) — always `make` first.
> - **Not safe for concurrent writes** — guard with `sync.RWMutex` (or use `sync.Map`).
> - **Deleting during iteration** is allowed; **adding** during iteration has unspecified behaviour.

```go
// Deterministic iteration
keys := make([]string, 0, len(g))
for k := range g { keys = append(keys, k) }
slices.Sort(keys)
for _, k := range keys { fmt.Println(k, g[k]) }
```

> [!example] Create maps — different options
> ```go
> m1 := map[string]int{}          // literal, empty
> m2 := make(map[string]int)      // make, no hint
> m3 := make(map[string]int, 100) // make with a capacity hint
> m4 := map[string]int{"a": 1}    // literal with values
>
> // the set pattern — zero-size values
> set := map[string]struct{}{"x": {}, "y": {}}
> _, exists := set["x"]
> ```

## Slice sharing

> [!quote] Slice sharing — two slices, one array (source figure 4.12)
> ```text
>  newSlice := slice[1:3]
>
>  slice                 Pointer   Length   Capacity
>  ┌───────┐             ┌────────┬────────┬──────────┐
>  │ 1..5  │ ──────────► │ &arr[0]│   5    │    5     │
>  └───────┘             └────────┴────────┴──────────┘
>                               │
>                               ▼
>                        underlying array
>                        [0][1][2][3][4]   ← both slices view the SAME array
>                               ▲
>                               │
>  newSlice = slice[1:3]        │
>  ┌────────┐            ┌────────┬────────┬──────────┐
>  │ [1:3]  │ ─────────► │ &arr[1]│   2    │    4     │
>  └────────┘            └────────┴────────┴──────────┘
> ```
> The length is 2, but the capacity is still **4** — so `append` on `newSlice` can overwrite elements the original slice still sees.

## `Atoi` vs `ParseInt`

> [!quote] From the source (translated)
> Both `Atoi` and `ParseInt` are used in Go to convert **string → integer**, but `ParseInt` gives you **more control over sizes**. Go with `Atoi` when the conversion is **simple**.

```go
n, _ := strconv.Atoi("42")                  // int, base 10 only
v, _ := strconv.ParseInt("0xFF", 0, 64)     // base auto-detected, 64-bit
u, _ := strconv.ParseUint("18446744073709551615", 10, 64)
```

> [!tip] `encoding/json` into `any` gives `float64`
> Numbers decoded into `interface{}` arrive as `float64`, not `int`. Decode into a typed struct whenever possible — it avoids the whole conversion dance.

## Goroutines (one more time)

> [!quote] From the source
> A **goroutine** is a function that's launched to **run independently** from other functions in the program. Use the keyword **`go`** to launch and schedule goroutines to run **concurrently**.

```go
go func() {
    defer wg.Done()
    results <- compute()     // send into a channel (a reference type)
}()
```

> [!example] Debug setup in Go (from the source)
> 1. Set **`GOPATH`** in your OS → [go.dev/wiki/SettingGOPATH](https://go.dev/wiki/SettingGOPATH)
> 2. Install the VS Code Go debugger → [debugging.md — Getting started](https://github.com/golang/vscode-go/blob/master/docs/debugging.md#getting-started)
>
> Full walkthrough in [[04 - Code Editors and Extensions]].

> [!success] Data-structure decision guide
> | Need | Use |
> | ---- | --- |
> | Fixed, known count, value semantics | array `[N]T` |
> | Growable ordered collection (99% of cases) | slice `[]T` |
> | Fast lookup by key | map `map[K]V` |
> | Grouped fields with behaviour | struct |
> | Unique values only | `map[K]struct{}` |
> | Ordered map semantics | slice of keys + map, or a sorted slice |

---

**Prev:** [[23 - OOP in Go vs CSharp]] · **Index:** [[00 - Index]] · **Next:** [[Style Snippet]]

#go/data-structures/slices-maps
