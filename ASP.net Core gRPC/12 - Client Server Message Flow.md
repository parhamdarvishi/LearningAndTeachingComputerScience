---
title: Client Server Message Flow
chapter: 12
section: Message Flow and Data Types
tags:
  - grpc
  - http2
  - protobuf
created: 2026-11-14
---

> [!abstract] Chapter 12 — Message Flow and Data Types
> What happens between `client.GetProduct(id)` and the response object: **marshal → HTTP/2 → unmarshal → invoke → marshalled response**.

# 12 — Client Server Message Flow

## The flow, step by step

> When a gRPC client invokes a gRPC service, the **client-side gRPC library** uses the **protocol buffer** and **marshals** the remote procedure call into **protocol buffer format**, which is then sent over **HTTP/2**. On the server side, the request is **unmarshaled** and the respective **procedure invocation** is executed using protocol buffers. The **response follows a similar execution flow** from the server to the client. As the **wire transport protocol**, gRPC uses **HTTP/2**, which is a **high-performance binary message protocol** with support for **bidirectional messaging**.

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

| # | Step | Who does it |
| :-: | ---- | ----------- |
| 1 | Application calls the generated stub | client code |
| 2 | Request message **serialized to Protobuf** | `Google.Protobuf` |
| 3 | gRPC **frames** it into HTTP/2 `HEADERS` + `DATA` | gRPC client library |
| 4 | gRPC runtime reads the stream | ASP.NET Core / Kestrel |
| 5 | Payload **deserialized** back into a message | `Google.Protobuf` |
| 6 | Your **service method** runs | your code |
| 7–8 | Response serialized; **status + trailers** written | gRPC server |
| 9–10 | Client deserializes and returns the value | gRPC client library |

## What travels on the wire

| HTTP/2 element | gRPC meaning |
| -------------- | ------------ |
| `:method` | always **`POST`** |
| `:path` | **`/ecommerce.ProductInfo/GetProduct`** (`/{package}.{Service}/{Method}`) |
| `content-type` | **`application/grpc`** (or `application/grpc+proto`) |
| `te: trailers` | the client declares it understands trailers |
| `DATA` frames | length-prefixed Protobuf messages |
| `trailers` | **`grpc-status`** + **`grpc-message`** |

> [!info] Status is not in the body
> Unlike REST, gRPC does **not** use HTTP status codes for application errors. `grpc-status: 0` means OK; anything else is a **`StatusCode`** such as `NotFound`, `InvalidArgument`, `PermissionDenied`. Always **trailers** — that is why the library sets `te: trailers`.

> [!tip] Legacy-style gRPC vs gRPC on ASP.NET Core
> The original “wire screenshot” in the source material shows the **length-prefixed message** format:
> ```text
> [ 1 byte compressed-flag ][ 4 bytes big-endian length ][ Protobuf payload ]
> ```
> Every message in a stream is framed this way — which is exactly what makes **streaming** possible on top of it ([[24 - Streaming in gRPC]]).

---

**Prev:** [[11 - JSON vs Protobuf]] · **Index:** [[00 - Index]] · **Next:** [[13 - Data Types]]

#grpc/http2
