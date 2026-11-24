---
title: HTTP 1.1 vs HTTP 2
chapter: 3
section: Foundations
tags:
  - grpc
  - http2
  - http
created: 2026-11-14
---

> [!abstract] Chapter 03 — Foundations
> gRPC **requires HTTP/2**. This chapter explains what HTTP/2 changes, and why the difference in **response time** is the reason gRPC is fast.

# 03 — HTTP/1.1 vs HTTP/2

## HTTP/1.1 — one request at a time, per connection

In HTTP/1.1 a connection handles **one request/response at a time**. A browser that needs six files opens **six TCP connections** and fires all requests in parallel — or, on a single connection, requests wait in a queue.

```text
HTTP/1.1 — parallel TCP connections

  Client                                   Server
    │  ═══ TCP connection #1 ── Request: jquery.js  ──────► │
    │  ═══ TCP connection #2 ── Request: example.css ─────► │
    │  ═══ TCP connection #3 ── Request: image.png ───────► │
    │                                                        │
    │  ◄──── jquery.js  (connection #1)                      │
    │  ◄──── example.css (connection #2)                     │
    │  ◄──── image.png  (connection #3)                      │
    └────────────────────────────────────────────────────────┘
    4 separate TCP connections for 3 files — plus an extra one for every
    additional request. Each connection pays TCP + TLS setup.
```

> [!warning] Head-of-line blocking
> On a single HTTP/1.1 connection, request **#2 cannot start** until response **#1 has finished**. Browsers work around it with **domain sharding** and **connection pools** — a workaround, not a fix.

## HTTP/2 — many streams on one connection

HTTP/2 introduces **multiplexing**: every request is a **stream** with its own id, and **all streams share a single TCP connection**.

```text
HTTP/2 — one TCP connection, many streams

  Client                                          Server
    │  ═══════════ one TCP connection ═══════════
    │  stream #1 ── Request: jquery.js  ───────► │
    │  stream #2 ── Request: example.css ──────► │
    │  stream #3 ── Request: image.png ────────► │
    │                                             │
    │  ◄── stream #2: example.css  (arrives first)│
    │  ◄── stream #1: jquery.js                   │
    │  ◄── stream #3: image.png                   │
    └─────────────────────────────────────────────┘
    Responses are interleaved — a slow file no longer blocks a fast one.
```

## Response time

The point of the multiplexing picture is **time**:

```text
HTTP/1.1   — requests are serialized per connection

  time ──►
  Request #1  ████████████
  Request #2              ████████████
  Request #3                          ████████████
  total: 3 × latency  ────────────────────────────►

HTTP/2     — requests are interleaved on one stream-multiplexed connection

  time ──►
  Request #1  ████████████
  Request #2  ████████████
  Request #3  ████████████
  total: ≈ 1 × latency  ────►
```

> [!tip] What changed technically
> - **Binary framing** instead of text — cheaper to parse.
> - **Multiplexing** — many concurrent streams, one connection.
> - **HPACK header compression** — repeated headers are sent once.
> - **Flow control** per stream and per connection.
> - **Server push** (rarely used today).

| | HTTP/1.1 | HTTP/2 |
| --- | -------- | ------ |
| Format | text | **binary** |
| Concurrency | 1 request per connection | **many streams per connection** |
| Connections needed | one per parallel request | **one** |
| Headers | sent in full every time | **HPACK-compressed** |
| Streaming | chunked, one direction | **bidirectional streams** |
| gRPC support | ❌ not supported | ✅ **required** |

> [!danger] gRPC over HTTP/1.1 does not work
> gRPC **requires HTTP/2** (and, in practice, **TLS**). If a proxy or client downgrades the connection to HTTP/1.1, the call fails — this is the single most common deployment problem with gRPC.

---

**Prev:** [[02 - What is gRPC]] · **Index:** [[00 - Index]] · **Next:** [[04 - Benefits of gRPC]]

#grpc/http2
