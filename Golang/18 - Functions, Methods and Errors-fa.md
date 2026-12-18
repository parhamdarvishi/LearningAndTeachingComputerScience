---
title: Functionها، Methodها و Errorها
lang: fa
dir: rtl
chapter: 18
section: Functionها و رفتار
tags:
  - golang
  - go
  - functions
  - methods
  - errors
created: 2026-11-15
---

> [!abstract] فصل ۱۸ — Functionها و رفتار
> یک **function** مستقل است؛ یک **method** یک function با یک **receiver** گره‌خورده به یک type است. و چون Go **exception ندارد**، هر تابعی که ممکن است شکست بخورد یک **`error`** به‌عنوان آخرین مقدارش برمی‌گرداند — errorها مقدار هستند، نه کنترل جریان.

# ۱۸ — Functionها، Methodها و Errorها

## Function در برابر method

> [!quote] از منبع
> - یک **function** **مستقل** است — به هیچ struct یا type سفارشی‌ای وابسته نیست.
> - یک **method** یک function با یک **receiver** است. receiver این method را به یک type مشخص (struct، alias و غیره) وصل می‌کند. methodها راهی برای افزودن **رفتار به typeهای تعریف‌شده توسط کاربر** فراهم می‌کنند.

```go
// function — no receiver
func Add(a, b int) int { return a + b }

// method — has a receiver (u User)
type User struct{ Name string }
func (u User) Greet() string { return "Hello, " + u.Name }
```

> [!quote] از منبع (ترجمه‌شده)
> - اگر حرف اول یک method **حرف بزرگ** باشد، می‌تواند **بیرون از package** استفاده شود؛ اگر **حرف کوچک** باشد، package-private است.
> - **توصیه می‌شود** methodها همیشه یک **comment** داشته باشند.

```go
// Greet returns a greeting for the user.
func (u User) Greet() string { return "Hello, " + u.Name }   // exported → usable outside the package

// greet is internal to this package.
func (u User) greet() string { return "hi " + u.Name }        // unexported
```

## چه وقت کدام را به کار ببریم

> [!quote] از منبع
> **از method استفاده کنید وقتی:**
> - رفتار **متعلق** به یک struct / type است
> - **کپسوله‌سازی** می‌خواهید
> - **API یا کتابخانه** طراحی می‌کنید
> - به **interfaceها** نیاز دارید (بسیار مهم در Go)
>
> **از function استفاده کنید وقتی:**
> - منطق **generic** است
> - به یک type مشخص **گره نخورده**

> [!info] وقتی یک function یک receiver دارد، به آن function می‌گویند **method**.

| | Function | Method |
| -- | -------- | ------ |
| Syntax | `func Name(...)` | `func (r T) Name(...)` |
| متعلق به یک type | ❌ | ✅ |
| می‌تواند یک interface را ارضا کند | ❌ | ✅ |
| کاربرد معمول | helperها، منطق خالص | رفتار `User`، `Order`، `Money` |

## دو نوع receiver

> [!quote] از منبع
> - **value receiverها** — `func (u User) …`
> - **pointer receiverها** — `func (u *User) …`

```go
func (u User)  WithName(n string) User { u.Name = n; return u }  // value: returns a NEW value
func (u *User) SetName(n string)      { u.Name = n }             // pointer: MUTATES the existing value
```

> [!quote] قاعدهٔ تصمیم (از منبع)
> پس از اعلام یک type تازه، پیش از اعلام methodها به این پرسش پاسخ دهید: **افزودن یا حذف چیزی از مقدار این type باید مقدار تازه‌ای بسازد یا مقدار موجود را تغییر دهد؟**
> - اگر پاسخ **ساختن مقدار تازه** است → از **value receiver** استفاده کنید.
> - اگر پاسخ **تغییر دادن (mutate)** مقدار است → از **pointer receiver** استفاده کنید.
>
> این همچنین در مورد نحوهٔ ارسال مقدارهای این type به بخش‌های دیگر برنامه‌تان صدق می‌کند. **یکدست باشید.** ایده این نیست که تمرکز روی آن باشد که method با مقدار چه می‌کند، بلکه روی **ماهیت مقدار** است.

