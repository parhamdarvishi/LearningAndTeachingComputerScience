---
title: Server Streaming
lang: fa
dir: rtl
chapter: 26
section: قرارداد، Streaming و مرور
tags:
  - grpc
  - streaming
  - csharp
created: 2026-11-14
---

> [!abstract] فصل ۲۶ — قرارداد، Streaming و مرور
> **Server streaming:** یک request، سپس server **پیام‌های بسیاری** را همان‌طور که در دسترس می‌شوند push می‌کند — پاسخ gRPC به یک live feed یا یک دانلود فایل.

# ۲۶ — Server Streaming

## قرارداد

```protobuf
syntax = "proto3";
package ecommerce;

import "google/protobuf/timestamp.proto";

service ProductInfo {
  rpc StreamPrices (ProductID) returns (stream PriceUpdate);
}

message ProductID {
  string value = 1;
}

message PriceUpdate {
  string productId   = 1;
  float  price       = 2;
  google.protobuf.Timestamp at = 3;
}
```

> [!info] `stream` روی **response** قرار می‌گیرد
> `rpc StreamPrices (ProductID) returns (stream PriceUpdate);`
> — یک `ProductID` وارد، یک **دنباله** از `PriceUpdate` خارج.

## Server

```csharp
public override async Task StreamPrices(
    ProductID request,
    IServerStreamWriter<PriceUpdate> responseStream,
    ServerCallContext context)
{
    while (!context.CancellationToken.IsCancellationRequested)
    {
        var update = new PriceUpdate
        {
            ProductId = request.Value,
            Price     = await _prices.GetCurrentAsync(request.Value, context.CancellationToken),
            At        = Timestamp.FromDateTime(DateTime.UtcNow)
        };

        await responseStream.WriteAsync(update);   // pushed immediately
        await Task.Delay(TimeSpan.FromSeconds(1), context.CancellationToken);
    }
}
```

## Client

```csharp
using var call = client.StreamPrices(new ProductID { Value = "p-1" });

await foreach (var update in call.ResponseStream.ReadAllAsync())
{
    Console.WriteLine($"{update.At.ToDateTime():HH:mm:ss}  {update.Price}");
}
```

```text
   Client                                     Server
     │  ─── ProductID "p-1" ────►                │
     │                                           │  loop:
     │  ◄─── PriceUpdate #1 ─────────────────    │  read → write
     │  ◄─── PriceUpdate #2 ─────────────────    │        → write
     │  ◄─── PriceUpdate #3 ─────────────────    │        → write
     │  ◄─── (stream closed) ────────────────    │  cancel / return
     └───────────────────────────────────────────┘
     One request, unbounded responses.
```

> [!tip] Cancellation شرط خروج است
> یک server stream **پایان طبیعی ندارد** مگر اینکه به آن یکی بدهید. همیشه **`context.CancellationToken`** را پایش کنید — و همیشه writeها را **`await`** کنید، وگرنه پیام‌ها را در هم می‌کنید و stream را خراب می‌کنید.

> [!warning] `WriteAsync` thread-safe نیست
> هرگز `responseStream.WriteAsync` را از دو task هم‌زمان صدا نزنید. برای fan-out، به یک **`Channel<T>`** با یک writer task و یک حلقهٔ reader تولید کنید.

> [!info] چه وقت استفاده کنیم
> - **اشتراک‌های زنده** (قیمت‌ها، امتیازها، metricها).
> - **مجموعه‌نتایج بزرگ** که افزایشی تحویل داده می‌شوند.
> - **دانلود فایل / داده** chunk به chunk، با backpressure از flow control در HTTP/2.

> [!info] بعدی
> هر دو جهت هم‌زمان: [[27 - Bidirectional Streaming]].

---

**قبلی:** [[25 - Client Streaming]] · **فهرست:** [[00 - Index]] · **بعدی:** [[27 - Bidirectional Streaming]]

#grpc/streaming
