---
title: Server Streaming
chapter: 26
section: Contract, Streaming and Recap
tags:
  - grpc
  - streaming
  - csharp
created: 2026-11-14
---

> [!abstract] Chapter 26 — Contract, Streaming and Recap
> **Server streaming:** one request, then the server pushes **many messages** as they become available — the gRPC answer to a live feed or a file download.

# 26 — Server Streaming

## The contract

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

> [!info] `stream` goes on the **response**
> `rpc StreamPrices (ProductID) returns (stream PriceUpdate);`
> — one `ProductID` in, a **sequence** of `PriceUpdate`s out.

## The server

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

## The client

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

> [!tip] Cancellation is the exit condition
> A server stream has **no natural end** unless you give it one. Always watch **`context.CancellationToken`** — and always **`await`** the writes, or you will interleave messages and corrupt the stream.

> [!warning] `WriteAsync` is not thread-safe
> Never call `responseStream.WriteAsync` from two tasks at once. For fan-out, produce into a **`Channel<T>`** with one writer task and one reader loop.

> [!info] When to use it
> - **Live subscriptions** (prices, scores, metrics).
> - **Large result sets** delivered incrementally.
> - **File / data downloads** chunk by chunk, with backpressure from HTTP/2 flow control.

> [!info] Next
> Both directions at once: [[27 - Bidirectional Streaming]].

---

**Prev:** [[25 - Client Streaming]] · **Index:** [[00 - Index]] · **Next:** [[27 - Bidirectional Streaming]]

#grpc/streaming
