---
title: Concurrency، Standard Library و HTTP
lang: fa
dir: rtl
chapter: 20
section: Runtime و Standard Library
tags:
  - golang
  - go
  - concurrency
  - stdlib
  - http
created: 2026-11-15
---

> [!abstract] فصل ۲۰ — Runtime و Standard Library
> Concurrency در Go یعنی توانایی تابع‌ها برای **اجرای مستقل از هم**، که با keyword مربوط به `go` ساخته می‌شود. **standard library** به شما HTTP، logging و networking بدون حتی یک dependency می‌دهد — و خود HTTP ارزش فهمیدن دارد پیش از آنکه از هر frameworkی استفاده کنید.

# ۲۰ — Concurrency، Standard Library و HTTP

## Concurrency

> [!quote] از منبع
> Concurrency در Go یعنی توانایی تابع‌ها برای اجرا **مستقل از یکدیگر**. وقتی یک تابع **به‌شکل goroutine ساخته می‌شود**، به‌عنوان یک **واحد مستقل کار** در نظر گرفته می‌شود که **زمان‌بندی** می‌شود و سپس روی یک **logical processor در دسترس** اجرا می‌شود.

```go
func main() {
    var wg sync.WaitGroup
    for i := 0; i < 3; i++ {
        wg.Add(1)
        go func(n int) {          // goroutine — ~2 KB stack, scheduled by the Go runtime
            defer wg.Done()
            fmt.Println("worker", n)
        }(i)
    }
    wg.Wait()                     // concurrency is not parallelism — synchronise explicitly
}
```

| Goroutine | OS thread |
| --------- | --------- |
| ساخته‌شده با `go f()` | ساخته‌شده توسط OS |
| stack ~۲ کیلوبایت که رشد می‌کند | stack ثابت ~۱–۸ مگابایت |
| multiplex‌شده (M:N) روی threadها | زمان‌بندی توسط kernel |
| هزاران / میلیون‌ها به ازای هر process | صدها تا چند هزار |

> [!warning] concurrency همان parallelism نیست
> goroutineها اجازه می‌دهند کارها **هم‌پوشانی** داشته باشند؛ فقط چند core آن را **هم‌زمان** می‌کند. همیشه پیش از بازگشت `main` هم‌گام‌سازی کنید (`sync.WaitGroup`، channelها)، و در CI **`go test -race`** را اجرا کنید.

## Standard library

> [!quote] از منبع — تضمین‌ها
> - برای هر **minor release** زبان **همیشه وجود دارند**.
> - **وعدهٔ backward-compatibility** را رعایت می‌کنند.
> - بخشی از **فرایند dev، build و release** در Go هستند.
> - توسط contributorsهای Go **نگهداری و مرور** می‌شوند.
> - با هر نسخهٔ تازه **تست و benchmark** می‌شوند.

> [!note] کجا پیدایش کنیم
> - سورس: **`$GOROOT/src`** (standard library بخشی از نصب Go است).
> - standard library به‌عنوان بخشی از بستهٔ توزیع Go شما **پیش‌کامپایل** شده است. این فایل‌های پیش‌کامپایل‌شده **archive file** نامیده می‌شوند — فایل‌هایی با پسوند **`.a`**.

```text
$GOROOT/src/          ← readable standard-library source
  fmt/  net/http/  io/  os/  strings/  time/  sync/  encoding/json/ …
$GOROOT/pkg/          ← precompiled archives (*.a) used by the build cache
```

## Logger

> [!quote] از منبع
> برنامه‌های شما باگ دارند، حتی اگر هنوز خودشان را نشان نداده باشند — این ماهیت توسعهٔ نرم‌افزار است. **Logging** راهی برای **یافتن آن باگ‌ها و دانستن بیشتر** دربارهٔ نحوهٔ کار برنامهٔ شماست. logها می‌توانند **چشم و گوش** شما باشند و **tracing، profiling و analytics** کد را فراهم کنند. با این دید، standard library یک package به نام **`log`** فراهم می‌کند که با کمی پیکربندی پایه قابل استفاده است. همچنین می‌توانید **loggerهای سفارشی** برای نیازهای logging خاص خود بسازید.
>
> **نکته:** `stdout` برای خروجی و `stderr` برای خطاها.

```go
log.SetFlags(log.LstdFlags | log.Lshortfile)
log.Printf("starting server on :%d", 8080)
log.Fatalf("cannot listen: %v", err)   // logs and os.Exit(1) — deferred functions DO NOT run

// standard-library structured logging (Go 1.21+)
slog.Info("request served", "path", r.URL.Path, "status", 200)
```

> [!warning] `log.Fatal` از `defer` صرف‌نظر می‌کند
> `log.Fatal*` و `os.Exit` فوراً خاتمه می‌دهند — فراخوانی‌های `defer f.Close()` هرگز اجرا نمی‌شوند. به‌جایش error را تا `main()` بالا ببرید و بگذارید `main` تصمیم بگیرد.


