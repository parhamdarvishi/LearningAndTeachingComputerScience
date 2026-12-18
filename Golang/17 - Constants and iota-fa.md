---
title: Constantها و iota
lang: fa
dir: rtl
chapter: 17
section: Variableها و Typeها
tags:
  - golang
  - go
  - constants
  - iota
created: 2026-11-15
---

> [!abstract] فصل ۱۷ — Variableها و Typeها
> **Constantها** مقدارهای زمان compile هستند که با `const` اعلام می‌شوند. وقتی مقدارها یک فهرست پشت‌سرهم‌اند، **`iota`** آن‌ها را یکی‌یکی تولید می‌کند — راه idiomatic نوشتن enumerationها در Go، چون Go keyword مربوط به `enum` ندارد.

# ۱۷ — Constantها و iota

## Constantها

> [!quote] از منبع
> - Constantها مثل variableها اعلام می‌شوند، اما با keyword **`const`**.
> - Constantها می‌توانند مقدارهای **کاراکتر، string، boolean یا عددی** باشند.
> - Constantها **نمی‌توانند** با syntax `:=` اعلام شوند.

```go
const MaxRetries = 3
const ServiceName = "billing"
const Enabled = true

const (
    StatusOK       = 200
    StatusNotFound = 404
)
```

| قاعده | جزئیات |
| ---- | ------ |
| اعلام با | `const` (هرگز `:=`) |
| Typeهای مجاز | عدد، string، boolean، rune |
| ارزیابی | در **زمان compile** |
| آدرس‌پذیر؟ | ❌ بدون `&const` |
| قابل تغییر؟ | ❌ هرگز |

> [!info] چرا constantها بیش از «variable فقط‌خواندنی» هستند
> یک constant **هیچ storageای** در باینری ندارد. مقدارش در هر محل استفاده inline می‌شود، پس محاسبه روی constantها **در زمان compile** رخ می‌دهد — `const Big = 1 << 40` در زمان اجرا هیچ هزینه‌ای ندارد.

## iota

> [!quote] از منبع (ترجمه‌شده)
> `iota` وقتی استفاده می‌شود که یک **فهرست از constantها** می‌خواهیم و می‌خواهیم **یکی‌یکی افزایش یابند**.
>
> مقدارهای پیش‌تعریف‌شدهٔ محدود:
> ```go
> const (
>     a = iota   // a == 0
>     b = iota   // b == 1
>     c = iota   // c == 2
>     d          // d == 3  (implicitly d = iota)
> )
> ```

```go
const (
    _        = iota   // 0 — skip
    KB int64 = 1 << (10 * iota)   // 1 << 10
    MB                            // 1 << 20
    GB                            // 1 << 30
    TB                            // 1 << 40
)
fmt.Println(KB, MB, GB, TB)       // 1024 1048576 1073741824 1099511627776
```

> [!example] Enumerationها به سبک Go
> ```go
> type OrderStatus int
>
> const (
>     StatusPending OrderStatus = iota  // 0
>     StatusPaid                        // 1
>     StatusShipped                     // 2
>     StatusCancelled                   // 3
> )
>
> // Optional: make logs readable
> func (s OrderStatus) String() string {
>     return [...]string{"Pending", "Paid", "Shipped", "Cancelled"}[s]
> }
> ```

| رفتار `iota` | نتیجه |
| ---------------- | ------ |
| از `0` شروع می‌شود | در هر بلوک `const` تازه |
| افزایش می‌یابد | به ازای هر **خط** درون بلوک، نه به ازای هر identifier |
| آخرین عبارت را تکرار می‌کند | وقتی خط فقط یک نام را فهرست می‌کند |
| `_ = iota` | یک مقدار را رد می‌کند (مفید برای نامعتبر کردن `0`) |

> [!warning] `iota` یک مقدار زمان اجرا نیست
> بیرون از یک بلوک `const` نمی‌توانید از آن استفاده کنید، و نمی‌توانید مستقیم چاپش کنید (`fmt.Println(iota)` یک خطای compile است). فقط **در حین ارزیابی اعلام constant** وجود دارد.

> [!tip] Enumerationها و JSON
> typeهای مبتنی بر `iota` به‌طور پیش‌فرض به‌شکل عدد serialize می‌شوند. اگر API شما باید `"Paid"` چاپ کند به‌جای `1`، جفت `MarshalJSON` / `UnmarshalJSON` (یا متد `String()` به‌همراه marshaller سفارشی) را اضافه کنید — برای خود tagهای JSON ببینید [[24 - Data Structures - Arrays, Slices and Maps]].

---

**قبلی:** [[16 - Types and Type Conversion]] · **فهرست:** [[00 - Index]] · **بعدی:** [[18 - Functions, Methods and Errors]]

#go/types/constants
