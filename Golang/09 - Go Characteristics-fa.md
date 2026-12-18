---
title: ویژگی‌های Go
lang: fa
dir: rtl
chapter: 9
section: مبانی زبان
tags:
  - golang
  - go
  - features
  - fundamentals
created: 2026-11-15
---

> [!abstract] فصل ۰۹ — مبانی زبان
> چهارده ویژگی Go را تعریف می‌کنند. با هم توضیح می‌دهند چرا Go **کوچک** است، چرا **سریع راه می‌افتد**، چرا **در سراسر coreها scale می‌شود**، و چرا برای ساختن یک web service به **هیچ framework نیاز ندارد**.

# ۰۹ — ویژگی‌های Go

## فهرست

### ۱. Go یک زبان compiled است

> [!info] کامپایل‌شده، باینری مستقل
> - کد منبع به یک **باینری سریع و مستقل** کامپایل می‌شود.
> - **بدون VM** — باینری **مستقیماً روی OS** اجرا می‌شود.

### ۲. Go type-safe است

- از عملیاتی که **typeهای ناسازگار را قاطی می‌کنند** جلوگیری می‌کند.
- **Strong static type system**.

### ۳. Go statically typed است

- typeها در **زمان compile** بررسی می‌شوند، نه در زمان اجرا.

```go
var n int = 5
var s string = "five"
// n + s        // compile error — not a run-time surprise
```

### ۴. Go garbage collection دارد

- **مدیریت خودکار حافظه** با یک garbage collector **کم‌تأخیر**.
- هرگز `free` صدا نمی‌زنید، اما همچنان می‌توانید وقتی مهم شد به `runtime.GC()` / تنظیم `GOGC` بزنید.

### ۵. Go برای concurrency ساخته شده

- **Goroutineها** و **channelها** برای concurrency سبک و با عملکرد بالا.
- یک goroutine با ~۲ کیلوبایت stack شروع می‌شود — می‌توانید صدها هزار از آن‌ها را اجرا کنید.

### ۶. Go cross-platform است

- با استفاده از **`GOOS`** و **`GOARCH`** برای **Linux، Windows، macOS، ARM** و بیشتر کامپایل می‌شود.

```bash
GOOS=linux   GOARCH=amd64 go build -o app-linux
GOOS=windows GOARCH=arm64 go build -o app.exe
GOOS=js      GOARCH=wasm  go build -o app.wasm
```

### ۷. Go ساده و مینیمال است

- **مشخصات کوچک زبان**؛ خواندن و یادگیری‌اش آسان.
- **بدون inheritance**، بدون generics *(تا Go 1.18)*، بدون پیچیدگی غیرلازم.

### ۸. Go یک standard library غنی دارد

- packageهای داخلی قوی برای **networking، web serverها، رمزنگاری، I/O، testing** و بیشتر.

### ۹. Go سریع است

- عملکردی **نزدیک به C**.
- دلیل: **باینری‌های static کامپایل‌شده**، **مدیریت کارآمد حافظه**، **goroutineها**.

### ۱۰. Go از مدیریت خودکار dependency پشتیبانی می‌کند

- با **`go mod`** که **moduleها، versioning** و **buildهای بازتولیدپذیر** را مدیریت می‌کند.

### ۱۱. مجموعهٔ مینیمال keywordها، functionهای داخلی و syntax

- تقریباً **۲۵ keyword**. یک keyword حلقه (`for`)، یک راه برای format کردن کد.

### ۱۲. Go tooling داخلی دارد

> [!example] ابزارها همراه زبان می‌آیند
> - `go build` — کامپایل
> - `go test` — تست‌ها و benchmarkها
> - `go fmt` — formatter (بدون آرگومان، بدون بحث سر سبک)
> - `go vet` — تحلیل static
> - `go run` — کامپایل + اجرا
>
> برای فهرست کامل [[08 - Go Toolchain Commands]] را ببینید.

### ۱۳. Go پشتیبانی خوبی برای parallelism فراهم می‌کند

- **Goroutineها به‌طور کارآمد روی OS threadها multiplex می‌شوند** (زمان‌بندی M:N).

### ۱۴. Go از composition به‌جای inheritance حمایت می‌کند

- **بدون OOP وراثتی سنتی**؛ از **interfaceها** و **struct embedding** استفاده می‌کند.

### ۱۵. Go باینری‌های مستقل تولید می‌کند

- خروجی کامپایل‌شده **هر چه برای اجرای برنامه لازم است** را در بر دارد — **بدون dependency بیرونی**.

## جدول خلاصه

| # | ویژگی | پیامد برای شما |
| :-: | -------------- | ------------------- |
| 1 | Compiled | راه‌اندازی سریع، بدون VM، یک باینری |
| 2 | Type-safe | خطاها در زمان compile |
| 3 | Statically typed | typeها زود بررسی می‌شوند |
| 4 | Garbage collected | بدون کنترل دستی حافظه، pause کم |
| 5 | Concurrency داخلی | Goroutineها + channelها |
| 6 | Cross-platform | یک‌خطی‌های `GOOS` / `GOARCH` |
| 7 | ساده | مشخصات کوچک، مرور آسان |
| 8 | stdlib غنی | HTTP، رمزنگاری، testing مجانی |
| 9 | سریع | نزدیک به عملکرد C |
| 10 | مدیریت dependency | `go.mod` / `go.sum` |
| 11 | Keywordهای کم | syntax کم برای حفظ کردن |
| 12 | tooling داخلی | toolchain جای pluginهای IDE را می‌گیرد |
| 13 | Parallelism | استفادهٔ کارآمد از coreها |
| 14 | Composition over inheritance | interfaceها + embedding |
| 15 | باینری‌های مستقل | imageهای container بسیار کوچک |

> [!tip] فلسفهٔ طراحی در یک خط
> **Less is more**: keywordهای کمتر، یک formatter، یک راه برای تست، یک راه برای build. این معامله عمدی است — Go از میان‌برهای expressive دست می‌کشد تا کدی بدهد که یک عضو تازهٔ تیم در روز اول می‌تواند بخواند.

---

**قبلی:** [[08 - Go Toolchain Commands]] · **فهرست:** [[00 - Index]] · **بعدی:** [[10 - Programming Paradigms]]

#go/foundations/features
