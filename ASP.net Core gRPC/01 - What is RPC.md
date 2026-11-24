---
title: What is RPC
chapter: 1
section: Foundations
tags:
  - grpc
  - aspnet-core
  - rpc
created: 2026-11-14
---

> [!abstract] Chapter 01 — Foundations
> **RPC** is a communication protocol that lets a program call a subroutine that lives on a **remote system**, as if it were a local function.

# 01 — What is RPC

## Definition

> **Remote Procedure Calls (RPC)** is a **communication protocol** that allows a program to **call a subroutine or function on a remote system across a network**.

It works by sending a **request message** from one system to another. The remote system **processes the request** and **sends back a response message**.

```text
Client machine                                   Remote machine
┌──────────────┐                                ┌──────────────┐
│ app code     │   ① request message            │              │
│  result = ───┼──────────────────────────────► │  process the │
│  GetPrice(id)│                                │  request     │
│              │   ② response message           │              │
│  result ◄────┼──────────────────────────────◄ │              │
└──────────────┘                                └──────────────┘
```

> [!info] The illusion of locality
> To the programmer the call looks **local** — `var price = client.GetPrice(id);` — but a **network hop**, a **serialization format** and a **transport protocol** sit behind it. gRPC makes that hop fast and typed; it does not make it free.

> [!tip] RPC vs REST in one line
> **REST** is about **resources** (`GET /products/42`); **RPC** is about **actions** (`GetProduct(42)`). Both can travel over HTTP — the difference is the mental model.

---

**Index:** [[00 - Index]] · **Next:** [[02 - What is gRPC]]

#grpc/rpc
