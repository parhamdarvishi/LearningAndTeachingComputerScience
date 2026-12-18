---
title: Client Streaming
lang: fa
dir: rtl
chapter: 25
section: قرارداد، Streaming و مرور
tags:
  - grpc
  - streaming
  - csharp
created: 2026-11-14
---

> [!abstract] فصل ۲۵ — قرارداد، Streaming و مرور
> **Client streaming:** client **پیام‌های بسیاری** می‌فرستد و server **یک بار** پاسخ می‌دهد، پس از اینکه client اعلام می‌کند «تمام شد».

# ۲۵ — Client Streaming

## قرارداد

```protobuf
syntax = "proto3";
package ecommerce;

service ProductInfo {
  rpc UploadProducts (stream Product) returns (ProductList);
}

message Product {
  string id    = 1;
  string name  = 2;
  float  price = 3;
}

message ProductList {
  repeated Product products = 1;
  int32            count    = 2;
}
```

> [!info] `stream` روی **request** قرار می‌گیرد
> `rpc UploadProducts (stream Product) returns (ProductList);`
> — چند `Product` وارد، یک `ProductList` خارج.

## Server

```csharp
public override async Task<ProductList> UploadProducts(
    IAsyncStreamReader<Product> requestStream,
    ServerCallContext context)
{
    var buffer = new List<Product>();

    await foreach (var product in requestStream.ReadAllAsync(context.CancellationToken))
    {
        buffer.Add(product);          // a real service would persist / validate here
    }

    var reply = new ProductList { Count = buffer.Count };
    reply.Products.AddRange(buffer);
    return reply;                     // ONE response, after the stream ends
}
```

## Client

```csharp
using var call = client.UploadProducts();

// 1. write as many messages as needed
foreach (var product in products)
{
    await call.RequestStream.WriteAsync(product);
}

// 2. tell the server the stream is finished — otherwise the call never completes
await call.RequestStream.CompleteAsync();

// 3. read the single response
var summary = await call.ResponseAsync;
Console.WriteLine($"Uploaded {summary.Count} products");
```

```text
   Client                                     Server
     │  ─── Product #1 ────►                     │
     │  ─── Product #2 ────►  request stream     │  buffer / handle
     │  ─── Product #3 ────►                     │  each message
     │                                           │
     │  ─── CompleteAsync() ─► (half-close)      │
     │                                           │
     │  ◄─── ProductList (one response) ─────    │  returns
     └───────────────────────────────────────────┘
```

> [!danger] فراموش‌کردن `CompleteAsync()`
> server منتظر **پایان stream ورودی** می‌ماند تا بتواند پاسخ دهد. اگر client هرگز `CompleteAsync()` را صدا نزند، call **تا deadline آویزان می‌ماند** — باگ کلاسیک client-streaming.

> [!tip] چه وقت استفاده کنیم
> - **import گروهی** — هزاران ردیف، یک خلاصه.
> - **آپلودها** — chunkها را بفرست، یک رسید بگیر.
> - **تجمیع** — client نمونه‌ها را push می‌کند، server آمار را برمی‌گرداند.

> [!info] بعدی
> جهت مخالف: [[26 - Server Streaming]].

---

**قبلی:** [[24 - Streaming in gRPC]] · **فهرست:** [[00 - Index]] · **بعدی:** [[26 - Server Streaming]]

#grpc/streaming
