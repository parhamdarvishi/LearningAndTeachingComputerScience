---
title: Checklist and Recap
chapter: 29
section: Contract, Streaming and Recap
tags:
  - grpc
  - checklist
  - recap
created: 2026-11-14
---

> [!abstract] Chapter 29 — Contract, Streaming and Recap
> The whole material compressed into one **checklist** and one **map**, in the same order as the source.

# 29 — Checklist and Recap

## The map

```text
  RPC  ──►  gRPC  ──►  HTTP/2  ──►  Protocol Buffers  ──►  generated code
   │         │          │              │                     │
   │         │          │              │                     ├─ server base
   │         │          │              │                     └─ client stub
   │         │          │              └─ .proto: service + messages + field numbers
   │         │          └─ multiplexing, HPACK, flow control  (NOT HTTP/1.1)
   │         └─ IDL first, binary payload, 4 call types
   └─ call a remote subroutine like a local function
```

## Before you write code

> [!todo] Contract checklist
> - [ ] The `.proto` is written **first** ([[23 - Contract First and API Rules]]).
> - [ ] `syntax = "proto3";` and a `package` are present ([[07 - Service Definition]]).
> - [ ] Field numbers are **unique** and **never reused**; removed ones are `reserved`.
> - [ ] Field names are `snake_case`, messages/services are `PascalCase` ([[23 - Contract First and API Rules]]).
> - [ ] `Guid` → **`string`**, never `bytes` ([[15 - Data Type Guid]]).
> - [ ] Dates → `google.protobuf.Timestamp`, durations → `google.protobuf.Duration` ([[14 - Data Types (Well Known Types)]]).
> - [ ] Explicit-null fields → `optional` or a wrapper ([[16 - Data Type Nullable]]).
> - [ ] Possible negatives → **`sint32` / `sint64`** ([[17 - Data Type Notes]]).
> - [ ] “No payload” → `google.protobuf.Empty` ([[18 - Empty in gRPC]]).
> - [ ] Collections → `repeated` ([[23 - Contract First and API Rules]]).
> - [ ] The call type is deliberate: unary vs the three streaming kinds ([[28 - Unary vs Streaming]]).

> [!todo] Project checklist
> - [ ] Server: **`Grpc.AspNetCore`**, `AddGrpc()`, `MapGrpcService<T>()` ([[08 - Create gRPC Project (Server)]]).
> - [ ] Kestrel endpoint: **`Protocols = Http2`** ([[08 - Create gRPC Project (Server)]]).
> - [ ] Client: **`Grpc.Net.Client`** (+ `Grpc.Tools` with `PrivateAssets="All"`) ([[09 - Create gRPC Project (Client and Protos)]]).
> - [ ] `.proto` build action = **Protobuf compiler**, `GrpcServices` = Server / Client / Both ([[09 - Create gRPC Project (Client and Protos)]]).
> - [ ] **TLS** in every environment that is not localhost ([[23 - Contract First and API Rules]]).
> - [ ] Reflection mapped **only** in Development ([[21 - gRPC Server Reflection]]).

## The one-page summary

| Topic | The rule | Chapter |
| ----- | -------- | ------- |
| RPC | call a remote subroutine over the network | [[01 - What is RPC]] |
| gRPC | open-source RPC framework, Protobuf + HTTP/2 | [[02 - What is gRPC]] |
| HTTP/2 | **mandatory**; multiplexed streams, binary | [[03 - HTTP 1.1 vs HTTP 2]] |
| Benefits | small payloads, typed, streaming, cheap on the network | [[04 - Benefits of gRPC]] |
| SOAP / REST / gRPC | XML+WSDL / JSON+HTTP1.1 / Protobuf+HTTP2 | [[05 - Types of RPC Frameworks]] |
| IDL | the `.proto` is the single source of truth | [[06 - What is gRPC (Service Interface)]] |
| Service | `service` + `rpc` + `message` + field numbers | [[07 - Service Definition]] |
| Server | `dotnet new grpc`, `AddGrpc`, `MapGrpcService` | [[08 - Create gRPC Project (Server)]] |
| Client | `Grpc.Net.Client`, `GrpcChannel`, generated stub | [[09 - Create gRPC Project (Client and Protos)]] |
| Protobuf | smaller, faster, language-neutral serializer | [[10 - Protocol Buffer File]] |
| JSON vs Protobuf | small & inspected → JSON; large & uniform → Protobuf | [[11 - JSON vs Protobuf]] |
| Message flow | marshal → HTTP/2 → unmarshal → invoke → marshal back | [[12 - Client Server Message Flow]] |
| Scalar types | the 15 Protobuf scalars and their C# mapping | [[13 - Data Types]] |
| Well Known Types | `Timestamp`, `Duration`, wrappers, `Empty` | [[14 - Data Types (Well Known Types)]] |
| Guid | `string` — **not** `bytes` | [[15 - Data Type Guid]] |
| Nullable | `optional` (→ `HasX`) or wrapper types (→ `T?`) | [[16 - Data Type Nullable]] |
| Encoding | negatives → `sint*`; big → `fixed*`; text UTF-8; binary `ByteString` | [[17 - Data Type Notes]] |
| Empty | no `void` in gRPC | [[18 - Empty in gRPC]] |
| gRPCurl | `curl` for gRPC | [[19 - gRPCurl]] |
| gRPCui | web UI on top of gRPCurl | [[20 - gRPCui]] |
| Reflection | 3 lines → self-describing server | [[21 - gRPC Server Reflection]] |
| Serialization | why Protobuf, and when JSON still wins | [[22 - Protocol Buffer]] |
| Contract first | contract before code; HTTPS; DTO; `repeated` | [[23 - Contract First and API Rules]] |
| Streaming | 4 call types, `stream` keyword | [[24 - Streaming in gRPC]] |
| Client streaming | many in, one out — **`CompleteAsync()`** | [[25 - Client Streaming]] |
| Server streaming | one in, many out — watch the token | [[26 - Server Streaming]] |
| Bidirectional | full duplex on one connection | [[27 - Bidirectional Streaming]] |
| Comparison | choose the call type deliberately | [[28 - Unary vs Streaming]] |

## Where to go next

> [!tip] Natural follow-ups
> - **Interceptors** — logging, auth and metrics for every call.
> - **`grpc-web`** — calling gRPC from a browser.
> - **Deadlines & cancellation** — the one setting every production client needs.
> - **Health checks** — the standard `grpc.health.v1.Health` service.
> - **Deadline propagation** across a microservice chain.

---

**Prev:** [[28 - Unary vs Streaming]] · **Index:** [[00 - Index]]

#grpc/recap
