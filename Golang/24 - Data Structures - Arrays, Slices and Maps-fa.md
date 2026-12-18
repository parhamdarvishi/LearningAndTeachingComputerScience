---
title: Data Structureها - Arrayها، Sliceها و Mapها
lang: fa
dir: rtl
chapter: 24
section: طراحی و Data Structureها
tags:
  - golang
  - go
  - array
  - slice
  - map
created: 2026-11-15
---

> [!abstract] فصل ۲۴ — طراحی و Data Structureها
> چهار data structure تقریباً همه چیز را پوشش می‌دهند: **arrayها** (اندازهٔ ثابت، value)، **sliceها** (پویا، header + backing array)، **mapها** (hash table، reference type) و **structها** (value ترکیبی). فهمیدن **header** یک slice بیشتر غافلگیری‌های Go را توضیح می‌دهد.

# ۲۴ — Data Structureها - Arrayها، Sliceها و Mapها

> [!quote] از منبع
> **۴ نوع پایه از data structure در Go:**
> - **Arrays**
> - **Slices**
> - **Maps**
> - **Structs**

## Arrayها

> [!quote] از منبع
> - **Array**: یک **توالی مرتب** از عنصرها.
> - **Array**: تعداد **ثابتی** از عنصرها را ذخیره می‌کند → `var myArray [size]type`
> - اندازهٔ array **محدود** است (اندازه‌های array **static** هستند).
> - هر عنصر **همان type** را دارد و می‌توان از طریق یک **موقعیت index یکتا** به آن دسترسی داشت.
> - یک array **یکدست و سریع** است.
> - Arrayها **value هستند** (آن‌ها **pointer** به اولین آیتم نیستند). پس اگر یک array به یک تابع بفرستید، **valueها** را می‌فرستد.

```go
var a [5]int                  // [0 0 0 0 0] — zero values
b := [3]string{"x", "y", "z"} // length is part of the type
c := [...]int{1, 2, 3}        // length inferred → [3]int

fmt.Println(len(a), cap(a))   // 5 5 — length and capacity are equal for arrays
a[0] = 42
```

> [!warning] arrayها هنگام تخصیص و فراخوانی کپی می‌شوند
> `f(a)` یک **کپی کامل** می‌فرستد — تغییر دادن `a` درون `f` هیچ اثری بر array فراخواننده ندارد. به همین دلیل کد Go تقریباً همه‌جا از **sliceها** استفاده می‌کند، و از `*[N]T` وقتی واقعاً باید یک array بزرگ را بفرستید.

```go
func zero(a [5]int)     { a[0] = 99 }   // no effect for the caller
func zeroPtr(a *[5]int) { a[0] = 99 }   // works
```

> [!info] arrayهای دو‌بعدی
> ```go
> var grid [3][4]int          // 3 rows × 4 columns, all zero
> grid[1][2] = 7
>
> // a "jagged" version using slices
> rows := make([][]int, 3)
> for i := range rows { rows[i] = make([]int, 4) }
> ```

> [!tip] نکتهٔ کارایی
> arrayها پیوسته و cache-friendly هستند، و compiler می‌تواند وقتی escape نمی‌کنند آن‌ها را روی stack نگه دارد. برای اندازه‌های کوچک ثابت (ماتریس‌ها، hashها، bufferها) یک array می‌تواند از slice بهتر باشد — اما برای هر چیزی که رشد می‌کند slice را ترجیح دهید.

## Sliceها

> [!quote] از منبع
> - **Slice**: یک **توالی مرتب** از عنصرها.
> - **مجموعه‌های داده** را مدیریت می‌کند.
> - حول مفهوم **dynamic arrayها** ساخته شده.
> - Sliceها **روی arrayها ساخته شده‌اند** و **بسیار بیشتر** از arrayها استفاده می‌شوند.
> - یک **slice یک struct است** که از یک **pointer به یک array** (به‌همراه length و capacity) تشکیل شده.
> - چون slice یک **pointer type است**، باید اول آن را **make** کنید: `s := make([]int, n)`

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

### ده راه برای ساخت یک slice

> [!quote] ساخت یک slice — گزینه‌های مختلف (از منبع)
> 1. با تابع **`make()`**
> 2. با یک **slice literal**
> 3. از یک **array**
> 4. از **slice دیگر**
> 5. با تابع **`new()`** (به‌ندرت استفاده می‌شود)
> 6. با **`copy()`** از یک slice موجود
> 7. با **`append()`**
> 8. **Composite literal** با `new()`
> 9. تبدیل از یک **array pointer**
> 10. با **type conversion**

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

