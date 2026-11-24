---
title: Client Streaming
chapter: 25
section: Contract, Streaming and Recap
tags:
  - grpc
  - streaming
  - csharp
created: 2026-11-14
---

> [!abstract] Chapter 25 — Contract, Streaming and Recap
> **Client streaming:** the client sends **many messages** and the server replies **once**, after the client says “I'm done”.

# 25 — Client Streaming

## The contract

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

> [!info] `stream` goes on the **request**
> `rpc UploadProducts (stream Product) returns (ProductList);`
> — many `Product`s in, a single `ProductList` out.

## The server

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

## The client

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

> [!danger] Forgetting `CompleteAsync()`
> The server waits for the **end of the request stream** before it can reply. If the client never calls `CompleteAsync()`, the call **hangs until the deadline** — the classic client-streaming bug.

> [!tip] When to use it
> - **Bulk import** — thousands of rows, one summary.
> - **Uploads** — send chunks, receive one receipt.
> - **Aggregation** — the client pushes samples, the server returns statistics.

> [!info] Next
> The opposite direction: [[26 - Server Streaming]].

---

**Prev:** [[24 - Streaming in gRPC]] · **Index:** [[00 - Index]] · **Next:** [[26 - Server Streaming]]

#grpc/streaming
