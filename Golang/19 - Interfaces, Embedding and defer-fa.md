---
title: Interfaceها، Embedding و defer
lang: fa
dir: rtl
chapter: 19
section: Functionها و رفتار
tags:
  - golang
  - go
  - interface
  - embedding
  - defer
created: 2026-11-15
---

> [!abstract] فصل ۱۹ — Functionها و رفتار
> **Interfaceها** همان polymorphism در Go هستند: یک type رفتار را *اعلام* می‌کند، و هر typeی که آن methodها را داشته باشد **ضمنی** آن را ارضا می‌کند. **Type embedding** رفتار را بدون inheritance بازاستفاده می‌کند. **`defer`** پاک‌سازی را هنگام بازگشت تابع تضمین می‌کند.

# ۱۹ — Interfaceها، Embedding و defer

## Interface

> [!quote] از منبع
> polymorphism توانایی نوشتن کدی است که می‌تواند **رفتار متفاوتی** از طریق **پیاده‌سازی typeها** به خود بگیرد. وقتی یک type یک interface را پیاده‌سازی می‌کند، یک دنیای کامل از قابلیت به مقدارهای آن type باز می‌شود.
>
> interfaceها typeهایی هستند که **فقط رفتار را اعلام می‌کنند**. این رفتار هرگز مستقیماً توسط خود type مربوط به interface پیاده‌سازی نمی‌شود، بلکه توسط **typeهای تعریف‌شده توسط کاربر از طریق methodها** پیاده می‌شود.

```go
type Speaker interface {
    Speak() string
}

type Human struct{ Name string }
func (h Human) Speak() string { return "Hi, I am " + h.Name }

type Parrot struct{}
func (Parrot) Speak() string { return "Squawk!" }

func Announce(s Speaker) { fmt.Println(s.Speak()) }   // polymorphism

Announce(Human{Name: "Parham"})   // Hi, I am Parham
Announce(Parrot{})                // Squawk!
```

> [!quote] از منبع (ترجمه‌شده)
> بیایید این را با یک مثال توضیح دهیم. می‌گوییم: **هر چیزی که بتواند `speak` کند، یک `speaker` است.** آن چیز می‌تواند یک **انسان** یا یک **طوطی** باشد.
>
> در Go **نیازی نیست صریحاً اعلام کنید** که type `Human` یک `speaker` است — رابطه **توسط خود نام method** تعیین می‌شود. اگر `Speak()` داشته باشد، یک `Speaker` است.

> [!info] ارضای ضمنی — ایدهٔ تعریف‌کنندهٔ Go
> **keyword مربوط به `implements` وجود ندارد**. compiler ساختاری بررسی می‌کند: *آیا type همهٔ methodها را دارد؟* آنگاه interface را ارضا می‌کند. به همین دلیل `io.Writer` می‌تواند توسط `os.File`، `bytes.Buffer` و type خودتان پیاده شود بدون اینکه هیچ‌کدام بدانند `io.Writer` وجود دارد.

| interface کوچک | standard library | methodها |
| --------------- | ---------------- | ------- |
| `fmt.Stringer` | `fmt` | `String() string` |
| `io.Reader` | `io` | `Read([]byte) (int, error)` |
| `io.Writer` | `io` | `Write([]byte) (int, error)` |
| `error` | builtin | `Error() string` |
| `sort.Interface` | `sort` | `Len`، `Less`، `Swap` |

> [!tip] ضرب‌المثل Go
> **هرچه interface بزرگ‌تر، abstraction ضعیف‌تر.** interfaceهای با **یک یا دو method** را ترجیح دهید — `io.Reader` یک method دارد و نیمی از standard library را به کار می‌اندازد.

> [!warning] interface را بپذیر، struct را برگردان
> تابع‌ها باید interfaceها را **بپذیرند** (انعطاف‌پذیر، قابل‌تست) و typeهای concrete را **برگردانند** (فراخواننده دسترسی به همهٔ methodها را نگه می‌دارد). برگرداندن یک interface اطلاعاتی را که فراخواننده ممکن است لازم داشته باشد پنهان می‌کند.