> [!danger] تلهٔ array مشترک
> ```go
> a := []int{1, 2, 3, 4, 5}
> b := a[1:3]        // b shares the SAME backing array as a
> b[0] = 99
> fmt.Println(a)     // [1 99 3 4 5]  ← a changed!
> ```
> slic کردن **کپی نمی‌کند**. وقتی استقلال لازم دارید صریحاً با `copy(dst, src)` یا `slices.Clone(s)` (Go 1.21+) کپی کنید.


### Length در برابر capacity

```go
s := make([]int, 2, 5)
fmt.Println(len(s), cap(s))   // 2 5

s = s[:4]                     // reslice up to capacity — no allocation
s = append(s, 1)              // still within cap 5 — no allocation
s = append(s, 2)              // exceeds cap 5 → new array, everything copied
```

| عملیات | اثر بر `len` | اثر بر `cap` |
| --------- | --------------- | --------------- |
| `make([]T, n, c)` | `n` | `c` |
| `append(s, x)` درون cap | +1 | بدون تغییر |
| `append(s, x)` بیش از cap | +1 | معمولاً **دو برابر** (array تازه) |
| `s[i:j]` | `j-i` | `cap(s)-i` |
| `s[i:j:k]` (سه-index) | `j-i` | `k-i` — رشد آینده را محدود می‌کند |

## Sliceهای nil و خالی

> [!quote] از منبع
> گاهی ممکن است لازم باشد یک **slice nil** اعلام کنید. یک slice nil با **اعلام یک slice بدون هیچ initialization** ساخته می‌شود.
>
> یک **slice nil رایج‌ترین راه** ساختن slice در Go است. می‌توان از آن‌ها با بسیاری از تابع‌های standard library و built-in که با sliceها کار می‌کنند استفاده کرد. مفیدند وقتی می‌خواهید یک slice را که **وجود ندارد** نمایندگی کنید — مثلاً وقتی خطایی در تابعی که slice برمی‌گرداند رخ می‌دهد.

```go
var nilSlice []int              // nil:   len 0, cap 0, no backing array
emptySlice := []int{}           // empty: len 0, cap 0, non-nil header
made := make([]int, 0)          // empty as well

fmt.Println(nilSlice == nil)    // true
fmt.Println(emptySlice == nil)  // false
```

| | slice nil | slice خالی |
| -- | --------- | ----------- |
| `len` / `cap` | 0 / 0 | 0 / 0 |
| `range`، `append` | امن | امن |
| `s == nil` | ✅ true | ❌ false |
| خروجی JSON | `null` | `[]` |
| معنا | «وجود ندارد» | «وجود دارد اما خالی است» |

> [!tip] کدام را استفاده کنیم
> `var s []T` برای «نتیجه‌ای نیست» idiomatic است. برای APIهای JSON وقتی clientها انتظار array دارند `[]T{}` برگردانید — وگرنه `null` می‌گیرند. با `len(s) == 0` تست کنید نه `s == nil`.

## Mapها

> [!quote] از منبع
> - یک **map یک pointer به `runtime.hmap`** است.
> - یکی از مفیدترین data structureها در علم کامپیوتر **hash table** است: `map[KeyType]ValueType`
>   - **KeyType**: یک type **قابل‌مقایسه** (بدون slice، map یا function)
>   - **ValueType**: **هر** typeی
> - typeهای map **reference type** هستند، مثل pointerها یا sliceها.
> - تابع `make` یک ساختار دادهٔ hash-map را **تخصیص و initialize** می‌کند و یک مقدار map برمی‌گرداند که به آن اشاره می‌کند.
> - یک map یک **reference type است که در Go باید `make` کنید**.
> - از `make` built-in برای ساختن یک channel بدون buffer هم استفاده می‌کنیم.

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

> [!quote] از منبع
> - یک map یک data structure است که یک **مجموعهٔ نامرتب از جفت‌های key/value** در اختیار شما می‌گذارد.
> - مقدارها را **بر اساس یک key** در map ذخیره می‌کنید. قدرت یک map توانایی **بازیابی سریع داده** بر اساس key است. یک key مثل یک **index** کار می‌کند و به مقدار مرتبط با آن اشاره می‌کند.
> - حتی اگر جفت‌های key/value را با همان ترتیب ذخیره کنید، **هر پیمایش روی یک map می‌تواند ترتیب متفاوتی برگرداند**. چون یک map با **hash table پیاده‌سازی می‌شود**.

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