| Value receiver | Pointer receiver |
| -------------- | ---------------- |
| روی یک **کپی** کار می‌کند | روی **اصل** کار می‌کند |
| امن برای خواندن‌های هم‌زمان | می‌تواند state مشترک را تغییر دهد |
| typeهای کوچک با سبک immutable (`time.Time`، `Money`) | structهای بزرگ‌تر، cacheها، شمارنده‌ها، `sync.Mutex` |
| یک interface را ارضا می‌کند **و** `*T` هم همین‌طور | فقط `*T` آن را ارضا می‌کند ⚠️ |

> [!warning] قاطی‌کردن receiverها interfaceها را می‌شکند
> اگر یک type **هر** method با pointer receiver دارد، برای **همهٔ** methodها pointer receiver به کار ببرید. وگرنه type و pointer آن مجموعهٔ interfaceهای **متفاوتی** را ارضا می‌کنند، و ارسال یک مقدار جایی که interface انتظار می‌رود در زمان compile شکست می‌خورد.


## Exceptionها

> [!quote] از منبع
> - Go **exception handling ندارد**.
> - به‌جای exceptionها، **errorها** را دارد.

```go
func Divide(a, b float64) (float64, error) {
    if b == 0 {
        return 0, errors.New("division by zero")
    }
    return a / b, nil
}

v, err := Divide(10, 0)
if err != nil {
    log.Printf("failed: %v", err)   // errors are just values — check them
}
```

## `fmt.Errorf` در برابر `errors.New`

> [!quote] از منبع (ترجمه‌شده)
> `fmt.Errorf` **بیشتر** وقتی به کار می‌رود که بخواهیم **متن format‌شده** داخل error نمایش دهیم.

```go
// static message → errors.New
var ErrNotFound = errors.New("user not found")

// message with values → fmt.Errorf
return fmt.Errorf("user %q not found in region %q", id, region)

// wrap an existing error → %w keeps the chain intact
return fmt.Errorf("load user: %w", err)

// the caller can then test the chain
if errors.Is(err, ErrNotFound) { /* ... */ }
var vErr *ValidationError
if errors.As(err, &vErr) { /* ... */ }
```

| | `errors.New` | `fmt.Errorf` |
| -- | ------------ | ------------ |
| پیام | static | format‌شده (`%s`، `%d`، `%w`) |
| Wrapping | ❌ | ✅ با `%w` |
| کاربرد | sentinel errorها | errorهای contextual |

> [!tip] Conventionهای عملی
> 1. `error` همیشه **آخرین** مقدار برگشتی است.
> 2. wrapping با `%w` زنجیره را حفظ می‌کند — از آن استفاده کنید مگر آنکه عمداً بخواهید علت را پنهان کنید.
> 3. `panic` **error handling نیست**؛ برای خطای برنامه‌نویس و stateهای غیرقابل‌بازگشت است.

> [!example] تمرینی که منبع به آن اشاره دارد
> مطالب به **`WorkWithErrors-008`** در سورس‌کد دوره برای نمونه‌های قابل‌اجرای error handling اشاره می‌کند. در این vault هیچ moduleی Go نیست، پس قطعه‌کدهای بالا معادل‌های کامل و قابل‌اجرا هستند.

## Parameterها و مقدارهای برگشتی — مرجع سریع

```go
func Sum(nums ...int) int                     // variadic
func Split(s string) (string, string)         // multiple returns
func Parse(s string) (v int, err error)       // named returns
func Map[T, R any](in []T, f func(T) R) []R   // generics (Go 1.18+)
```

---

**قبلی:** [[17 - Constants and iota]] · **فهرست:** [[00 - Index]] · **بعدی:** [[19 - Interfaces, Embedding and defer]]

#go/functions/methods
