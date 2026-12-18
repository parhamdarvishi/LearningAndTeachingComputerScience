---
title: Interpreted در برابر Compiled
lang: fa
dir: rtl
chapter: 6
section: Tooling و Environment
tags:
  - golang
  - go
  - compiler
  - performance
created: 2026-11-15
---

> [!abstract] فصل ۰۶ — Tooling و Environment
> Go یک زبان **compiled** است. فهمیدن اینکه این چه یعنی — و اینکه چطور با یک زبان **interpreted** مثل Python یا JavaScript فرق دارد — **سرعت** Go، **مرحلهٔ build** آن، و اینکه چرا یک باینری واحد به‌جای سورس‌کد تحویل می‌دهید را توضیح می‌دهد.

# ۰۶ — Interpreted در برابر Compiled

## چطور کد اجرا می‌شود

### زبان‌های compiled

> [!quote] زبان compiled
> - پیش از اجرا، **کل کد منبع** توسط یک **compiler** به **machine code (باینری)** تبدیل می‌شود.
> - فایل نهایی سپس **بدون نیاز به compiler** اجرا می‌شود.
> - مثال‌ها: **C، C++، Rust، Go**

### زبان‌های interpreted

> [!quote] زبان interpreted
> - کد **خط‌به‌خط** توسط یک **interpreter** **خوانده و اجرا می‌شود**.
> - لازم نیست فایل اجرایی از قبل تولید شود.
> - مثال‌ها: **Python، JavaScript، PHP، Ruby**

```text
COMPILED                                INTERPRETED
source.go ─► compiler ─► binary ─► CPU   source.py ─► interpreter ─► CPU
              (once, up front)                    (line by line, every run)
```

## مقایسه — پنج محور

### ۱. سرعت اجرا

| | نظر |
| -- | ------- |
| **Compiler** | ✅ **بسیار سریع** — برنامه یک‌بار به machine code تبدیل شده و **مستقیماً روی CPU** اجرا می‌شود |
| **Interpreter** | ❌ **کندتر** — در زمان اجرا interpreter باید کد را خط‌به‌خط **تحلیل و اجرا** کند |

### ۲. زمان توسعه و debugging

| | نظر |
| -- | ------- |
| **Compiled** | debugging **کندتر** است: هر تغییر نیاز دارد کل برنامه دوباره **compile** شود (compiler سریع Go این را خیلی کم‌اثر می‌کند) |
| **Interpreted** | کد اجرا می‌شود و **خطا را بی‌درنگ می‌بینید** — بدون مرحلهٔ build |

### ۳. Portability

| | نظر |
| -- | ------- |
| **Compiled** | باینری برای **یک OS / CPU architecture** ساخته می‌شود. برنامه‌ای که روی Windows compile شده روی Linux **اجرا نمی‌شود** |
| **Interpreted** | قابل‌حمل‌تر: تا وقتی **interpreter** روی ماشین باشد، کد اجرا می‌شود |

> [!info] Go این را با `GOOS` / `GOARCH` حل می‌کند
> Cross-compilation یک دستور است: `GOOS=linux GOARCH=arm64 go build`. از یک ماشین Windows یک باینری Linux/ARM می‌گیرید — کاری که toolchainهای C برای آن به یک setup کامل نیاز دارند.

### ۴. امنیت و توزیع

| | نظر |
| -- | ------- |
| **Compiler** | کد منبع معمولاً توزیع **نمی‌شود** (فقط فایل اجرایی) → **امن‌تر**، سخت‌تر برای decompile |
| **Interpreter** | کد منبع فرستاده می‌شود (مثلاً **JS، Python**) → **کمتر امن**، راحت‌تر برای reverse engineering |

### ۵. رد پای deployment

| | نظر |
| -- | ------- |
| **Compiled (Go)** | **یک باینری static**، بدون runtime، بدون VM → ایده‌آل برای containerها و imageهای scratch |
| **Interpreted** | به نصب interpreter / runtime روی ماشین هدف نیاز دارد |

## دو مدل در کنار هم

> [!example] pipeline کامپایل‌شده
> ```text
> C, C++, Go, Fortran, Pascal
>         │
>         ▼
>    ┌──────────────┐
>    │  "Compiling" │
>    └──────────────┘
>         │
>         ▼
>   Ready to Run!   ← single executable
> ```

> [!example] pipeline تفسیری
> ```text
> Python, PHP, Ruby, JavaScript
>         │
>         ▼
>    ┌───────────────┐
>    │ "Interpreting"│  (every single run)
>    └───────────────┘
>         │
>         ▼
>    Ready to Run!
> ```

> [!warning] «compiled» ≠ «بدون خطا در زمان اجرا»
> compiler **خطاهای type** و **شناسه‌های تعریف‌نشده** را می‌گیرد، اما نه dereference کردن `nil`، نه index خارج از بازه، نه deadlock. برای آن‌ها `go vet`، race detector (`-race`) و تست‌ها هستند.

> [!tip] Go در عمل یک هیبرید است
> `go run` حس یک زبان interpreted را می‌دهد (یک دستور، بدون مرحلهٔ build جدا)، اما در پشت صحنه **اول به باینری کامپایل می‌کند** و سپس اجرایش می‌کند. ایمنی یک compiler را با ergonomics یک script می‌گیرید.

> [!quote] منابع تصویر
> دیاگرام‌ها از مطالب منبع بازتولید شده‌اند، که اصلشان از **quora.com** است.

---

**قبلی:** [[05 - Ecosystem Packages]] · **فهرست:** [[00 - Index]] · **بعدی:** [[07 - Workspace, GOROOT and GOPATH]]

#go/tooling/compilation
