---
title: Packageها و Moduleها
lang: fa
dir: rtl
chapter: 14
section: مبانی زبان
tags:
  - golang
  - go
  - packages
  - modules
  - imports
created: 2026-11-15
---

> [!abstract] فصل ۱۴ — مبانی زبان
> در Go، یک **package** یک پوشه از فایل‌های `.go` است که یک واحد کد کامپایل‌شده و یک namespace می‌سازد. یک **module** خودِ پروژه است که با `go.mod` شناسایی می‌شود. این فصل نام‌گذاری، visibility، packageهای `main` در برابر library، importها و `init` را پوشش می‌دهد.

# ۱۴ — Packageها و Moduleها

## package چیست؟

> [!quote] از منبع
> در Go (Golang)، یک **package** راهی برای **سازمان‌دهی و استفادهٔ مجدد از کد** است. یکی از بلوک‌های سازندهٔ اصلی زبان است.
>
> یک **package** یک **پوشه** است که یک یا چند فایل `.go` در آن است و یک **namespace** برای قابلیت‌های مرتبط فراهم می‌کند. **هر فایل Go دقیقاً به یک package تعلق دارد** (در بالای فایل با `package <name>` اعلام می‌شود).

> [!quote] از منبع (ترجمه‌شده)
> یک **package** مجموعه‌ای از فایل‌های Go است که با هم یک **واحد کد** می‌سازند.

| مزیت | معنا |
| ------- | ------- |
| **سازمان‌دهی کد** | گروه‌بندی قابلیت‌های مرتبط |
| **کپسوله‌سازی** | کنترل اینکه چه چیزی **exported (public)** در برابر **unexported (private)** باشد |
| **استفادهٔ مجدد** | اجازه دادن به packageهای دیگر برای import و استفاده از کد شما |
| **مدیریت dependency** | ممکن کردن توسعهٔ **modular** |

> [!quote] از منبع (ترجمه‌شده)
> ایده این است که **واحدهای معنایی قابلیت** را به packageهای مختلف جدا کنیم. — *Go In Action*

```text
myapp/
├── go.mod                  module myapp
├── main.go                 package main      ← executable
├── internal/
│   └── store/
│       ├── store.go        package store     ← library
│       └── memory.go       package store
└── utils/
    └── strings.go          package utils     ← library
```

## Conventionهای نام‌گذاری package

> [!quote] از منبع
> - از نام **پوشه**‌ای که package را در بر دارد استفاده کنید.
> - نام‌های **کوتاه، فشرده و با حروف کوچک** استفاده کنید، چون هنگام توسعه زیاد تایپ می‌شوند.
> - نام **یکتا** لازم **نیست**.

```go
package store     // short, lowercase, matches the folder
package StoreMgr  // capitalised, acronym — not idiomatic
package utils_pkg // underscores — not idiomatic
```

## نوع‌های package

> [!example] دو نوع
> **۱. package `main`**
> - باید یک تابع `main()` داشته باشد.
> - به یک **باینری اجرایی** کامپایل می‌شود.
>
> **۲. packageهای library (غیر-`main`)**
> - **کد قابل‌استفادهٔ مجدد** فراهم می‌کنند.
> - به‌تنهایی به فایل اجرایی کامپایل **نمی‌شوند**.

> [!quote] package مربوط به `main`
> نام package `main` در Go **معنای خاصی** دارد. به command مربوط به Go می‌گوید که این package **قصد دارد به یک باینری اجرایی کامپایل شود**. همهٔ برنامه‌های اجرایی که در Go می‌سازید باید یک package به نام `main` داشته باشند.
>
> وقتی compiler به package `main` برمی‌خورد باید یک **تابع به نام `main()`** هم پیدا کند؛ وگرنه هیچ باینری ساخته نمی‌شود. `main()` همان **نقطهٔ ورود** است، پس بدون آن برنامه نقطهٔ شروع ندارد. نام باینری نهایی همان نام پوشه‌ای است که package `main` در آن اعلام شده.

> [!warning] یک package به ازای هر پوشه
> از منبع (ترجمه‌شده): *هر پوشه package خودش را دارد، و همهٔ فایل‌های `.go` درون آن پوشه باید نام package **یکسانی** اعلام کنند.* نمی‌توانید هم `package main` و هم `package xxxx` در یک پوشه داشته باشید — build با *«found packages main and xxxx»* شکست می‌خورد.

## Exported در برابر unexported

> [!quote] از منبع
> در Go، visibility با **حروف بزرگ/کوچک بودن** تعیین می‌شود:
> - functionها، typeها و variableهایی که با **حرف بزرگ** شروع می‌شوند *exported* (public) هستند.
> - آن‌هایی که با **حرف کوچک** شروع می‌شوند *unexported* (private) هستند.

```go
func PublicFunc()  {}   // exported   — visible from other packages
func privateFunc() {}   // unexported — visible only inside this package

type User struct {
    Name  string   // exported field
    email string   // unexported field
}
```

> [!info] یک type غیر-exported هم می‌تواند escape کند
> چنان‌که منبع اشاره می‌کند: یک تابع می‌تواند **مقداری از یک type غیر-exported برگرداند**، و آن مقدار برای هر تابع فراخواننده قابل‌دسترس است، حتی یکی که در یک **package متفاوت** اعلام شده. فراخواننده نمی‌تواند آن type را *نام ببرد*، اما می‌تواند از مقدار و متدهای exported آن استفاده کند.

