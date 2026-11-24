---
title: Streaming in gRPC
chapter: 24
section: Contract, Streaming and Recap
tags:
  - grpc
  - streaming
created: 2026-11-14
---

> [!abstract] Chapter 24 — Contract, Streaming and Recap
> gRPC has **four call types**. Three of them stream — and that is the capability REST simply does not have.

# 24 — Streaming in gRPC

## The four call types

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

| Type | Request | Response | Declared with | Typical use |
| ---- | ------- | -------- | ------------- | ----------- |
| **Unary** | 1 | 1 | `returns (Reply)` | CRUD, lookups |
| **Server streaming** | 1 | many | `returns (stream Reply)` | live feed, file download, subscriptions |
| **Client streaming** | many | 1 | `stream Request` | telemetry upload, chunked upload |
| **Bidirectional** | many | many | **both** `stream` | chat, real-time collaboration, voice/video signalling |

## One `.proto`, all four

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

## The keyword is `stream`

> [!info] Only two things change
> Streaming costs **one keyword** in the `.proto` — on the **request**, the **response**, or both. The generated C# changes shape accordingly:

| Call type | Client method returns |
| --------- | --------------------- |
| Unary | `AsyncUnaryCall<TResponse>` |
| Server streaming | `AsyncServerStreamingCall<TResponse>` |
| Client streaming | `AsyncClientStreamingCall<TRequest, TResponse>` |
| Bidirectional | `AsyncDuplexStreamingCall<TRequest, TResponse>` |

## Transport reality

> [!tip] Streaming rides on HTTP/2 streams
> A server-streaming call is **one HTTP/2 stream** carrying many `DATA` frames — no polling, no long-polling hacks, no WebSocket handshake. The messages are **length-prefixed** exactly as in [[12 - Client Server Message Flow]], so the receiver always knows where one message ends.

> [!warning] Streaming is not a database cursor
> A stream that stays open for hours holds a connection, a server task and memory. Prefer **short, resumable streams** with a cursor field; let the client reconnect rather than keeping a session alive forever.

> [!info] Next
> Each direction in detail: [[25 - Client Streaming]], [[26 - Server Streaming]], [[27 - Bidirectional Streaming]].

---

**Prev:** [[23 - Contract First and API Rules]] · **Index:** [[00 - Index]] · **Next:** [[25 - Client Streaming]]

#grpc/streaming