> [!danger] تلهٔ typed-nil
> ```go
> var err *MyError = nil
> var e error = err
> fmt.Println(e == nil)   // false! — the interface holds a type + a nil value
> ```
> یک interface غیر-nil که یک pointer nil را می‌پیچد **`nil` نیست**. از مسیرهای error خود یک `nil` صریح برگردانید.

## Type embedding

> [!quote] از منبع
> Go به شما اجازه می‌دهد typeهای موجود را بردارید و هم **گسترش** دهید و هم **تغییر** دهید. این قابلیت برای **بازاستفادهٔ کد** و برای تغییر رفتار یک type موجود متناسب با یک نیاز تازه مهم است. این کار از طریق **type embedding** انجام می‌شود.

```go
type Animal struct{ Name string }
func (a Animal) Describe() string { return "I am " + a.Name }

type Dog struct {
    Animal        // embedded — NOT a field name: promoted methods + fields
    Breed string
}

d := Dog{Animal: Animal{Name: "Rex"}, Breed: "Husky"}
fmt.Println(d.Describe())   // "I am Rex" — promoted from Animal
fmt.Println(d.Name)         // promoted field
```

> [!example] Embedding یک interface
> ```go
> type Logger interface{ Log(msg string) }
>
> type Service struct {
>     Logger          // embedding the interface: Service now has Log()
> }
>
> svc := Service{Logger: zapLogger}   // plug in any implementation
> svc.Log("started")
> ```
> این‌طور middleware و decorator در Go می‌سازید — ببینید [[23 - OOP in Go vs CSharp]].

> [!info] Embedding ≠ inheritance
> - type تعبیه‌شده یک کلاس پایه **نیست**، و `Dog` **یک** `Animal` **نیست**.
> - این **composition با method promotion** است — همان مجموعهٔ method، بدون سلسله‌مراتب vtable، بدون keyword مربوط به `override`.
> - override با **اعلام یک method با همان نام** روی type بیرونی رخ می‌دهد.


## `defer`

> [!quote] از منبع
> در Go، `defer` زمان‌بندی می‌کند که یک فراخوانی تابع **هنگام بازگشت تابع احاطه‌کننده** اجرا شود.

```go
func readFile(path string) error {
    f, err := os.Open(path)
    if err != nil { return err }
    defer f.Close()          // runs even on the error path or a panic

    // ... use f ...
    return nil
}
```

| قاعدهٔ `defer` | جزئیات |
| ------------ | ------ |
| ترتیب | **LIFO** — آخرین defer اول اجرا می‌شود |
| آرگومان‌ها | **بی‌درنگ** ارزیابی می‌شوند، نه در زمان فراخوانی |
| اجرا روی | بازگشت عادی **و** unwind شدن پس از panic |
| هزینه | ناچیز (در Go مدرن open-coded) |
| کاربرد | `Close`، `Unlock`، `Rollback`، `Flush`، زمان‌سنجی |

```go
// argument evaluation happens now, not later:
for i := 0; i < 3; i++ {
    defer fmt.Println(i)     // prints 2, 1, 0
}

// classic pitfalls
f, _ := os.Create("x.txt")
defer f.Close()              // good
// defer f.Close() inside a long loop → leaks until the function returns
```

> [!tip] `defer` + named return برای error handling
> ```go
> func do() (err error) {
>     tx, _ := db.Begin()
>     defer func() {
>         if err != nil { tx.Rollback() } else { err = tx.Commit() }
>     }()
>     return work(tx)
> }
> ```
> این همان الگوی استاندارد تراکنش در Go است.

---

**قبلی:** [[18 - Functions, Methods and Errors]] · **فهرست:** [[00 - Index]] · **بعدی:** [[20 - Concurrency, Standard Library and HTTP]]

#go/functions/interfaces
