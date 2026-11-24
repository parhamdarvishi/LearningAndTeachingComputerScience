---
title: What is gRPC (Service Interface)
chapter: 6
section: Service Definition
tags:
  - grpc
  - idl
  - contract
created: 2026-11-14
---

> [!abstract] Chapter 06 — Service Definition
> When you develop a gRPC application the **first thing you do** is define a **service interface**. Everything else is generated from it.

# 06 — What is gRPC

## The first step is the contract

> When you develop a gRPC application the first thing that you do is **define a service interface**.

The service interface definition contains information on:

| Question it answers | Where it lives |
| ------------------- | -------------- |
| **How can your service be consumed** by consumers? | `service ... { ... }` |
| **What methods** are you allowed to call remotely? | `rpc ... (...)` |
| **What method parameters** are passed? | the request message type |
| **What message formats** are used? | the `message` definitions |
| **What is returned?** | the `returns (...)` type |

## IDL — Interface Definition Language

> The language that we specify in the service definition is known as an **interface definition language (IDL)**.

```text
   ┌────────────────────────────────────────────────────────────┐
   │  product.proto            ← the IDL: the ONLY hand-written  │
   │  ─────────────────              source of truth             │
   │  syntax = "proto3";                                         │
   │  service ProductInfo { rpc GetProduct (ProductID) returns (Product); } │
   └────────────────────────────────────────────────────────────┘
                    │  protoc  /  Grpc.Tools
        ┌───────────┴────────────┬─────────────────────┐
        ▼                        ▼                     ▼
   C# server base          C# client stub         C# message types
   (override methods)      (call as if local)     (Product, ProductID)
```

> [!info] Why an IDL matters
> The contract is **written once**, **checked at compile time**, and **regenerated for every language**. There is no hand-written HTTP client, no string-based URLs, no silent field-name typos.

> [!note] Next
> How exactly the interface is written — and which language gRPC actually uses for it: [[07 - Service Definition]].

---

**Prev:** [[05 - Types of RPC Frameworks]] · **Index:** [[00 - Index]] · **Next:** [[07 - Service Definition]]

#grpc/idl
