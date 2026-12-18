---
title: Typeها و Type Conversion
lang: fa
dir: rtl
chapter: 16
section: Variableها و Typeها
tags:
  - golang
  - go
  - types
  - conversion
created: 2026-11-15
---

> [!abstract] فصل ۱۶ — Variableها و Typeها
> Go یک **مجموعهٔ کوچک و ثابت از typeهای داخلی** دارد. چون statically typed است، **هیچ تبدیل ضمنی وجود ندارد** — هر عملیات بین typeها باید یک conversion صریح باشد، که دقیقاً همان چیزی است که یک کل دسته از باگ‌ها را جلو می‌گیرد.

# ۱۶ — Typeها و Type Conversion

## typeهای پایه

> [!quote] از منبع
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

| دسته | Typeها |
| -------- | ----- |
| Boolean | `bool` |
| Text | `string` |
| اعداد صحیح علامت‌دار | `int`، `int8`، `int16`، `int32`، `int64` |
| اعداد صحیح بدون علامت | `uint`، `uint8`، `uint16`، `uint32`، `uint64`، `uintptr` |
| Aliasها | `byte` = `uint8`، `rune` = `int32` |
| اعشاری | `float32`، `float64` |
| مختلط | `complex64`، `complex128` |

## اندازه‌ها و تلهٔ `int`

> [!quote] از منبع
> typeهای `int`، `uint` و `uintptr` معمولاً **روی سامانه‌های ۳۲بیتی ۳۲ بیت پهن** و **روی سامانه‌های ۶۴بیتی ۶۴ بیت پهن** هستند. وقتی به یک مقدار صحیح نیاز دارید باید از `int` استفاده کنید **مگر دلیل خاصی** برای استفاده از type عددی با اندازهٔ مشخص یا بدون علامت داشته باشید.

> [!warning] خیلی مهم
> `Go int` = **وابسته به platform** (۳۲ یا ۶۴ بیت). برای اندازهٔ ثابت از **`int32`** یا **`int64`** استفاده کنید.
>
> `int` و `uint` روی یک platform داده‌شده **هم‌اندازه** هستند — یا ۳۲ یا ۶۴ بیت.

| Type | اندازه | بازه (تقریبی) |
| ---- | ---- | --------------- |
| `int8` | 8 bit | −128 … 127 |
| `int16` | 16 bit | −32 768 … 32 767 |
| `int32` / `rune` | 32 bit | −2.1 × 10⁹ … 2.1 × 10⁹ |
| `int64` | 64 bit | −9.2 × 10¹⁸ … 9.2 × 10¹⁸ |
| `int` | 32 **یا** 64 bit | وابسته به platform ⚠️ |
| `uint8` / `byte` | 8 bit | 0 … 255 |
| `uint` | 32 **یا** 64 bit | وابسته به platform ⚠️ |
| `float32` | 32 bit | ~۷ رقم معنادار |
| `float64` | 64 bit | ~۱۵ رقم معنادار |

> [!tip] انتخاب یک type اعشاری
> `float64` پیش‌فرض است — همهٔ تابع‌های `math` آن را می‌گیرند و برمی‌گردانند. از `float32` فقط وقتی استفاده کنید که اندازهٔ حافظه یا wire مهم است (گرافیک، آرایه‌های بزرگ، `float` در protobuf).

## نگاشت type در C# ↔ Go

> [!example] اعداد صحیح
> | C# | Go | نکته |
> | -- | -- | ---- |
> | `byte` | `byte` (`uint8`) | همان معنا |
> | `sbyte` | `int8` | |
> | `short` | `int16` | |
> | `ushort` | `uint16` | |
> | `int` | `int32` **یا** `int` | `int` در C# **همیشه** ۳۲بیتی است؛ `int` در Go اندازهٔ platform دارد |
> | `uint` | `uint32` **یا** `uint` | |
> | `long` | `int64` | |
> | `ulong` | `uint64` | |
> | `nint` / `nuint` | `int` / `uint` | نزدیک‌ترین معادل |
> | `char` | `rune` / `string` | `char` در C# UTF-16 است؛ `rune` در Go یک code point است |

> [!example] اعشاری
> | C# | Go |
> | -- | -- |
> | `float` | `float32` |
> | `double` | `float64` |
> | `decimal` | **معادل ندارد** — از `float64`، `big.Float` یا یک عدد صحیح در واحدهای خرد استفاده کنید |

## Type conversion

> [!quote] از منبع
> یک conversion به‌شکل `T(v)` نوشته می‌شود:
> ```go
> var i int = 42
> var f float64 = float64(i)   // int   → float64
> var j int     = int(f)       // float64 → int  (truncates toward zero!)
> ```

### جدول conversionهایی که لازم دارید

| Conversion | کد |
| ---------- | ---- |
| کوچک‌تر → بزرگ‌تر | `int64(int32Value)` |
| بزرگ‌تر → کوچک‌تر | `int32(int64Value)` ⚠️ ممکن است truncate کند |
| string → int | `n, err := strconv.Atoi(s)` |
| int → string | `s := strconv.Itoa(n)` |
| struct → JSON | `b, err := json.Marshal(v)` |
| JSON → struct | `err := json.Unmarshal(b, &v)` |

> [!quote] نکتهٔ منبع
> - **Atoi** = **A**SCII **to** **i**nteger
> - **Itoa** = **i**nteger **to** **ASCII**

```go
n, err := strconv.Atoi("42")     // n = 42
s := strconv.Itoa(42)            // s = "42"

// ParseInt gives you control over bit size and base:
v, err := strconv.ParseInt("ff", 16, 64)   // base 16, 64-bit → 255
```

> [!warning] `string(65)` **نه** `"65"`
> `string(intValue)` یک **code point** را تبدیل می‌کند، پس `string(65)` می‌شود `"A"`. برای تبدیل عدد به رقم‌هایش از **`strconv.Itoa`** استفاده کنید. این تک‌باگ رایج تازه‌کاران Go است.

### قاطی‌کردن غیرمجاز در برابر مجاز

```go
var1 := 10      // int
var2 := 10.5    // float64

// illegal:
// var3 := var1 + var2      // mismatched types int and float64

// legal:
var3 := var1 + int(var2)    // 20 — float64 truncated to 10 first
```

> [!danger] Truncation بی‌صدا است
> `int(10.9)` می‌شود `10`، و `int32(aLargeInt64)` دور می‌زند. Go هرگز هشدار نمی‌دهد. وقتی مهم است بررسی‌های صریح مرز یا `math.Round` را به کار ببرید.

## Type alias در برابر defined type

> [!quote] از منبع
> `type aliasName aliasTo` — مثلاً `type float float64`.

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
| یکسان با `T`؟ | ❌ به conversion نیاز دارد | ✅ بله |
| می‌تواند method داشته باشد؟ | ✅ بله | ❌ نه |
| کاربرد | typeهای domain (`Celsius`، `UserID`، `Money`) | بازآرایی تدریجی |

> [!tip] typeهای domain سود می‌دهند
> `type UserID int64` یعنی نمی‌توانید تصادفاً یک `ProductID` بفرستید — compiler جلوی شما را می‌گیرد. یک conversion در مرز هزینه دارد و یک حادثهٔ production را نجات می‌دهد.

---

**قبلی:** [[15 - Variables and Zero Values]] · **فهرست:** [[00 - Index]] · **بعدی:** [[17 - Constants and iota]]

#go/types/conversion