> [!warning] قواعد map که باید به یاد بسپارید
> - **key باید قابل‌مقایسه باشد** — `[]byte`، `map` و `func` به‌عنوان key **مجاز نیستند**. `struct` و `array` **مجازند** (اگر فیلدهایشان قابل‌مقایسه باشند).
> - **ترتیب پیمایش به‌طور عمدی تصادفی است** — هرگز به آن تکیه نکنید؛ اگر ترتیب مهم است keyها را sort کنید.
> - **نوشتن در map nil panic می‌کند** (`assignment to entry in nil map`) — همیشه اول `make` کنید.
> - **برای نوشتن هم‌زمان امن نیست** — با `sync.RWMutex` محافظت کنید (یا از `sync.Map` استفاده کنید).
> - **حذف هنگام پیمایش** مجاز است؛ **افزودن** هنگام پیمایش رفتار نامشخص دارد.

```go
// Deterministic iteration
keys := make([]string, 0, len(g))
for k := range g { keys = append(keys, k) }
slices.Sort(keys)
for _, k := range keys { fmt.Println(k, g[k]) }
```

> [!example] ساخت mapها — گزینه‌های مختلف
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

> [!quote] Slice sharing — دو slice، یک array (شکل 4.12 منبع)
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
> طول ۲ است، اما capacity همچنان **۴** است — پس `append` روی `newSlice` می‌تواند عنصرهایی را بازنویسی کند که slice اصلی همچنان می‌بیند.

## `Atoi` در برابر `ParseInt`

> [!quote] از منبع (ترجمه‌شده)
> هم `Atoi` و هم `ParseInt` در Go برای تبدیل **string → integer** به کار می‌روند، اما `ParseInt` **کنترل بیشتری روی اندازه‌ها** می‌دهد. وقتی تبدیل **ساده** است از `Atoi` استفاده کنید.

```go
n, _ := strconv.Atoi("42")                  // int, base 10 only
v, _ := strconv.ParseInt("0xFF", 0, 64)     // base auto-detected, 64-bit
u, _ := strconv.ParseUint("18446744073709551615", 10, 64)
```

> [!tip] `encoding/json` به `any` مقدار `float64` می‌دهد
> اعدادی که به `interface{}` دیکد می‌شوند به‌شکل `float64` می‌رسند، نه `int`. هر جا ممکن است به یک struct typed دیکد کنید — این از کل رقص تبدیل جلوگیری می‌کند.

## Goroutineها (یک بار دیگر)

> [!quote] از منبع
> یک **goroutine** یک تابع است که برای **اجرای مستقل** از توابع دیگر برنامه راه‌اندازی می‌شود. از keyword مربوط به **`go`** برای راه‌اندازی و زمان‌بندی goroutineها برای اجرای **هم‌زمان** استفاده کنید.

```go
go func() {
    defer wg.Done()
    results <- compute()     // send into a channel (a reference type)
}()
```

> [!example] راه‌اندازی debugging در Go (از منبع)
> 1. **`GOPATH`** را در OS خود تنظیم کنید → [go.dev/wiki/SettingGOPATH](https://go.dev/wiki/SettingGOPATH)
> 2. debugger مربوط به VS Code Go را نصب کنید → [debugging.md — Getting started](https://github.com/golang/vscode-go/blob/master/docs/debugging.md#getting-started)
>
> راهنمای کامل در [[04 - Code Editors and Extensions]].

> [!success] راهنمای تصمیم data structure
> | نیاز | استفاده کنید از |
> | ---- | --- |
> | تعداد ثابت و معلوم، value semantics | array `[N]T` |
> | مجموعهٔ مرتب و رشدپذیر (۹۹٪ موارد) | slice `[]T` |
> | جست‌وجوی سریع بر اساس key | map `map[K]V` |
> | فیلدهای گروه‌بندی‌شده با رفتار | struct |
> | فقط مقدارهای یکتا | `map[K]struct{}` |
> | معنای map مرتب | slice از keyها + map، یا یک slice مرتب‌شده |

---

**قبلی:** [[23 - OOP in Go vs CSharp]] · **فهرست:** [[00 - Index]] · **بعدی:** [[Style Snippet]]

#go/data-structures/slices-maps
