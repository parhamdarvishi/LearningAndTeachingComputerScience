---
title: What is gRPC
chapter: 2
section: Foundations
tags:
  - grpc
  - aspnet-core
  - rpc
created: 2026-11-14
---

> [!abstract] Chapter 02 — Foundations
> **gRPC** is an open-source, high-performance **RPC framework** created by Google. What the name means, and why it became the default for service-to-service calls.

# 02 — What is gRPC

## The name

> **gRPC** is an acronym that stands for **Remote Procedure Calls**. The lowercase **“g”** originally meant **Google** — gRPC was initially created by Google as an **internal RPC framework**.

> [!info] The “g” is no longer a brand
> Since gRPC became an **open-source project in 2015**, the “g” is **no longer officially tied to Google** and can be interpreted as **general-purpose** or **generic**.

| Letter | Meaning | Note |
| ------ | ------- | ---- |
| **g** | Google → *general-purpose / generic* | Official tie dropped in 2015 |
| **RPC** | Remote Procedure Calls | The communication pattern |

## What it is

> [!quote] One-sentence definition
> gRPC is a **high-performance, open-source RPC framework** that uses **Protocol Buffers** as its serialization format and **HTTP/2** as its transport protocol.

Three building blocks make up every gRPC system:

| Piece | Role |
| ----- | ---- |
| **Protocol Buffers** | The **interface definition language (IDL)** and the **binary serialization** format |
| **HTTP/2** | The **wire transport** — multiplexed streams, header compression, flow control |
| **Generated code** | Strongly-typed **client stubs** and **server bases**, generated from the `.proto` file |

```text
   .proto file  ──►  protoc + Grpc.Tools  ──►  C# stubs / server base
   (contract)         (code generation)         (typed, no hand-written JSON)
```

> [!note] Next
> The framework itself is only half of the story — the **transport** it sits on decides much of its speed: [[03 - HTTP 1.1 vs HTTP 2]].

---

**Prev:** [[01 - What is RPC]] · **Index:** [[00 - Index]] · **Next:** [[03 - HTTP 1.1 vs HTTP 2]]

#grpc/rpc
