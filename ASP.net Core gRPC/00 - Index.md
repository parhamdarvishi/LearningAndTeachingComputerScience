---
title: ASP.NET Core gRPC — Index
tags:
  - grpc
  - aspnet-core
  - index
created: 2026-11-14
---

> [!abstract] ASP.NET Core gRPC — Remote Procedure Calls on HTTP/2
> A complete, chapter-by-chapter reference of the **ASP.NET Core gRPC** notes: from **what RPC and gRPC are**, through **HTTP/1.1 vs HTTP/2**, **service definitions and Protocol Buffers**, to **data types**, **streaming**, **gRPCurl / gRPCui** and **server reflection**.
>
> **29 notes** · ordered exactly like the source material · every Persian passage translated to English.

---

**Author:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟪 1. Foundations · `01 – 05`

| # | Note |
| :-: | ---- |
| 01 | [[01 - What is RPC]] |
| 02 | [[02 - What is gRPC]] |
| 03 | [[03 - HTTP 1.1 vs HTTP 2]] |
| 04 | [[04 - Benefits of gRPC]] |
| 05 | [[05 - Types of RPC Frameworks]] |

## 🟦 2. Service Definition · `06 – 09`

| # | Note |
| :-: | ---- |
| 06 | [[06 - What is gRPC (Service Interface)]] |
| 07 | [[07 - Service Definition]] |
| 08 | [[08 - Create gRPC Project (Server)]] |
| 09 | [[09 - Create gRPC Project (Client and Protos)]] |

## 🟩 3. Protocol Buffers · `10 – 11`

| # | Note |
| :-: | ---- |
| 10 | [[10 - Protocol Buffer File]] |
| 11 | [[11 - JSON vs Protobuf]] |

## 🟨 4. Message Flow and Data Types · `12 – 18`

| # | Note |
| :-: | ---- |
| 12 | [[12 - Client Server Message Flow]] |
| 13 | [[13 - Data Types]] |
| 14 | [[14 - Data Types (Well Known Types)]] |
| 15 | [[15 - Data Type Guid]] |
| 16 | [[16 - Data Type Nullable]] |
| 17 | [[17 - Data Type Notes]] |
| 18 | [[18 - Empty in gRPC]] |

## 🟧 5. Tooling · `19 – 21`

| # | Note |
| :-: | ---- |
| 19 | [[19 - gRPCurl]] |
| 20 | [[20 - gRPCui]] |
| 21 | [[21 - gRPC Server Reflection]] |

## 🟥 6. Contract, Streaming and Recap · `22 – 29`

| # | Note |
| :-: | ---- |
| 22 | [[22 - Protocol Buffer]] |
| 23 | [[23 - Contract First and API Rules]] |
| 24 | [[24 - Streaming in gRPC]] |
| 25 | [[25 - Client Streaming]] |
| 26 | [[26 - Server Streaming]] |
| 27 | [[27 - Bidirectional Streaming]] |
| 28 | [[28 - Unary vs Streaming]] |
| 29 | [[29 - Checklist and Recap]] |

## ⬛ Appendix

| # | Note |
| :-: | ---- |
| — | [[30 - Style Snippet]] *(optional CSS for this folder)* |
| — | [[ASP.net Core gRPC]] *(original source material)* |

---

> [!tip] How to read this vault
> Every note ends with **Prev / Index / Next** links, so you can walk the whole material sequentially. Each note also carries a `section` property and a `#grpc/...` tag, so you can filter by topic in the **Tags** pane.

> [!info] Styling
> See [[30 - Style Snippet]] for the optional `grpc-notes.css` snippet that adds coloured callouts, card headings, table striping and a calmer code palette.

> [!note] Translation policy
> The original file mixes English and Persian (the Persian paragraph was pasted right-to-left and arrived badly mangled). In these notes **every Persian sentence has been rewritten in English**; the Persian term is kept only where it is a keyword worth recognising, and never inside code, tables or the running English text.

> [!success] Verified samples
> Every `.proto` block and C# snippet in notes [[07 - Service Definition]], [[14 - Data Types (Well Known Types)]], [[15 - Data Type Guid]], [[16 - Data Type Nullable]], [[18 - Empty in gRPC]] and [[25 - Client Streaming]] → [[27 - Bidirectional Streaming]] was **compiled and executed** against `.NET 10`, `Grpc.AspNetCore 2.71.0`, `Grpc.Net.Client 2.71.0` and `Grpc.Tools 2.72.0` — all four call types, `Empty`, `Timestamp` / `Duration`, `repeated`, `bytes` and `grpc-status` errors round-trip successfully.

#grpc/index
