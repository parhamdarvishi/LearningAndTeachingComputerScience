---
title: Functionهای Built-in و nil
lang: fa
dir: rtl
chapter: 21
section: Runtime و Standard Library
tags:
  - golang
  - go
  - builtin
  - nil
  - range
created: 2026-11-15
---

> [!abstract] فصل ۲۱ — Runtime و Standard Library
> Go تقریباً **پانزده تابع built-in** دارد که می‌توانید بدون import کردن چیزی صداشان بزنید: length و capacity، allocation، تبدیل type، بازیابی از خطا و اعداد مختلط. و هر چیزی که در Go «مقدار ندارد» **`nil`** است.

# ۲۱ — Functionهای Built-in و nil

## تابع‌های پایه

> [!quote] از منبع
> - **`len()`** — **طول** یک array، slice، string یا map را برمی‌گرداند.
> - **`cap()`** — **ظرفیت** یک array، slice یا channel را برمی‌گرداند.
> - **`new()`** — حافظه تخصیص می‌دهد و یک **pointer** به مقدار zero-initialized از type مشخص برمی‌گرداند.
> - **`make()`** — یک **slice، map یا channel** را initialize و برمی‌گرداند.

```go
len("hello")                    // 5
cap(s)                          // capacity of the underlying array
p := new(int)                   // *int, points to 0
m := make(map[string]int, 16)   // initialised, with a size hint
ch := make(chan int, 10)        // buffered channel
```

| | `new(T)` | `make(T, …)` |
| -- | -------- | ------------ |
| برمی‌گرداند | `*T` | `T` (نه یک pointer) |
| کار می‌کند برای | **هر** type | فقط slice، map، channel |
| initialize شده | مقدار zero | آمادهٔ استفاده |
| مثال | `p := new(User)` | `s := make([]int, 0, 8)` |

> [!danger] `make` و `new` قابل تعویض نیستند
> `new([]int)` به شما یک **pointer به یک slice nil** می‌دهد — به‌ندرت همان چیزی است که می‌خواهید. `make([]int, 0)` یک slice خالی قابل‌استفاده می‌دهد.

## تابع‌های تبدیل type

> [!quote] از منبع
> **تابع‌های تبدیل type:** `int()`، `float64()`، `string()`.

```go
int(3.9)               // 3     — truncates
float64(7)             // 7
string(65)             // "A"   — code point, NOT "65"
string([]byte("hi"))   // "hi"  — the useful case
```

> [!warning] `string(int)` یک تله است
> از `strconv.Itoa(65)` → `"65"` استفاده کنید. تابع built-in یعنی `string()` یک **rune** را تبدیل می‌کند، نه یک عدد. ببینید [[16 - Types and Type Conversion]].

## تابع‌های error handling

> [!quote] از منبع
> Go مکانیزم‌هایی برای مقابلهٔ مؤثر با خطاهای زمان اجرا ارائه می‌دهد:
> - **`panic()`** — اجرای عادی را متوقف می‌کند و **unwind کردن stack** را آغاز می‌کند.
> - **`recover()`** — کنترل یک **goroutine در حال panic** را بازپس می‌گیرد.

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

> [!warning] `recover()` فقط درون یک تابع defer کار می‌کند
> هر جای دیگری صدا زده شود `nil` برمی‌گرداند. و `recover` در یک goroutine نمی‌تواند والد را نجات دهد — **هر goroutine باید خودش recover کند**، وگرنه کل process کرش می‌کند.

### `panic`

> [!quote] از منبع (ترجمه‌شده)
> `panic` یعنی برنامه وارد وضعیت **غیرعادی و جدی** شده و نمی‌تواند به‌طور عادی ادامه دهد.
>
> مثلاً وقتی **configuration خراب** است، برنامه اصلاً نباید بالا بیاید.

```go
cfg, err := loadConfig()
if err != nil {
    panic(fmt.Sprintf("invalid configuration: %v", err))   // fail fast at startup
}
```

| از `error` استفاده کنید | از `panic` استفاده کنید |
| ----------- | ----------- |
| هر چیزی که **فراخواننده می‌تواند مدیریت کند** | یک **باگ برنامه‌نویس** (نوشتن در map nil، index خارج از بازه) |
| I/O، شبکه، اعتبارسنجی، قواعد کسب‌وکار | invariantهای شکسته در **startup** |
| برگردانده‌شده در stack فراخوانی | state غیرقابل‌بازگشت |


