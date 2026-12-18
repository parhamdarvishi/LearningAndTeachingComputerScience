---
title: Unary در برابر Streaming
lang: fa
dir: rtl
chapter: 28
section: قرارداد، Streaming و مرور
tags:
  - grpc
  - streaming
created: 2026-11-14
---

> [!abstract] فصل ۲۸ — قرارداد، Streaming و مرور
> هر چهار نوع call در یک جدول: نحو قرارداد، typeهای تولیدشدهٔ C#، چه وقت هر کدام و چه چیزی می‌شکند.

# ۲۸ — Unary در برابر Streaming

## یک جدول برای همه

| | **Unary** | **Client streaming** | **Server streaming** | **Bidirectional** |
| --- | --------- | -------------------- | -------------------- | ----------------- |
| Request | **۱** | چند | ۱ | چند |
| Response | **۱** | ۱ | چند | چند |
| `.proto` | `(@Req) returns (@Res)` | `(stream @Req) returns (@Res)` | `(@Req) returns (stream @Res)` | `(stream @Req) returns (stream @Res)` |
| امضای server | `Task<@Res> M(@Req, ctx)` | `Task<@Res> M(IAsyncStreamReader<@Req>, ctx)` | `Task M(@Req, IServerStreamWriter<@Res>, ctx)` | `Task M(IAsyncStreamReader<@Req>, IServerStreamWriter<@Res>, ctx)` |
| call در client | `AsyncUnaryCall<@Res>` | `AsyncClientStreamingCall<@Req, @Res>` | `AsyncServerStreamingCall<@Res>` | `AsyncDuplexStreamingCall<@Req, @Res>` |
| مثال | `GetProduct` | `UploadProducts` | `StreamPrices` | `SyncProducts` |

## انتخاب

```text
  Does the client send more than one message?
        │
        ├── no  ──► Does the server send more than one message?
        │              ├── no  ──► UNARY               (the default — start here)
        │              └── yes ──► SERVER STREAMING
        │
        └── yes ──► Does the server send more than one message?
                       ├── no  ──► CLIENT STREAMING
                       └── yes ──► BIDIRECTIONAL
```

> [!tip] با unary شروع کن
> بیشتر سرویس‌ها **unary** هستند. فقط وقتی به streaming بروید که *شکل* داده واقعاً یک stream است: یک live feed، یک آپلود، یک نشست duplex. Streaming مشکلات **طول عمر اتصال، backpressure و reconnect** را اضافه می‌کند که callهای unary هرگز ندارند.

## در عمل چه تفاوتی دارد

| دغدغه | Unary | Streaming |
| ------- | ----- | --------- |
| Deadline | ساده | باید تنظیم شود — streamها می‌توانند از آن عمر بیشتری کنند |
| خطاگیری | یک `RpcException` | خطای میانهٔ stream call را **پایان می‌دهد** |
| Retry | به‌طور پیش‌فرض امن | **به‌طور خودکار امن نیست** (تا حدی پردازش شده) |
| اندازهٔ payload | محدودیت پیش‌فرض ۴ MB | chunked — مشکل محدودیت هر پیام ندارد |
| Backpressure | ندارد | **flow control در HTTP/2** |
| Testing | `grpcurl -d` | یک stream JSON بده |
| پایش (monitoring) | تعداد request / latency | **مدت stream**، پیام بر ثانیه |

## Streaming در ابزارها

> [!example] gRPCurl با streamها
> ```text
> # server streaming — prints each message as it arrives
> grpcurl -plaintext -d '{"value":"p-1"}' localhost:5000 ecommerce.ProductInfo/StreamPrices
>
> # client streaming — read requests from stdin
> grpcurl -plaintext -d @ localhost:5000 ecommerce.ProductInfo/UploadProducts <<EOF
> {"id":"p-1","name":"Pen"}
> {"id":"p-2","name":"Pencil"}
> EOF
> ```

> [!warning] خطاها پایانی‌اند
> «پیام خطا در میانهٔ یک stream» که stream را ادامه دهد **وجود ندارد**. یک `grpc-status` غیر-OK در trailerها call را پایان می‌دهد؛ client باید تصمیم بگیرد آیا از آخرین آیتم پردازش‌شده **ازسرگیری** کند.

> [!info] بعدی
> همه‌چیز در یک جا پیش از شروع کدنویسی: [[29 - Checklist and Recap]].

---

**قبلی:** [[27 - Bidirectional Streaming]] · **فهرست:** [[00 - Index]] · **بعدی:** [[29 - Checklist and Recap]]

#grpc/streaming