> [!tip] مرتبط: فیلدهای `struct` از همان قاعده تبعیت می‌کنند
> از منبع (ترجمه‌شده): *درون یک `struct`، اگر فیلدی با حرف کوچک شروع شود، قواعد `export` همچنان اعمال می‌شوند.* پس `User.email` بیرون از package خودش نامرئی است — این‌طور Go کپسوله‌سازی را انجام می‌دهد. ببینید [[23 - OOP in Go vs CSharp]].


## Import

> [!example] import کردن packageها با مسیر module
> ```go
> import "fmt"
> import "myapp/utils"
> ```
>
> یا گروه‌بندی‌شده:
> ```go
> import (
>     "fmt"
>     "myapp/utils"
> )
> ```
>
> ```go
> import (
>     _ "github.com/lib/pq"     // blank import — side effects only (init / driver registration)
>     . "fmt"                   // dot import — discouraged, pollutes the namespace
>     l "myapp/logger"          // alias — useful when two packages share a name
> )
> ```

> [!info] Convention: نام package == آخرین عضو مسیر import
> `import "math/rand"` → از `rand.Intn` استفاده می‌کنید. `import "net/http"` → از `http.Get` استفاده می‌کنید. compiler این را **الزام نمی‌کند**، اما `go vet` و هر linterی وقتی آن را بشکنید شکایت می‌کنند.

## Importهای راه دور و `go get`

> [!quote] از منبع
> روند بزرگی برای اشتراک کد از طریق **distributed version control systemها (DVCS)** مثل GitHub، Launchpad و Bitbucket وجود دارد. tooling مربوط به Go **پشتیبانی داخلی** برای **fetch کردن کد منبع** از این سایت‌ها دارد.
>
> وقتی برنامه‌ای با مسیر import راه دور build می‌کنید، tooling package را از DVCS fetch می‌کند و آن را در module cache در مکانی که با URL مطابق است می‌گذارد. fetch کردن با **`go get`** انجام می‌شود، که **بازگشتی** است: درخت سورس را می‌پیماید و هر dependencyای که پیدا کند fetch می‌کند.

```go
import "github.com/spf13/viper"     // a URL in the import path
```

```bash
go get github.com/spf13/viper@latest   # add + download (edits go.mod / go.sum)
go get -u ./...                        # update dependencies of the current module
go mod tidy                            # remove unused, add missing
```

> [!info] DVCS چیست؟
> **DVCS = Distributed Version Control System** — نوعی از سامانهٔ کنترل نسخه که در آن **هر توسعه‌دهنده یک کپی کامل از repository، شامل تاریخچه‌اش، روی کامپیوتر خودش دارد**. **Git** محبوب‌ترین DVCS است.

## module چیست؟

> [!quote] از منبع (ترجمه‌شده)
> یک **module** کل پروژهٔ Go است، که **هویت و dependencyهایش** در فایل **`go.mod`** اعلام می‌شوند.

```text
module github.com/you/myapp

go 1.23

require (
    github.com/gin-gonic/gin v1.10.0
    go.uber.org/zap v1.27.0
)
```

| فایل | هدف |
| ---- | ------- |
| **`go.mod`** | مسیر module، نسخهٔ Go، dependencyهای مستقیم |
| **`go.sum`** | checksumهای رمزنگاری — تضمین‌کنندهٔ buildهای بازتولیدپذیر |
| **`go.work`** | workspace چند-ماژولی اختیاری |

## `init`

> [!quote] از منبع
> همهٔ تابع‌های `init` که compiler کشف می‌کند، برنامه‌ریزی می‌شوند تا **پیش از** اجرای تابع `main` اجرا شوند.
>
> تابع‌های `init` برای **راه‌اندازی packageها**، **initialize کردن variableها**، یا انجام هر **bootstrapping** دیگری که پیش از اجرای برنامه لازم دارید عالی‌اند.

```go
package db

var conn *sql.DB

func init() {
    // runs before main(), exactly once per package, in dependency order
    conn = mustConnect()
}
```

> [!warning] قاعده‌های سرانگشتی `init`
> - **یک‌بار** اجرا می‌شود، پس از initialize شدن variableهای سطح package، **پیش از `main()`**.
> - در **ترتیب dependency** اجرا می‌شود — ‌`init` یک package بعد از ‌`init` هر چیزی که import می‌کند اجرا می‌شود.
> - بدون آرگومان، بدون مقدار برگشتی، و **نمی‌توان** صریحاً صدایش زد.
> - وقتی ترتیب یا مدیریت خطا مهم است constructor صریح `New(...)` را ترجیح دهید؛ از `init` برای ثبت driver و پیش‌فرض‌های ساده استفاده کنید.

> [!info] `init` و blank identifier
> `init` معمولاً همراه با blank identifier یعنی `_` فهمیده می‌شود — import کردن یک package به‌شکل `_ "driver"` تابع `init()` آن (مثلاً `sql.Register`) را **بدون** دادن نامی برای استفاده اجرا می‌کند.

---

**قبلی:** [[13 - fmt Package and Strings]] · **فهرست:** [[00 - Index]] · **بعدی:** [[15 - Variables and Zero Values]]

#go/foundations/packages
