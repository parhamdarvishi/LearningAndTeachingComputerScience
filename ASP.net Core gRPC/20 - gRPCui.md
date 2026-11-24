---
title: gRPCui
chapter: 20
section: Tooling
tags:
  - grpc
  - grpcui
  - tooling
created: 2026-11-14
---

> [!abstract] Chapter 20 — Tooling
> **gRPCui** is an **interactive web UI for gRPC** — the Swagger UI of the gRPC world. It is built **on top of gRPCurl**.

# 20 — gRPCui

## What it is

> **gRPCui** is an **interactive web UI for gRPC**. gRPCui **builds on top of gRPCurl**. gRPCui offers a **GUI for discovering and testing gRPC services**, similar to **HTTP tools such as Swagger UI**.

| | **gRPCurl** | **gRPCui** |
| --- | ----------- | ---------- |
| Interface | command line | **web browser** |
| Underlying engine | its own | **gRPCurl** |
| Discover services | `list` | dropdown / tree |
| Send a request | `-d '{...}'` | **form with JSON editor** |
| Streaming | terminal output | live-updating list |
| Best for | scripts, CI, quick checks | exploration, demos, manual testing |

## Install and run

```text
go install github.com/fullstorydev/grpcui/cmd/grpcui@latest

# then open the URL it prints (default: http://127.0.0.1:random-port)
grpcui -plaintext localhost:5000
```

The tool prints something like:

```text
gRPC Web UI available at http://127.0.0.1:53664/
```

Open that URL in a browser and pick a service from the list.

## The workflow

```text
 1. pick service        ┌───────────────────────────┐
    ecommerce.ProductInfo│  Method: GetProduct       │
 2. pick method         │  Request (JSON):          │
 3. edit JSON body   ──►│  { "value": "p-1" }       │
 4. Invoke              │  [ Invoke ]               │
 5. read response       │  Response:                │
                        │  { "id": "p-1", ... }     │
                        └───────────────────────────┘
```

> [!info] Same dependency as gRPCurl
> gRPCui discovers services through the **gRPC reflection API** (`list`/`describe` under the hood). Without reflection it needs a `.proto` file passed via `-proto`.

> [!tip] Why it matters for teams
> REST has **Swagger UI** for free because OpenAPI is text. gRPC's equivalent is **reflection + gRPCui** — enable reflection in development and every developer gets a documented, clickable API surface ([[21 - gRPC Server Reflection]]).

> [!danger] Do not ship reflection to production by accident
> Reflection exposes your **entire schema** — every service, message and field. Guard it with an environment check.

> [!info] Next
> How to enable what both tools rely on: [[21 - gRPC Server Reflection]].

---

**Prev:** [[19 - gRPCurl]] · **Index:** [[00 - Index]] · **Next:** [[21 - gRPC Server Reflection]]

#grpc/tooling
