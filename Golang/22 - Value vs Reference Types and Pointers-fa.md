---
title: Value در برابر Reference Typeها و Pointerها
lang: fa
dir: rtl
chapter: 22
section: Runtime و Standard Library
tags:
  - golang
  - go
  - pointers
  - value-semantics
  - reference-types
created: 2026-11-15
---

> [!abstract] فصل ۲۲ — Runtime و Standard Library
> Go **value typeها** دارد (هنگام تخصیص کپی می‌شوند) و مجموعهٔ کوچکی از **reference typeها** (slice، map، channel، interface، function) که *مقدار header* آن‌ها کپی می‌شود در حالی که **ساختار دادهٔ زیرین به اشتراک گذاشته می‌شود**. pointerها این تمایز را صریح می‌کنند.

# ۲۲ — Value در برابر Reference Typeها و Pointerها

## Pointerها

> [!quote] از منبع
> - Go pointer دارد. یک **pointer آدرس حافظهٔ یک مقدار را نگه می‌دارد**.
> - type **`*T`** یک pointer به یک مقدار `T` است. **مقدار zero آن `nil`** است.
> - عملگر **`&`** یک pointer به عملوندش تولید می‌کند.

```go
var p *int          // nil pointer — points nowhere
i := 42
p = &i              // p holds the address of i
fmt.Println(*p)     // 42 — dereference reads through the pointer
*p = 100            // writes through the pointer
fmt.Println(i)      // 100
```

> [!warning] هیچ pointer arithmetic وجود ندارد
> برخلاف C، نمی‌توانید روی `*int` عمل `p++` انجام دهید یا آدرس دلخواه cast کنید. این بخش بزرگی از ایمنی حافظه در Go است — به‌همراه garbage collector، یک pointer هرگز نمی‌تواند به حافظهٔ آزادشده اشاره کند.

## Reference typeها در برابر value typeها

> [!quote] از منبع
> **Reference typeها** در Go مجموعهٔ **slice، map، channel، interface و function** هستند. وقتی variableای از یکی از این typeها اعلام می‌کنید، **مقداری** که ساخته می‌شود **header value** نامیده می‌شود. از نظر فنی، **یک string هم یک مقدار reference type است**.
>
> همهٔ header valueهای مختلف از reference typeهای مختلف یک **pointer به یک ساختار دادهٔ زیرین** دارند. هر reference type همچنین مجموعه‌ای از **فیلدهای یکتا** دارد که برای مدیریت ساختار دادهٔ زیرین استفاده می‌شود.
>
> **شما هرگز reference type را به اشتراک نمی‌گذارید** — چون header value برای **کپی شدن** طراحی شده. header value یک pointer دارد؛ پس می‌توانید یک **کپی** از هر reference type را بفرستید و ساختار دادهٔ زیرین را **به‌طور ذاتی** به اشتراک بگذارید.

```text
VALUE TYPE  (int, bool, struct, array)
   a := b            → the WHOLE value is copied

REFERENCE TYPE (slice, map, chan, func, interface, string)
   header = { pointer, len, cap, … }
   a := b            → the HEADER is copied,
                       both point to the SAME underlying data
```

| Type | نوع | تخصیص چه چیزی را کپی می‌کند |
| ---- | ---- | ----------------- |
| `int`، `float64`، `bool`، `rune` | value | مقدار |
| `struct` | value | همهٔ فیلدها (سطحی) |
| `array` `[5]int` | value | همهٔ اعضا |
| `string` | reference-like | header (ptr + len) — immutable |
| `slice` `[]T` | reference | header (ptr + len + cap) |
| `map` | reference | header (ptr به hmap) |
| `chan` | reference | header (ptr) |
| `func` | reference | header (ptr به closure) |
| `interface` | reference | header (type + data) |
| `*T` | pointer | آدرس |

```go
func modifySlice(s []int) { s[0] = 99 }        // visible to the caller
func appendSlice(s []int) { s = append(s, 1) } // NOT visible — the header was copied

func modifyArray(a [3]int) { a[0] = 99 }       // NOT visible — a copy
func modifyPtr(p *[3]int) { p[0] = 99 }        // visible
```

> [!danger] غافلگیری کلاسیک slice
> `append` درون یک تابع نمی‌تواند **طول** slice فراخواننده را عوض کند، چون فقط header کپی شده. slice تازه را برگردانید، یا یک pointer به slice بفرستید.


## ساخت یک نمونهٔ value در برابر نمونهٔ reference

> [!quote] از منبع
> **از pointer (`&Person{}`) استفاده کنید وقتی:**
> - struct **بزرگ** است
> - می‌خواهید **در تابع‌ها تغییرش دهید**
> - methodها از **pointer receiver** استفاده می‌کنند
> - **کارایی مهم است** (پرهیز از کپی)
>
> **از value (`Person{}`) استفاده کنید وقتی:**
> - struct **کوچک** است
> - استفادهٔ **سبک immutable**
> - **منطق ساده‌تر**

> [!quote] `&Person{}` در برابر `*Person`
> - `var p *Person` → **pointer وجود دارد**، شیء **وجود ندارد**
> - `p := &Person{}` → pointer وجود دارد، شیء **وجود دارد**
> - `p := Person{}` → شیء وجود دارد، **pointer وجود ندارد**

```go
var a *Person      // nil: no object at all
b := &Person{}     // allocated, zero-valued object behind a pointer
c := Person{}      // the object itself (on the stack, usually)
```

> [!tip] وقتی شک دارید
> با **valueها** شروع کنید. وقتی مقدار بزرگ است (قاعدهٔ سرانگشتی: بیش از ~۳–۴ word)، باید mutate شود، یا باید به اشتراک گذاشته شود، به pointer بروید. یکدستی در methodهای یک type مهم‌تر از صرفه‌جویی یک بایت است.

## سناریوهای script (تمرین‌های منبع)

> [!example] برنامه‌های کوچک برای تمرین این ایده‌ها
> - **Health-check چند سرویس:** APIها را صدا بزن و سرویس‌های ناسالم را گزارش کن.
> - **مانیتور container مربوط به Docker:** containerهای در حال اجرا را بررسی کن.
> - **تحلیل‌گر log:** logها را بخوان و خطاها را پیدا کن.
> - **مانیتور فضای دیسک:** استفاده از دیسک را بررسی و هشدار بده.
> - **agent زیرساخت / API:** یک agent مانیتورینگ پس‌زمینه اجرا کن.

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

> [!success] چرا این تمرین‌ها خوب‌اند
> هر کدام به یک **reference type** (slice/map برای نتایج)، یک **مسیر error**، و یک **تصمیم دربارهٔ value در برابر pointer** (ورودی‌های immutable در برابر state قابل‌تغییر) دست می‌زنند. این کل فصل در مینیاتور است.

---

**قبلی:** [[21 - Built-in Functions and nil]] · **فهرست:** [[00 - Index]] · **بعدی:** [[23 - OOP in Go vs CSharp]]

#go/runtime/pointers
