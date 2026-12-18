---
title: Packageهای Ecosystem
lang: fa
dir: rtl
chapter: 5
section: Tooling و Environment
tags:
  - golang
  - go
  - packages
  - ecosystem
created: 2026-11-15
---

> [!abstract] فصل ۰۵ — Tooling و Environment
> standard library مربوط به Go چیزهای زیادی را پوشش می‌دهد، اما چهار حوزه تقریباً همیشه یک package شخصِ ثالث می‌آورند: **CLI / TUI**، **web**، **دسترسی به دیتابیس (ORM)** و **logging**. این فهرست کوتاهی است که در تقریباً هر codebaseی Go با آن روبه‌رو می‌شوید.

# ۰۵ — Packageهای Ecosystem

## ساخت CLI و TUI

| Package | نوع | نکته‌ها |
| ------- | ---- | ----- |
| **Cobra** | CLI | استاندارد de-facto: commandها، sub-commandها، flagها، shell completion. استفاده‌شده توسط Kubernetes، Hugo، GitHub CLI |
| **urfave/cli** | CLI | جایگزین سبک‌تر، اپ‌های single-binary سریع |
| **Bubble Tea** | TUI | TUI ترمینالی با معماری Elm: فرم‌ها، فهرست‌ها، spinnerها |

```go
// Cobra — the shape of a command
var rootCmd = &cobra.Command{
    Use:   "mycli",
    Short: "My CLI tool",
    Run: func(cmd *cobra.Command, args []string) {
        fmt.Println("hello from the cli")
    },
}

func main() { rootCmd.Execute() }
```

## Web development

| Package | نوع | نکته‌ها |
| ------- | ---- | ----- |
| **`net/http`** | Standard library | خط پایه — `http.HandleFunc`، `http.Server`، `http.Client`. هر چیز دیگری این را می‌پیچد |
| **Gin** | Framework | سریع، بسیار محبوب، router مینیمال با middleware |
| **Echo** | Framework | API تمیز، ecosystem قوی middleware، مستندات خوب |
| **Fiber** | Framework | ساخته‌شده روی **fasthttp**، حسی شبیه Express |
| **Beego** | Framework | همه‌چیز همراه: ORM، MVC، UI ادمین |

```go
// net/http — zero dependencies
http.HandleFunc("/health", func(w http.ResponseWriter, r *http.Request) {
    w.Write([]byte("ok"))
})
http.ListenAndServe(":8080", nil)
```

> [!tip] با `net/http` شروع کنید
> standard library مربوط به Go همین حالا یک سرور HTTP در سطح production دارد. اول `net/http` را یاد بگیرید؛ سراغ **Gin** یا **Echo** بروید فقط وقتی که route groupها، binding و validation در غیر این صورت باید دستی نوشته می‌شدند.

## ORM و دسترسی به دیتابیس

| Package | نوع | نکته‌ها |
| ------- | ---- | ----- |
| **`pgx`** | Driver | driver با عملکرد بالای PostgreSQL (همچنین یک toolkit: pooling، `CopyFrom`، typeها) |
| **GORM** | ORM | ORM کامل: modelها، migrationها، associationها، hookها، soft delete |

> [!info] Driver در برابر ORM
> `pgx` خام و صریح است — شما SQL می‌نویسید. `GORM` structها را به جدول‌ها نگاشت می‌کند. بسیاری از تیم‌های Go از `database/sql` + `sqlc` یا `pgx` استفاده می‌کنند و در مسیرهای حساس به کارایی از ORM دوری می‌کنند.

## Logging

| Package | نکته‌ها |
| ------- | ----- |
| **zerolog** | logging ساخت‌یافتهٔ JSON با allocation صفر؛ فوق‌العاده سریع |
| **zap** (Uber) | ساخت‌یافته، typed، با عملکرد بالا؛ پرکاربردترین در production |

```go
// zap — structured logging
logger, _ := zap.NewProduction()
defer logger.Sync()
logger.Info("request served",
    zap.String("path", r.URL.Path),
    zap.Int("status", 200),
)
```

> [!warning] `log` برای ابزارها خوب است، برای سرویس‌ها نه
> package استاندارد `log` متن ساده را در `stderr` می‌نویسد. برای سرویس‌ها logهای **ساخت‌یافته** (JSON key/value) می‌خواهید، تا aggregatorها بتوانند فیلدها را index کنند — همان چیزی که `zap` و `zerolog` فراهم می‌کنند. `log/slog` (Go 1.21+) پاسخ جدید standard library است.

## ارتباط real-time

| Package | نکته‌ها |
| ------- | ----- |
| **Melody** | framework مینیمال WebSocket: اتاق‌های broadcast، hookهای `OnConnect` / `OnDisconnect` |
| **Centrifugo** | سرور messaging real-time مقیاس‌پذیر (WebSocket، SSE، HTTP-streaming) با channelها و presence |

> [!example] کدام را لازم دارم؟
> - یک process، مدیریت سادهٔ socket → **Melody**.
> - کاربران زیاد، مقیاس افقی، presence و channel → **Centrifugo** به‌شکل سرور جدا، و Go فقط پیام‌ها را publish می‌کند.

---

**قبلی:** [[04 - Code Editors and Extensions]] · **فهرست:** [[00 - Index]] · **بعدی:** [[06 - Interpreted vs Compiled]]

#go/tooling/ecosystem
