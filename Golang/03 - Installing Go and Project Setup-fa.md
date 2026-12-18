---
title: نصب Go و راه‌اندازی پروژه
lang: fa
dir: rtl
chapter: 3
section: مقدمه‌ای بر Go
tags:
  - golang
  - go
  - install
  - setup
created: 2026-11-15
---

> [!abstract] فصل ۰۳ — مقدمه‌ای بر Go
> **Go SDK** را از سایت رسمی نصب کنید، با `go version` تأییدش کنید، سپس **اولین module** خود را با `go mod init` بسازید. همین تمام راه‌اندازی است — نه virtual machine، نه runtime installer، نه framework.

# ۰۳ — نصب Go و راه‌اندازی پروژه

## ۱. نصب SDK

> [!quote] دانلود
> - [https://go.dev/](https://go.dev/) — صفحهٔ اصلی رسمی
> - [https://go.dev/doc/install](https://go.dev/doc/install) — راهنمای نصب (Windows، Linux، macOS)

```bash
# Verify the installation
go version
# go version go1.23.x windows/amd64
```

## ۲. راه‌اندازی به ازای هر سیستم‌عامل

| OS | نحوهٔ نصب |
| -- | -------------- |
| **Windows** | نصب‌کنندهٔ MSI از سایت رسمی → `C:\Program Files\Go` |
| **Linux** | tarball را دانلود و در `/usr/local/go` استخراج کنید، یا از package manager استفاده کنید |
| **macOS** | نصب‌کنندهٔ PKG، یا `brew install go` |

> [!tip] راه‌اندازی در Linux (دستی)
> ```bash
> wget https://go.dev/dl/go1.23.x.linux-amd64.tar.gz
> sudo rm -rf /usr/local/go && sudo tar -C /usr/local -xzf go1.23.x.linux-amd64.tar.gz
> export PATH=$PATH:/usr/local/go/bin      # add to ~/.profile
> go version
> ```

> [!tip] راه‌اندازی در Windows
> 1. نصب‌کنندهٔ **MSI** را اجرا و مسیر پیش‌فرض را بپذیرید.
> 2. نصب‌کننده `C:\Program Files\Go\bin` را به `PATH` اضافه می‌کند.
> 3. یک ترمینال **جدید** باز کنید و `go version` را اجرا کنید.
> 4. اختیاری: `GOPATH` را تنظیم کنید (پیش‌فرض `%USERPROFILE%\go`).

## ۳. نصب یک IDE

> [!info] Editor
> هر editorی کار می‌کند، اما **VS Code + extension مربوط به Go** (یا **GoLand**) به شما format-on-save، debugging و autocompletion با `gopls` می‌دهد. جزئیات در [[04 - Code Editors and Extensions]].

## ۴. مقاله‌ها — نصب و اولین پروژه

> [!quote] مطالعهٔ بیشتر
> - [How to set up a Go development environment (Medium)](https://medium.com/codex/how-to-set-up-a-go-development-environment-67b4b002182e)
> - [Getting started with Go and the web — Hello World (dev.to)](https://dev.to/markmunyaka/getting-started-with-go-and-the-web-hello-world-nal)
> - [Hello, World! (learn-golang.org)](https://www.learn-golang.org/en/Hello%2C_World%21)

## ۵. ساخت یک پروژه — پنج گام

> [!example] گام‌به‌گام
> 1. **یک پوشه بسازید** — مثلاً `helloworld`.
> 2. **module را initialize کنید:**
>    ```bash
>    go mod init helloworld
>    ```
> 3. Go یک فایل با پسوند `.go` می‌سازد → **`main.go`**.
> 4. **تابع `main` را** درون آن بسازید.
> 5. **Format و run:**
>    ```bash
>    gofmt -w main.go     # or save in VS Code with format-on-save
>    go run main.go
>    # or
>    go build . && ./helloworld
>    ```

```text
helloworld/
├── go.mod          ← module name + Go version + dependencies
└── main.go         ← package main + func main()
```

> [!warning] `go mod init` لازم است
> بیرون از `GOPATH`، پوشه‌ای که `go.mod` ندارد نمی‌تواند importها را resolve کند. همیشه با `go mod init <module-name>` شروع کنید — نام module معمولاً مسیر repository است، مثلاً `github.com/you/helloworld`.

## ۶. Build در برابر run

| دستور | چه می‌کند | چه وقت استفاده شود |
| ------- | ------------ | ----------- |
| `go run .` | به یک پوشهٔ موقت کامپایل و اجرا می‌کند | توسعه / بازخورد سریع |
| `go build .` | یک **باینری** در پوشهٔ فعلی تولید می‌کند | انتشار / benchmark زمان راه‌اندازی |
| `go install` | کامپایل می‌کند و باینری را در `$GOPATH/bin` می‌گذارد | نصب ابزارهای CLI خودتان |

> [!success] آماده‌اید
> اگر `go run main.go` یک خط چاپ کند، SDK، module و editor همه پیکربندی شده‌اند. برای خود کد به [[12 - Hello World]] بروید.

---

**قبلی:** [[02 - Why Learn Go]] · **فهرست:** [[00 - Index]] · **بعدی:** [[04 - Code Editors and Extensions]]

#go/introduction/setup
