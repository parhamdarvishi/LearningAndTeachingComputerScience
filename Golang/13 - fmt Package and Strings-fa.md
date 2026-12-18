---
title: Package مربوط به fmt و Stringها
lang: fa
dir: rtl
chapter: 13
section: مبانی زبان
tags:
  - golang
  - go
  - fmt
  - strings
created: 2026-11-15
---

> [!abstract] فصل ۱۳ — مبانی زبان
> `fmt` اولین packageی است که هر برنامهٔ Go import می‌کند. **چهار خانواده** دارد — printing، ساختن string، نوشتن در یک writer و خواندن ورودی — به‌علاوهٔ **format verbها** که هر توسعه‌دهندهٔ Go حفظشان می‌کند.

# ۱۳ — Package مربوط به fmt و Stringها

## چهار خانواده

### ۱. Print — نوشتن روی کنسول

| تابع | رفتار |
| -------- | --------- |
| `fmt.Print(...)` | چاپ معمولی، **بدون** خط جدید |
| `fmt.Println(...)` | چاپ **با یک خط جدید** |
| `fmt.Printf(format, ...)` | چاپ **با یک format string** |

```go
fmt.Print("Hello")            // Hello
fmt.Println("Hello")          // Hello
fmt.Printf("Hello, %s!\n", n) // Hello, Parham!
```

### ۲. Sprint — برگرداندن یک string به‌جای چاپ

> [!quote] از منبع
> **Sprint**: به‌جای چاپ کردن چیزی، یک **String برمی‌گردانند**.

| تابع | رفتار |
| -------- | --------- |
| `fmt.Sprint(...)` | format معمولی، یک `string` برمی‌گرداند |
| `fmt.Sprintln(...)` | format با یک خط جدید، یک `string` برمی‌گرداند |
| `fmt.Sprintf(format, ...)` | خروجی format‌شده، یک `string` برمی‌گرداند |

```go
s  := fmt.Sprint("a", "b")             // "ab"
sl := fmt.Sprintln("a", "b")           // "a b\n"
sf := fmt.Sprintf("%s-%d", "item", 7)  // "item-7"
```

### ۳. Fprint — نوشتن در هر `io.Writer`

> [!quote] از منبع
> **Fprint** — وقتی می‌خواهید خروجی به یک **Writer** برود به‌جای کنسول.

| تابع | رفتار |
| -------- | --------- |
| `fmt.Fprint(w, ...)` | در `w` می‌نویسد |
| `fmt.Fprintln(w, ...)` | در `w` با یک خط جدید می‌نویسد |
| `fmt.Fprintf(w, format, ...)` | خروجی format‌شده را در `w` می‌نویسد |

```go
// w can be os.Stdout, a *bytes.Buffer, an http.ResponseWriter, a file, a gzip.Writer…
fmt.Fprintf(os.Stderr, "error: %v\n", err)
```

> [!tip] قاعدهٔ نام‌گذاری
> - **`S`** = **S**tring (یک string برمی‌گرداند)
> - **`F`** = **F**ile/writer (اول یک `io.Writer` می‌گیرد)
> - **هیچ‌کدام** = خروجی استاندارد
>
> `Print` / `Println` / `Printf` × `S…` × `F…` = ۹ تابع که یک موتور format مشترک دارند.

### ۴. Scan — خواندن ورودی

| تابع | رفتار |
| -------- | --------- |
| `fmt.Scan(&x)` | مقادیر **جدا‌شده با فاصله** را می‌خواند |
| `fmt.Scanln(&x, &y)` | یک **خط** را می‌خواند، در خط جدید متوقف می‌شود |
| `fmt.Scanf(format, &x)` | بر اساس یک **format** می‌خواند |

```go
var name string
fmt.Print("What is your name? ")
fmt.Scanln(&name)
fmt.Println("Hello,", name)
```

