---
title: Unary vs Streaming
chapter: 28
section: Contract, Streaming and Recap
tags:
  - grpc
  - streaming
created: 2026-11-14
---

> [!abstract] Chapter 28 — Contract, Streaming and Recap
> All four call types in one table: contract syntax, generated C# types, when to use each and what breaks.

# 28 — Unary vs Streaming

## One table to rule them all

| | **Unary** | **Client streaming** | **Server streaming** | **Bidirectional** |
| --- | --------- | -------------------- | -------------------- | ----------------- |
| Request | **1** | many | 1 | many |
| Response | **1** | 1 | many | many |
| `.proto` | `(@Req) returns (@Res)` | `(stream @Req) returns (@Res)` | `(@Req) returns (stream @Res)` | `(stream @Req) returns (stream @Res)` |
| Server signature | `Task<@Res> M(@Req, ctx)` | `Task<@Res> M(IAsyncStreamReader<@Req>, ctx)` | `Task M(@Req, IServerStreamWriter<@Res>, ctx)` | `Task M(IAsyncStreamReader<@Req>, IServerStreamWriter<@Res>, ctx)` |
| Client call | `AsyncUnaryCall<@Res>` | `AsyncClientStreamingCall<@Req, @Res>` | `AsyncServerStreamingCall<@Res>` | `AsyncDuplexStreamingCall<@Req, @Res>` |
| Example | `GetProduct` | `UploadProducts` | `StreamPrices` | `SyncProducts` |

## Choosing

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

> [!tip] Start unary
> Most services are **unary**. Reach for streaming only when the *shape* of the data is genuinely a stream: a live feed, an upload, a duplex session. Streaming adds **connection lifetime, backpressure and reconnect** problems that unary calls never have.

## What differs in practice

| Concern | Unary | Streaming |
| ------- | ----- | --------- |
| Deadline | simple | must be set — streams can outlive it |
| Error handling | one `RpcException` | mid-stream errors **terminate** the call |
| Retry | safe by default | **not** automatically safe (partially processed) |
| Payload size | 4 MB default limit | chunked — no per-message limit problem |
| Backpressure | n/a | **HTTP/2 flow control** |
| Testing | `grpcurl -d` | feed a JSON stream |
| Monitoring | request count / latency | **stream duration**, messages/sec |

## Streaming in the tooling

> [!example] gRPCurl with streams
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

> [!warning] Errors are terminal
> There is **no “error message in the middle of a stream”** that lets the stream continue. A non-OK `grpc-status` in the trailers ends the call; the client must decide whether to **resume** from the last item it processed.

> [!info] Next
> Everything in one place before you start coding: [[29 - Checklist and Recap]].

---

**Prev:** [[27 - Bidirectional Streaming]] · **Index:** [[00 - Index]] · **Next:** [[29 - Checklist and Recap]]

#grpc/streaming
