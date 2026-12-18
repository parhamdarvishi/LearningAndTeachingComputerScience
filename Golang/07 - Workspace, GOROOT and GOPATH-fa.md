---
title: Workspace، GOROOT و GOPATH
lang: fa
dir: rtl
chapter: 7
section: Tooling و Environment
tags:
  - golang
  - go
  - gopath
  - goroot
  - modules
created: 2026-11-15
---

> [!abstract] فصل ۰۷ — Tooling و Environment
> دو environment variable توضیح می‌دهند که Go کجا دنبال چیزها می‌گردد: **`GOROOT`** (جایی که SDK نصب است) و **`GOPATH`** (جایی که downloadها، باینری‌ها و cacheهای شما زندگی می‌کنند). از زمان **Go modules** (1.11) به‌ندرت `GOPATH` را دستی لمس می‌کنید — اما هنوز باید بدانید چیست.

# ۰۷ — Workspace، GOROOT و GOPATH

## workspace چیست

> [!quote] از منبع
> یک **workspace** پوشه‌ای است که برای یک پروژه استفاده می‌شود — انتظار می‌رود هر پروژه درون workspace خودش زندگی کند. پس از نصب می‌توانید این را با **`go env`** بررسی کنید.

```bash
go env GOROOT GOPATH GOBIN GOMODCACHE
```

## چیدمان کلاسیک workspace (`GOPATH`)

> [!example] سه پوشه
> | پوشه | محتوا |
> | ------ | -------- |
> | **`src`** | فایل‌های منبع — **کد پروژه** و کتابخانه‌های مشترک |
> | **`pkg`** | فایل‌های غیراجرایی و کتابخانه‌های مشترک (packageهای کامپایل‌شده، module cache) |
> | **`bin`** | فایل‌های اجرایی نصب‌شده با **`go install`** |

```text
$GOPATH/
├── src/                     ← project code + third-party source (old style)
│   └── github.com/you/app/
├── pkg/                     ← compiled archives / module cache
│   └── mod/                 ← downloaded modules (GOMODCACHE)
└── bin/                     ← `go install` output, e.g. mycli.exe
```

> [!warning] چیدمان `src` قدیمی است
> پیش از moduleها، **همهٔ** کد باید در `$GOPATH/src/github.com/...` زندگی می‌کرد. با `go mod`، یک پروژه می‌تواند **هر جایی** باشد و dependencyهایش در `go.mod` اعلام می‌شوند. `bin` را روی `PATH` خود نگه دارید — آن بخش همچنان مهم است.

## GOROOT در برابر GOPATH

> [!info] تفاوت در یک جمله
> **`GOROOT`** به Go می‌گوید *خود SDK مربوط به Go کجا نصب است*؛ **`GOPATH`** مکانی است که Go برای *packageها و ابزارهای دانلود/نصب‌شدهٔ شما* استفاده می‌کند.

| متغیر | معنا | مقدار معمول |
| -------- | ------- | ------------- |
| **`GOROOT`** | جایی که Go SDK نصب است | `C:\Program Files\Go` (Windows)، `/usr/local/go` (Linux/macOS) |
| **`GOPATH`** | workspace شما برای downloadها و ابزارهای نصب‌شده | `C:\Users\<you>\go`، `~/go` |
| **`GOBIN`** | جایی که `go install` باینری‌ها را می‌گذارد (پیش‌فرض `$GOPATH/bin`) | خالی → `$GOPATH/bin` |
| **`GOMODCACHE`** | جایی که نسخه‌های module cache می‌شوند | `$GOPATH/pkg/mod` |

> [!quote] از منبع
> - **GOROOT و GOPATH دو environment variable متفاوت‌اند**، و با Go modules مدرن معمولاً لازم نیست `GOPATH` را دستی مدیریت کنید.
> - **GOROOT** به Go می‌گوید *خود Go SDK کجا نصب است*. مثلاً مسیرهایی از جنس `C:\Users\Asus\go` همان `GOPATH` هستند، در حالی که SDK در `GOROOT` زندگی می‌کند.
> - Go می‌داند که `fmt` بخشی از **standard library درون `GOROOT`** است.
> - **GOPATH** مکانی است که Go برای **packageها و ابزارهای دانلود/نصب‌شدهٔ شما** استفاده می‌کند.

```text
C:\
├── Program Files\Go\        ← GOROOT  (the SDK: bin/, src/, pkg/)
│   └── src\fmt\             ← the standard library source
└── Users\you\go\            ← GOPATH  (default on Windows)
    ├── pkg\mod\             ← downloaded modules
    └── bin\                 ← installed executables
```

> [!tip] تقریباً هرگز GOROOT را تنظیم نمی‌کنید
> نصب‌کننده آن را تنظیم می‌کند. تنظیم دستی `GOROOT` علت رایج broken شدن toolchainها است. اگر نیاز به override چیزی دارید، **`GOPATH`** یا **`GOBIN`** را override کنید، نه `GOROOT`.

## Module mode در برابر GOPATH mode

| | GOPATH mode (قدیمی) | Module mode (امروز) |
| -- | -------------------- | ------------------- |
| محل پروژه | باید درون `$GOPATH/src` باشد | هر جایی روی دیسک |
| Dependencyها | `go get` در `$GOPATH/src` | `go.mod` + `go.sum`، cache‌شده در `GOMODCACHE` |
| نسخه‌ها | یک نسخه به ازای هر workspace (مشکلات بازتولیدپذیری) | به ازای هر module، بازتولیدپذیر |
| فعال‌سازی با | `GO111MODULE=off` | پیش‌فرض از Go 1.16 |

> [!success] نکتهٔ عملی
> هر جایی یک پوشه بسازید → `go mod init module/name` → کد بنویسید → `go build`. `GOROOT` و `GOPATH` به جزئیات پیاده‌سازی نامرئی تبدیل می‌شوند مگر آنکه tooling را debug کنید یا CLIها را با `go install` منتشر کنید.

---

**قبلی:** [[06 - Interpreted vs Compiled]] · **فهرست:** [[00 - Index]] · **بعدی:** [[08 - Go Toolchain Commands]]

#go/tooling/environment