## تابع‌های حافظه و pointer

> [!quote] از منبع
> - **`new()`** — حافظه تخصیص می‌دهد و یک pointer به یک variable با مقدار zero برمی‌گرداند.
> - **`make()`** — sliceها، mapها یا channelها را با **capacity و length** مشخص initialize می‌کند.

## تابع‌های اعداد مختلط

> [!quote] از منبع
> Go تابع‌های built-in برای کار با اعداد مختلط ارائه می‌دهد:
> - **`complex(real, imag)`** — یک عدد مختلط می‌سازد.
> - **`real(c)`** — بخش حقیقی را استخراج می‌کند.
> - **`imag(c)`** — بخش موهومی را استخراج می‌کند.

```go
c := complex(3, 4)              // (3+4i)
fmt.Println(real(c), imag(c))   // 3 4
fmt.Println(cmplx.Abs(c))       // 5  — from math/cmplx
```

> [!example] فهرست کامل built-inها
> `append`، `cap`، `clear`، `close`، `complex`، `copy`، `delete`، `imag`، `len`، `make`، `max`، `min`، `new`، `panic`، `print`، `println`، `real`، `recover`.

## `nil` در Go

> [!quote] از منبع (ترجمه‌شده)
> `nil` در Go همان `null` است. وقتی مقدار یک variable `nil` است، یعنی variable **خالی** است، و — برای یک **pointer** — یعنی **به هیچ جای حافظه‌ای اشاره نمی‌کند**.

```go
var p *int            // nil pointer
var s []int           // nil slice   — len 0, readable, appendable
var m map[string]int  // nil map     — reading OK, WRITING PANICS
var ch chan int       // nil channel — send/receive block forever
var f func()          // nil func    — calling panics
var i interface{}     // nil interface
```

| Type | عملیات امن با `nil` | Panic |
| ---- | --------------------- | ------ |
| pointer | مقایسه | dereference یعنی `*p` |
| slice | `len`، `cap`، `range`، `append` | index خارج از بازه (len صفر است) |
| map | خواندن، `len`، `range`، `delete` | **نوشتن** → *assignment to entry in nil map* |
| channel | — | send / receive برای همیشه block می‌کنند (deadlock) |
| func | مقایسه | صدایش زدن |

> [!tip] رفتار idiomatic با nil
> - برای «مقداری نیست» `nil` برگردانید (مثلاً یک `*User` nil با یک error nil).
> - برای sliceها `len(s) == 0` را به `s == nil` ترجیح دهید — هر دو حالت خالی معمولاً بی‌اشکال‌اند.
> - برای mapها پیش از نوشتن از `make(...)` استفاده کنید.

## `range`

> [!quote] از منبع
> ```go
> strings := []string{"hello", "world"}
> for i, s := range strings {
>     fmt.Println(i, s)
> }
> ```

| ظرف | `range` چه می‌دهد |
| --------- | -------------- |
| slice / array | index، عنصر |
| string | **byte index**، **rune** |
| map | کلید، مقدار (ترتیب *تصادفی*) |
| channel | مقدار (تا بسته شدن) |
| عدد صحیح (Go 1.22+) | شمارنده — `for i := range 5` |

```go
for i, r := range "héllo" {
    fmt.Printf("%d:%c ", i, r)   // the byte index jumps by 2 for "é"
}

for k, v := range mapVar { /* random order on purpose */ }

for i := range 3 { fmt.Println(i) }   // 0 1 2  (Go 1.22+)
```

> [!warning] `range` از عنصر کپی می‌گیرد
> `for _, u := range users { u.Name = "x" }` یک **کپی** را تغییر می‌دهد. با index پیمایش کنید (`for i := range users { users[i].Name = "x" }`) یا pointerها را در slice نگه دارید.

---

**قبلی:** [[20 - Concurrency, Standard Library and HTTP]] · **فهرست:** [[00 - Index]] · **بعدی:** [[22 - Value vs Reference Types and Pointers]]

#go/runtime/builtins
