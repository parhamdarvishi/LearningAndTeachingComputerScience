---
title: Variableها و Zero Valueها
lang: fa
dir: rtl
chapter: 15
section: Variableها و Typeها
tags:
  - golang
  - go
  - variables
  - zero-value
created: 2026-11-15
---

> [!abstract] فصل ۱۵ — Variableها و Typeها
> یک **variable** یک **مکان حافظهٔ نام‌دار** در حافظهٔ کامپیوتر است. Go **statically typed** است، پس هر variable یک type دارد که در زمان اعلام ثابت می‌شود — و هر variable **زندگی‌اش را با یک zero value شروع می‌کند**، هرگز با داده‌ی زائد.

# ۱۵ — Variableها و Zero Valueها

## variable چیست؟

> [!quote] از منبع (ترجمه‌شده)
> در برنامه‌نویسی، یک **variable** یک **نام برای یک تکه از حافظه** در کامپیوتر است که در آن **داده** ذخیره می‌شود. variableها در برنامه‌نویسی را می‌توان به‌شکل یک **جعبه با نام** تصور کرد که اطلاعات درون آن ذخیره شده. در هر اندازه‌ای که برنامه لازم دارد، variableها می‌توانند **ساخته، ویرایش و حذف** شوند.

```text
        name              value
   ┌───────────┐   ┌──────────────────┐
   │   "age"   │──►│  37  (int)       │   ← a named box in memory
   └───────────┘   └──────────────────┘
```

> [!tip] چطور به typeها فکر کنیم (توصیهٔ منبع، ترجمه‌شده)
> توصیه می‌شود به مقدارها از دریچهٔ **Value Type / Reference Type** نگاه کنید، و به‌شکل **Value Semantics / Reference-like types** استدلال کنید — و **pointerها** را در خاطر داشته باشید. ببینید [[22 - Value vs Reference Types and Pointers]].

## اعلام variableها

> [!quote] از منبع
> - Golang **statically typed** است — باید data type آن را مشخص کنید.
> - **درون یک تابع**، دستور short assignment یعنی `:=` می‌تواند به‌جای اعلام `var` با type ضمنی به کار رود.
> - **بیرون از یک تابع**، هر دستور با یک keyword شروع می‌شود (`var`، `func` و غیره)، پس ساختار `:=` **در دسترس نیست**.

```go
var x int = 15      // explicit type + value
var y = 15          // type inferred from the value
var z int           // declared, zero value = 0

func main() {
    x := 15         // short declaration — only inside functions
    name := "Parham"
    _ = name
    fmt.Println(x, y, z)
}
```

| شکل | کجا | مثال |
| ---- | ----- | ------- |
| `var name Type = value` | هر جا | `var port int = 8080` |
| `var name = value` | هر جا | `var port = 8080` |
| `var name Type` | هر جا | `var port int` → `0` |
| `name := value` | **فقط درون تابع‌ها** | `port := 8080` |

> [!warning] `:=` بیرون از یک تابع یک خطای syntax است
> variableهای سطح package باید از `var` استفاده کنند. `x := 15` در بالای یک فایل با *«non-declaration statement outside function body»* شکست می‌خورد.

> [!example] اعلام‌های گروه‌بندی‌شده
> `var` (مثل `import`) می‌تواند در یک بلوک گروه‌بندی شود:
> ```go
> var (
>     host    string = "localhost"
>     port    int    = 8080
>     verbose bool   = true
> )
> ```

## Zero valueها

> [!quote] از منبع
> در Go، همهٔ variableها به **مقدار zero** خود initialize می‌شوند. برای typeهای عددی آن مقدار `0` است؛ برای stringها یک **string خالی**؛ برای booleanها `false`؛ برای pointerها، مقدار zero همان **`nil`** است.

| Type | Zero value |
| ---- | ---------- |
| `int`، `int64`، `uint`، `float64`، … | `0` / `0.0` |
| `string` | `""` (خالی، **نه** nil) |
| `bool` | `false` |
| pointer (`*T`)، `map`، `slice`، `chan`، `func`، `interface` | `nil` |
| `struct` | هر فیلد روی مقدار zero **خودش** تنظیم می‌شود |
| `array` | هر عضو روی مقدار zero خودش تنظیم می‌شود |

```go
var i int        // 0
var s string     // ""
var b bool       // false
var p *int       // nil
var m map[string]int // nil  (reading is fine, writing panics — use make)
var sl []int     // nil  (readable, len 0)
```

> [!info] چرا zero valueها مهم‌اند
> به لطف zero valueها، **اعلام‌های `var` همیشه امن و idiomatic هستند**. به constructorی که «پیش‌فرض‌های سالم» را تنظیم کند نیاز ندارید — یک struct خالی معتبر و قابل‌استفاده است. این همان چیزی است که serialize کردن (JSON)، مقایسه و تست کردن structهای Go را آسان می‌کند.

## debugging مقدار یک variable

> [!example] `scanf` و آدرس یک variable
> ```go
> var name string
> fmt.Print("What is the value? ")
> fmt.Scanf("%s", &name)         // "&" = "where is the variable?" — pass its address
> fmt.Println("Hello,", name)
> ```

```text
   stdin ──► fmt.Scanf("%s", &name)
                          │
                          ▼
                  ┌──────────────┐
                  │  name  [  ]  │   ← the variable (a box)
                  └──────────────┘
                          ▲
                     &name = its address
```

> [!warning] فراموش کردن `&`
> `fmt.Scanf("%s", name)` کامپایل می‌شود و سپس **در زمان اجرا panic می‌کند** (`reflect: call of reflect.Value.SetString on zero Value`) یا `name` را خالی می‌گذارد. همیشه به تابع‌های خانوادهٔ `Scan` یک pointer بدهید.

## Constantها

> [!quote] از منبع
> - Constantها مثل variableها اعلام می‌شوند، اما با keyword **`const`**.
> - Constantها می‌توانند مقدارهای **کاراکتر، string، boolean یا عددی** باشند.
> - Constantها **نمی‌توانند** با syntax `:=` اعلام شوند.

```go
const Pi = 3.14159
const Greeting string = "hello"
const Debug = false

const (
    KB = 1024
    MB = KB * 1024
    GB = MB * 1024
)
```

> [!info] Constantها تا وقتی به type نیاز داشته باشند untyped هستند
> `const Pi = 3.14159` یک constant اعشاری **untyped** است — هر جا هر type عددی انتظار می‌رود می‌تواند بدون تبدیل استفاده شود. `const Pi float32 = 3.14159` را فقط وقتی اعلام کنید که باید type را pin کنید.

> [!tip] مرتبط: `iota` برای constantهای شمارشی
> constantهای عددی پشت‌سرهم با `iota` تولید می‌شوند — پوشش داده شده در [[17 - Constants and iota]].

---

**قبلی:** [[14 - Packages and Modules]] · **فهرست:** [[00 - Index]] · **بعدی:** [[16 - Types and Type Conversion]]

#go/types/variables