## HTTP

> [!quote] از منبع
> **HyperText Transfer Protocol (HTTP)** یک پروتکل شبکه برای تبادل داده میان **clientها** و **serverها** است.

> [!quote] کاربرد اصلی HTTP (منبع، ترجمه‌شده)
> - **بنیاد وب** است.
> - هر بار که سایتی را بازدید می‌کنید (مثلاً `google.com`)، **مرورگر یک درخواست HTTP می‌فرستد** به سرور.
> - سرور پاسخ‌هایی مثل **صفحات HTML، تصاویر** یا **فایل‌ها** برمی‌گرداند.

### ویژگی‌های HTTP

> [!info] سه ویژگی
> - **Stateless است** — پس از فرستادن یک درخواست و دریافت پاسخ، نه client و نه server اطلاعاتی دربارهٔ درخواست مبادله‌شده نگه نمی‌دارند.
> - **Connectionless است** — اتصال بین client و server باز است؛ به‌محض دریافت پاسخ توسط client، اتصال بسته می‌شود. دائمی نیست.
> - **مستقل از media است** — server می‌تواند هر mediaای را منتقل کند تا وقتی client و server دربارهٔ تبادل محتوا «توافق» کنند. (headerها برای همین هستند: JSON، تصاویر، XML.)

> [!quote] نمای کلی (از منبع)
> HTTP یک **پروتکل** برای واکشی resourceهایی مثل اسناد HTML است. بنیاد هر تبادل داده در وب است و یک **client-server protocol** است، یعنی درخواست‌ها توسط گیرنده شروع می‌شوند، معمولاً مرورگر وب. یک سند کامل معمولاً از resourceهایی مثل محتوای متنی، دستورهای layout، تصاویر، ویدئوها و scriptها ساخته می‌شود. clientها و serverها با تبادل **پیام‌های فردی** ارتباط برقرار می‌کنند (برخلاف یک جریان داده). پیام‌هایی که client می‌فرستد **request** و پیام‌هایی که server به‌عنوان پاسخ می‌فرستد **response** نامیده می‌شوند.

```text
CLIENT                                                   SERVER
  │                                                        │
  │   Verb + URI + Parameters + Headers                    │
  │ ──────────────────────────────────────────────────────►│
  │                                                        │
  │   Status Code + payload (optional) + Headers           │
  │ ◄──────────────────────────────────────────────────────│
  │                                                        │
(Browser or another application)
```

### آناتومی یک URI

```text
  https://user:pass@api.example.com:443/v1/users?page=2#results
  ╰─┬─╯   ╰───┬───╯ ╰──────┬──────╯╰┬╯╰────┬───╯╰──┬──╯╰──┬──╯
  scheme  userinfo       host     port   path   query  fragment
         ╰──────────── authority ──────╯
```

| اصطلاح | معنا |
| ---- | ------- |
| **URI** | شناسهٔ یک resource (می‌تواند نسبی باشد) |
| **URL** | یک URI که همچنین **کجا**ی یافتن آن را می‌گوید (`scheme://host/path`) |
| **Verb / method** | `GET`، `POST`، `PUT`، `PATCH`، `DELETE` |
| **Status code** | `200`، `404`، `500`، … |
| **Header** | metadata: `Content-Type`، `Authorization`، … |

### یک سرور با standard library

```go
mux := http.NewServeMux()
mux.HandleFunc("GET /users/{id}", func(w http.ResponseWriter, r *http.Request) {
    id := r.PathValue("id")
    w.Header().Set("Content-Type", "application/json")
    fmt.Fprintf(w, `{"id":%q}`, id)
})

srv := &http.Server{
    Addr:              ":8080",
    Handler:           mux,
    ReadHeaderTimeout: 5 * time.Second,   // never ship a server without timeouts
}
log.Fatal(srv.ListenAndServe())
```

> [!tip] همیشه timeout تنظیم کنید
> `http.Server` با مقدار zero **هیچ timeoutی ندارد** — یک client کند می‌تواند اتصال را برای همیشه نگه دارد (Slowloris). `ReadHeaderTimeout`، `ReadTimeout`، `WriteTimeout` و `IdleTimeout` را تنظیم کنید.

> [!example] model binding به JSON
> ```go
> type User struct {
>     ID   string `json:"id"`
>     Name string `json:"name"`
> }
>
> json.NewDecoder(r.Body).Decode(&user)
> json.NewEncoder(w).Encode(user)
> ```
> struct tagها فرمت wire را کنترل می‌کنند — جزئیات در [[24 - Data Structures - Arrays, Slices and Maps]].

---

**قبلی:** [[19 - Interfaces, Embedding and defer]] · **فهرست:** [[00 - Index]] · **بعدی:** [[21 - Built-in Functions and nil]]

#go/runtime/concurrency
