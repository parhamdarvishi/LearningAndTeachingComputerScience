---
title: دستورهای Go Toolchain
lang: fa
dir: rtl
chapter: 8
section: Tooling و Environment
tags:
  - golang
  - go
  - cli
  - toolchain
created: 2026-11-15
---

> [!abstract] فصل ۰۸ — Tooling و Environment
> در Go **toolchain همان IDE است**. هر دستوری که لازم دارید — build، test، format، vet، docs، dependencyها — یک sub-command از `go` است. `go help` را تایپ کنید و فهرست کامل را می‌گیرید؛ این یادداشت توضیح می‌دهد هر کدام برای چه است.

# ۰۸ — دستورهای Go Toolchain

## فهرست دستورها

> [!quote] `go help` — دستورها این‌ها هستند:
>
> | دستور | هدف |
> | ------- | ------- |
> | `go bug` | شروع یک **گزارش باگ** (مرورگر را با اطلاعات environment باز می‌کند) |
> | `go build` | **کامپایل** packageها و dependencyها |
> | `go clean` | حذف فایل‌های object و cache |
> | `go doc` | نمایش **مستندات** یک package یا symbol |
> | `go env` | چاپ اطلاعات **environment مربوط به Go** |
> | `go fix` | به‌روزرسانی packageها برای استفاده از **APIهای جدید** |
> | `go fmt` | `gofmt` — **format دوبارهٔ** سورس‌های package |
> | `go generate` | تولید فایل‌های Go با پردازش سورس |
> | `go get` | افزودن **dependencyها** به module فعلی و نصب آن‌ها |
> | `go install` | کامپایل و **نصب** packageها و dependencyها |
> | `go list` | فهرست packageها یا moduleها |
> | `go mod` | **نگهداری module** (`init`، `tidy`، `download`، `why`، `vendor`) |
> | `go work` | **نگهداری workspace** (`go.work` چندانمایانه) |
> | `go run` | کامپایل و **اجرای** یک برنامهٔ Go |
> | `go telemetry` | مدیریت داده و تنظیمات **telemetry** |
> | `go test` | **تست** packageها |
> | `go tool` | اجرای یک ابزار مشخص Go (مثلاً `go tool compile`، `pprof`) |
> | `go version` | چاپ **نسخهٔ Go** |
> | `go vet` | گزارش **اشتباه‌های محتمل** در packageها |

## آن‌هایی که هر روز تایپ می‌کنید

```bash
go run .                    # compile + run the current module
go build -o app .           # produce a binary named "app"
go test ./... -race -v      # every package, race detector on, verbose output
go test -bench . -benchmem  # benchmarks with allocation stats
go fmt ./...                # reformat the whole tree
go vet ./...                # catch likely mistakes (printf args, lost cancel, etc.)
go mod tidy                 # add missing deps + remove unused ones
go mod why github.com/x/y   # explain why a dependency is in the graph
go doc fmt.Printf           # documentation without leaving the terminal
go list -m all              # the full module dependency graph
```

## دسته‌بندی بر اساس کار

> [!example] جریان کاری روزمره
> | کار | دستور |
> | ---- | ------- |
> | شروع یک پروژه | `go mod init module/name` |
> | افزودن یک dependency | `go get github.com/gin-gonic/gin@latest` |
> | تمیز کردن `go.mod` / `go.sum` | `go mod tidy` |
> | Build برای یک platform دیگر | `GOOS=linux GOARCH=amd64 go build` |
> | اجرای app | `go run .` |
> | نصب یک ابزار CLI | `go install github.com/x/y@latest` |
> | بررسی formatting | `gofmt -l .` (فایل‌هایی که نیاز دارند را فهرست می‌کند) |

> [!example] quality gate پیش از یک commit
> ```bash
> gofmt -l .          # must print nothing
> go vet ./...        # must print nothing
> go test ./... -race # must pass
> staticcheck ./...   # optional but recommended
> ```

> [!warning] `go get` دیگر باینری نصب نمی‌کند
> در module mode، `go get` فقط **`go.mod` را ویرایش می‌کند**. برای نصب یک command با مسیر module، از `go install package@version` استفاده کنید — مثلاً `go install golang.org/x/tools/gopls@latest`.

> [!tip] هر دستور help داخلی دارد
> `go help build`، `go help testflag`، `go help modules`، `go help gopath` — toolchain خودش را مستند می‌کند، و همیشه مستندات هم‌نسخه است.

---

**قبلی:** [[07 - Workspace, GOROOT and GOPATH]] · **فهرست:** [[00 - Index]] · **بعدی:** [[09 - Go Characteristics]]

#go/tooling/commands
