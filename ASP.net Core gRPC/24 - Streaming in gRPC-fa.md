---
title: Streaming در gRPC
lang: fa
dir: rtl
chapter: 24
section: قرارداد، Streaming و مرور
tags:
  - grpc
  - streaming
created: 2026-11-14
---

> [!abstract] فصل ۲۴ — قرارداد، Streaming و مرور
> gRPC **چهار نوع call** دارد. سه‌تایشان stream می‌کنند — و این قابلیتی است که REST به‌سادگی ندارد.

# ۲۴ — Streaming در gRPC

## چهار نوع call

```text
  ┌─────────────────────────────────────────────────────────────────┐
  │  UNARY                    one request  →  one response          │
  │  Client ─────────────► Server ─────────────► Client             │
  ├─────────────────────────────────────────────────────────────────┤
  │  SERVER STREAMING         one request  →  many responses        │
  │  Client ─────────────► Server ═══════════════► Client           │
  ├─────────────────────────────────────────────────────────────────┤
  │  CLIENT STREAMING         many requests →  one response         │
  │  Client ═══════════════► Server ─────────────► Client           │
  ├─────────────────────────────────────────────────────────────────┤
  │  BIDIRECTIONAL            many requests ↔  many responses       │
  │  Client ═══════════════► Server ═══════════════► Client         │
  │         ◄══════════════════════════════════════                 │
  └─────────────────────────────────────────────────────────────────┘
```

| نوع | Request | Response | با این اعلام می‌شود | کاربرد معمول |
| ---- | ------- | -------- | ------------- | ----------- |
| **Unary** | ۱ | ۱ | `returns (Reply)` | CRUD، lookup |
| **Server streaming** | ۱ | چند | `returns (stream Reply)` | live feed، دانلود فایل، اشتراک |
| **Client streaming** | چند | ۱ | `stream Request` | آپلود telemetry، آپلود chunked |
| **Bidirectional** | چند | چند | **هر دو** `stream` | chat، همکاری real-time، signalling صدا/تصویر |

## یک `.proto`، همهٔ چهارتا

```protobuf
syntax = "proto3";
package ecommerce;

service ProductInfo {
  rpc GetProduct      (ProductID)          returns (Product);            // unary
  rpc StreamPrices    (ProductID)          returns (stream PriceUpdate); // server streaming
  rpc UploadProducts  (stream Product)     returns (ProductList);        // client streaming
  rpc SyncProducts    (stream Product)     returns (stream SyncEvent);   // bidirectional
}
```

## کلیدواژه همان `stream` است

> [!info] فقط دو چیز عوض می‌شود
> Streaming فقط **یک کلیدواژه** در `.proto` هزینه دارد — روی **request**، **response**، یا هر دو. C# تولیدشده به‌تناسب شکلش عوض می‌شود:

| نوع call | متد client برمی‌گرداند |
| --------- | --------------------- |
| Unary | `AsyncUnaryCall<TResponse>` |
| Server streaming | `AsyncServerStreamingCall<TResponse>` |
| Client streaming | `AsyncClientStreamingCall<TRequest, TResponse>` |
| Bidirectional | `AsyncDuplexStreamingCall<TRequest, TResponse>` |

## واقعیت transport

> [!tip] Streaming روی streamهای HTTP/2 سوار است
> یک call از نوع server-streaming **یک stream HTTP/2** است که frameهای `DATA` بسیاری حمل می‌کند — بدون polling، بدون ترفند long-polling، بدون handshake وس‌سوکت. پیام‌ها **با پیشوند طول** هستند دقیقاً مثل [[12 - Client Server Message Flow]]، پس گیرنده همیشه می‌داند یک پیام کجا تمام می‌شود.

> [!warning] Streaming یک cursor پایگاه داده نیست
> streamی که ساعت‌ها باز می‌ماند، یک اتصال، یک task سرور و حافظه را نگه می‌دارد. **streamهای کوتاه و قابل ازسرگیری** با یک فیلد cursor را ترجیح دهید؛ بگذارید client دوباره وصل شود به‌جای نگه‌داشتن یک نشست تا ابد.

> [!info] بعدی
> هر جهت به‌تفصیل: [[25 - Client Streaming]]، [[26 - Server Streaming]]، [[27 - Bidirectional Streaming]].

---

**قبلی:** [[23 - Contract First and API Rules]] · **فهرست:** [[00 - Index]] · **بعدی:** [[25 - Client Streaming]]

#grpc/streaming
