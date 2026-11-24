---
title: Bidirectional Streaming
chapter: 27
section: Contract, Streaming and Recap
tags:
  - grpc
  - streaming
  - csharp
  - realtime
created: 2026-11-14
---

> [!abstract] Chapter 27 — Contract, Streaming and Recap
> **Bidirectional streaming:** both sides send **and** receive at the same time, on **one** connection. This is the capability behind gRPC's real-time use cases.

# 27 — Bidirectional Streaming

## The contract

```protobuf
syntax = "proto3";
package ecommerce;

service ProductSync {
  rpc SyncProducts (stream SyncRequest) returns (stream SyncEvent);
}

message SyncRequest {
  string id      = 1;
  string payload = 2;
}

message SyncEvent {
  string id     = 1;
  string status = 2;      // "applied" | "rejected"
}
```

> [!info] `stream` appears **twice**
> `rpc SyncProducts (stream SyncRequest) returns (stream SyncEvent);`
> — the client can send at any time, and the server can answer at any time, **independently**.

## The server

```csharp
public override async Task SyncProducts(
    IAsyncStreamReader<SyncRequest> requestStream,
    IServerStreamWriter<SyncEvent> responseStream,
    ServerCallContext context)
{
    await foreach (var request in requestStream.ReadAllAsync(context.CancellationToken))
    {
        // respond as soon as each item arrives — no batching required
        await responseStream.WriteAsync(new SyncEvent
        {
            Id     = request.Id,
            Status = "applied"
        });
    }
}
```

## The client

```csharp
using var call = client.SyncProducts();

// reader runs concurrently with the writer
var reader = Task.Run(async () =>
{
    await foreach (var evt in call.ResponseStream.ReadAllAsync())
    {
        Console.WriteLine($"{evt.Id} → {evt.Status}");
    }
});

// writer
foreach (var item in items)
{
    await call.RequestStream.WriteAsync(new SyncRequest { Id = item.Id, Payload = item.Data });
}

await call.RequestStream.CompleteAsync();
await reader;
```

```text
   Client                                     Server
     │  ─── SyncRequest #1 ───►                  │
     │  ─── SyncRequest #2 ───►                  │  handles each
     │  ◄─── SyncEvent #1 ──────────────────     │  independently
     │  ─── SyncRequest #3 ───►                  │
     │  ◄─── SyncEvent #2 ──────────────────     │
     │  ◄─── SyncEvent #3 ──────────────────     │
     │  ─── CompleteAsync() ──►                  │
     │  ◄─── (closed) ──────────────────────     │
     └───────────────────────────────────────────┘
     Both directions live simultaneously — full duplex.
```

## Why it matters

> [!tip] The Zoom analogy
> The source material compares it to a **Zoom meeting**: audio and video flow in **both directions at once**, not “speak, wait, listen”. That is exactly what a duplex stream is — and it is why gRPC is used for **signalling, chat, collaboration and voice/video**.

| Use case | Why duplex |
| -------- | ---------- |
| Chat / presence | messages arrive without polling |
| Collaborative editing | every client pushes ops and receives ops |
| Voice / video signalling | SDP/ICE exchange both ways |
| Telemetry + commands | device reports, server sends commands, same socket |
| Games | low-latency state sync |

> [!warning] Two tasks, one call
> The writer and the reader **must** run independently. A common mistake is writing in a loop and only then reading — which deadlocks as soon as flow-control buffers fill. Start the reader task **first**.

> [!danger] Deadlines, not hope
> Long-lived duplex calls still need a **deadline / cancellation** and a **reconnect** strategy. When the network drops, the stream does not “resume” — the client must re-establish it and replay from a cursor.

> [!info] Next
> A single comparison table for all four call types: [[28 - Unary vs Streaming]].

---

**Prev:** [[26 - Server Streaming]] · **Index:** [[00 - Index]] · **Next:** [[28 - Unary vs Streaming]]

#grpc/streaming