> [!warning] `Scan` به pointer نیاز دارد
> هر آرگومان باید یک **pointer** باشد (`&name`). بدون `&`، مقدار خوانده‌شده هیچ‌جا نوشته نمی‌شود و variable در مقدار zero خود می‌ماند. این باگ کلاسیک هفتهٔ اول است — ببینید [[15 - Variables and Zero Values]].

## Format verbها

> [!quote] format verbهای Go
>
> | Verb | معنا | خروجی نمونه |
> | :--: | ------- | -------------- |
> | `%T` | **type** مقدار | `main.User` |
> | `%d` | **عدد صحیح** | `42` |
> | `%c` | **کاراکتر** | `A` |
> | `%q` | کاراکتر / string **در گیومه** | `"hello"` |
> | `%s` | **string ساده** | `hello` |
> | `%t` | **true یا false** | `true` |
> | `%f` | **عدد اعشاری** | `3.140000` |
> | `%.2f` | عدد اعشاری **تا ۲ رقم اعشار** | `3.14` |
> | `%v` | format پیش‌فرض هر مقدار | `{Parham 30}` |
> | `%+v` | struct با **نام فیلدها** | `{Name:Parham Age:30}` |
> | `%p` | آدرس pointer | `0xc0000140a0` |

```go
type User struct{ Name string; Age int }
u := User{Name: "Parham", Age: 30}

fmt.Printf("%T\n",  u)   // main.User
fmt.Printf("%v\n",  u)   // {Parham 30}
fmt.Printf("%+v\n", u)   // {Name:Parham Age:30}
fmt.Printf("%.2f\n", 3.14159) // 3.14
fmt.Printf("%q\n", "hi")      // "hi"
```

> [!tip] `%+v` همان debugger شماست
> نه بار از ده بار، `fmt.Printf("%+v\n", value)` سریع‌تر از یک breakpoint می‌گوید چه چیزی غلط است. برای structهای تودرتو، `%#v` نمایش syntax Go را چاپ می‌کند.

## Stringها در Go

> [!quote] از منبع
> یک string در Go **نمی‌تواند null/nil باشد**. **مقدار zero آن یک string خالی** است.

```go
var s string
fmt.Println(s == "")       // true
fmt.Println(len(s))        // 0
```

> [!info] stringها در عمل برش‌های immutable از بایت هستند
> - یک string یک توالی **فقط‌خواندنی** از **بایت‌ها** است، معمولاً UTF-8.
> - `len(s)` **بایت** می‌دهد، نه کاراکتر — برای کاراکترها از `utf8.RuneCountInString(s)` استفاده کنید.
> - `s[i]` یک **بایت** (`uint8`) می‌دهد؛ پیمایش با `for i, r := range s` **rune** می‌دهد.

> [!example] تمرین — فهرست متدهای string
> packageهای `strings` و `strconv` را کاوش کنید و بنویسید هر کدام چه می‌کند:
>
> | متد | هدف |
> | ------ | ------- |
> | `strings.Contains(s, sub)` | آزمون زیررشته |
> | `strings.HasPrefix / HasSuffix` | آزمون پیشوند / پسوند |
> | `strings.ToUpper / ToLower` | تبدیل حروف بزرگ/کوچک |
> | `strings.Split(s, ",")` | تقسیم به یک slice |
> | `strings.Join(parts, ",")` | چسباندن یک slice |
> | `strings.TrimSpace(s)` | حذف فاصله از دو سر |
> | `strings.Replace / ReplaceAll` | جایگزینی رخدادها |
> | `strings.Builder` | الحاق مکرر کارآمد |
> | `strconv.Atoi`، `strconv.Itoa` | String ⇄ int (ببینید [[16 - Types and Type Conversion]]) |

```go
var b strings.Builder          // never do s += x in a loop
for i := 0; i < 3; i++ {
    fmt.Fprintf(&b, "item%d ", i)
}
fmt.Println(b.String())        // "item0 item1 item2 "
```

---

**قبلی:** [[12 - Hello World]] · **فهرست:** [[00 - Index]] · **بعدی:** [[14 - Packages and Modules]]

#go/foundations/fmt
