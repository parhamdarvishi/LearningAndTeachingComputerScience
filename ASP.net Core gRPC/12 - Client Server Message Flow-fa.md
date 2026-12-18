---
title: جریان پیام Client Server
lang: fa
dir: rtl
chapter: 12
section: Message Flow و انواع داده
tags:
  - grpc
  - http2
  - protobuf
created: 2026-11-14
---

> [!abstract] فصل ۱۲ — Message Flow و انواع داده
> چه اتفاقی بین `client.GetProduct(id)` و object پاسخ می‌افتد: **marshal → HTTP/2 → unmarshal → invoke → پاسخ marshaled**.

# ۱۲ — جریان پیام Client Server

## جریان، گام‌به‌گام

> وقتی یک client gRPC یک سرویس gRPC را فراخوانی می‌کند، **کتابخانهٔ gRPC سمت client** از **protocol buffer** استفاده می‌کند و فراخوانی remote procedure را به **قالب protocol buffer marshal می‌کند**، که سپس روی **HTTP/2** فرستاده می‌شود. در سمت server، request **unmarshal** می‌شود و **فراخوانی procedure** مربوطه با protocol buffers اجرا می‌شود. **پاسخ نیز جریان اجرای مشابهی** از server به client را طی می‌کند. به‌عنوان **پروتکل transport روی wire**، gRPC از **HTTP/2** استفاده می‌کند که یک **پروتکل پیام دودویی پرperformance** با پشتیبانی از **پیام‌رسانی دوطرفه** است.

```text
        CLIENT                                          SERVER
 ┌───────────────────┐                            ┌───────────────────┐
 │ 1. application    │                            │ 6. method invoked │
 │    calls stub     │                            │    (your code)    │
 │        │          │                            │        │          │
 │ 2. serialize →    │      HTTP/2 stream         │ 5. deserialize ←  │
 │    Protobuf bytes │ ═══════════════════════►   │    Protobuf bytes │
 │        │          │   HEADERS + DATA frames    │        │          │
 │ 3. gRPC library   │                            │ 4. gRPC runtime   │
 │    frames it      │                            │    reads it       │
 │        │          │                            │        │          │
 │ 9. deserialize ←  │ ◄═══════════════════════   │ 7. serialize →    │
 │    response       │      HTTP/2 stream         │    response       │
 │        │          │                            │        │          │
 │ 10. return value  │                            │ 8. trailers:      │
 │     to caller     │                            │    status + msg   │
 └───────────────────┘                            └───────────────────┘
```

| # | گام | چه کسی انجام می‌دهد |
| :-: | ---- | ----------- |
| ۱ | application stub تولیدشده را صدا می‌زند | کد client |
| ۲ | request message **به Protobuf serialize می‌شود** | `Google.Protobuf` |
| ۳ | gRPC آن را در `HEADERS` + `DATA` در HTTP/2 **frame می‌کند** | کتابخانهٔ client gRPC |
| ۴ | runtime gRPC stream را می‌خواند | ASP.NET Core / Kestrel |
| ۵ | payload به یک message **deserialize** می‌شود | `Google.Protobuf` |
| ۶ | **متد سرویس** شما اجرا می‌شود | کد شما |
| ۷–۸ | پاسخ serialize می‌شود؛ **status + trailerها** نوشته می‌شوند | server gRPC |
| ۹–۱۰ | client deserialize و مقدار را برمی‌گرداند | کتابخانهٔ client gRPC |

## چه چیزی روی wire سفر می‌کند

| عنصر HTTP/2 | معنای gRPC |
| -------------- | ------------ |
| `:method` | همیشه **`POST`** |
| `:path` | **`/ecommerce.ProductInfo/GetProduct`** (`/{package}.{Service}/{Method}`) |
| `content-type` | **`application/grpc`** (یا `application/grpc+proto`) |
| `te: trailers` | client اعلام می‌کند trailerها را می‌فهمد |
| `DATA` frames | پیام‌های Protobuf با پیشوند طول (length-prefixed) |
| `trailers` | **`grpc-status`** + **`grpc-message`** |

> [!info] وضعیت در بدنه نیست
> برخلاف REST، gRPC برای خطاهای application از کدهای وضعیت HTTP استفاده **نمی‌کند**. `grpc-status: 0` یعنی OK؛ هر چیز دیگری یک **`StatusCode`** است مثل `NotFound`، `InvalidArgument`، `PermissionDenied`. همیشه در **trailerها** — به همین دلیل کتابخانه `te: trailers` را می‌گذارد.

> [!tip] gRPC به سبک قدیمی در برابر gRPC روی ASP.NET Core
> «wire screenshot» اصلی در مطالب منبع، قالب **پیام با پیشوند طول** را نشان می‌دهد:
> ```text
> [ 1 byte compressed-flag ][ 4 bytes big-endian length ][ Protobuf payload ]
> ```
> هر پیام در یک stream این‌طور frame می‌شود — و همین دقیقاً چیزی است که **streaming** را روی آن ممکن می‌کند ([[24 - Streaming in gRPC]]).

---

**قبلی:** [[11 - JSON vs Protobuf]] · **فهرست:** [[00 - Index]] · **بعدی:** [[13 - Data Types]]

#grpc/http2
