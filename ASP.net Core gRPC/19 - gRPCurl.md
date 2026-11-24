---
title: gRPCurl
chapter: 19
section: Tooling
tags:
  - grpc
  - grpcurl
  - tooling
created: 2026-11-14
---

> [!abstract] Chapter 19 — Tooling
> **gRPCurl** is the `curl` of gRPC: a command-line client that calls gRPC services — including streaming ones — using **server reflection** instead of a `.proto` file.

# 19 — gRPCurl

## What it is

> **gRPCurl** is a **command-line tool created by the gRPC community**. Its features include:
> - **Calling gRPC services**, including **streaming services**.
> - **Service discovery** using **gRPC reflection**.
> - **Listing and describing** gRPC services.
> - Works with **secure (TLS)** and **insecure (plain-text)** servers.

> **GitHub repo:** https://github.com/fullstorydev/grpcurl#installation

## Install

```text
# macOS
brew install grpcurl

# Windows (winget)
winget install grpcurl

# or as a .NET global tool
dotnet tool install --global grpcurl
```

## The everyday commands

```text
# 1. what services does the server expose?  (needs reflection)
grpcurl -plaintext localhost:5000 list

# 2. what methods does a service have?
grpcurl -plaintext localhost:5000 list ecommerce.ProductInfo

# 3. describe a message or a method
grpcurl -plaintext localhost:5000 describe ecommerce.Product

# 4. call a method with a JSON body
grpcurl -plaintext -d '{"value":"p-1"}' \
        localhost:5000 ecommerce.ProductInfo/GetProduct

# 5. without reflection: point at the .proto file directly
grpcurl -plaintext -import-path ./Protos -proto product.proto \
        -d '{"value":"p-1"}' localhost:5000 ecommerce.ProductInfo/GetProduct
```

| Flag | Meaning |
| ---- | ------- |
| `-plaintext` | Talk **without TLS** (required for a local HTTP/2-only endpoint) |
| `-d '...'` | The **JSON** request body |
| `-import-path` / `-proto` | Use a local `.proto` instead of reflection |
| `-H "key: value"` | Add a request **header** (e.g. `authorization`) |
| `-insecure` | Skip certificate **validation** on TLS servers |
| `-v` | Verbose — shows headers, trailers and timings |

## Reading the output

```text
$ grpcurl -plaintext -d '{"value":"p-1"}' localhost:5000 ecommerce.ProductInfo/GetProduct
{
  "id": "p-1",
  "name": "Pen",
  "desc": "Blue ink",
  "price": 1.5
}
```

Even though the wire format is **binary Protobuf**, gRPCurl renders the response as **JSON** — which is what makes it usable as a debugging tool ([[11 - JSON vs Protobuf]]).

> [!warning] Reflection must be enabled
> `grpcurl list` fails with `server does not support the reflection API` unless the server maps the reflection service. Enable it as shown in [[21 - gRPC Server Reflection]] — or pass `-proto` yourself.

> [!tip] Streaming
> gRPCurl handles all four call types. For **client streaming**, feed newline-delimited JSON; for **server streaming**, it prints results as they arrive:
> ```text
> grpcurl -plaintext -d @ localhost:5000 ecommerce.ProductInfo/UploadProducts <<EOF
> {"id":"p-1","name":"Pen"}
> {"id":"p-2","name":"Pencil"}
> EOF
> ```

> [!info] Next
> A GUI on top of the same engine: [[20 - gRPCui]].

---

**Prev:** [[18 - Empty in gRPC]] · **Index:** [[00 - Index]] · **Next:** [[20 - gRPCui]]

#grpc/tooling
