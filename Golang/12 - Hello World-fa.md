---
title: Hello World
lang: fa
dir: rtl
chapter: 12
section: مبانی زبان
tags:
  - golang
  - go
  - hello-world
  - basics
created: 2026-11-15
---

> [!abstract] فصل ۱۲ — مبانی زبان
> کوچک‌ترین برنامهٔ کامل Go، به همان شکلی که منبع می‌سازد: **یک پوشه بساز**، **`go mod init`**، **`main.go` را بنویس**، **format کن**، **run کن**.

# ۱۲ — Hello World

## گام‌ها

> [!example] قدم‌های اصلی
> 1. **یک پوشه بسازید** — مثلاً `helloworld`.
> 2. **دستور:** `go mod init helloworld`
> 3. یک فایل با پسوند `.go` می‌سازد → **`main.go`**.
> 4. **تابع `main` را بسازید.**
> 5. فایل را **auto-format** کنید (`gofmt`، یا VS Code با format-on-save).
> 6. **`go build`** یا **`go run .\main.go`**

## کد

```go
package main

import "fmt"

func main() {
    fmt.Println("Hello, World!")
}
```

> [!info] توضیح هر خط
> | خط | معنا |
> | ---- | ------- |
> | `package main` | این فایل به **package مربوط به `main`** تعلق دارد — compiler می‌داند باید یک **فایل اجرایی** تولید کند |
> | `import "fmt"` | import کردن package مربوط به **format** از standard library |
> | `func main()` | **نقطهٔ ورود**؛ Go دقیقاً دنبال همین نام می‌گردد |
> | `fmt.Println` | آرگومان‌هایش را چاپ می‌کند به‌همراه یک **خط جدید** |

## اجرا

```bash
go run main.go       # compile + execute in one step
# Hello, World!

go build -o helloworld .
./helloworld         # Windows: .\helloworld.exe
# Hello, World!
```

## پروژه‌ای که در آن زندگی می‌کند

```text
helloworld/
├── go.mod        ← created by `go mod init helloworld`
└── main.go       ← the code above
```

> [!info] `go.mod`
> ```text
> module helloworld
>
> go 1.23
> ```
> **مسیر module** (`helloworld`) به **پیشوند import** برای packageهای خودتان تبدیل می‌شود، مثلاً `import "helloworld/utils"`.

> [!warning] دو چیز اول خراب می‌شوند
> 1. **`package main` بدون `func main()`** → `runtime.main_main·f: function main is undeclared in the main package`.
> 2. **اجرای یک فایل در پوشه‌ای بدون `go.mod`** بیرون از `GOPATH` → `go: cannot find main module`. اول `go mod init` را اجرا کنید.

> [!tip] میان‌بر صفحه‌کلید
> در VS Code با extension مربوط به Go نصب‌شده **`Ctrl+F5`** (Run Without Debugging) را بزنید — دقیقاً مثل `go run` به یک فایل موقت کامپایل و اجرا می‌کند.

## از Hello World تا یک سرویس

```go
package main

import (
    "fmt"
    "net/http"
)

func main() {
    http.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
        fmt.Fprintln(w, "Hello, World!")
    })
    http.ListenAndServe(":8080", nil)
}
```

> [!success] همان برنامه، سطح بیشتر
> بدون framework، بدون فایل config، بدون dependency — `net/http` در standard library است. به همین دلیل Go برای سرویس‌های کوچک و ابزارهای CLI محبوب است: فاصلهٔ میان *«Hello, World!»* و *«سرویس قابل‌اجرا»* حدود **پنج خط** است.

---

**قبلی:** [[11 - Software Design Principles]] · **فهرست:** [[00 - Index]] · **بعدی:** [[13 - fmt Package and Strings]]

#go/foundations/hello-world
