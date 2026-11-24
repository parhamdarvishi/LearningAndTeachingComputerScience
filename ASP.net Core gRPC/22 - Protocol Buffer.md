---
title: Protocol Buffer
chapter: 22
section: Contract, Streaming and Recap
tags:
  - grpc
  - protobuf
  - serialization
created: 2026-11-14
---

> [!abstract] Chapter 22 — Contract, Streaming and Recap
> Why Protobuf exists at all. *Translated from the source:* moving information between programs is a permanent topic in every project, and `serialization` is the way it is done — **JSON vs Protobuf**, the two formats that matter.

# 22 — Protocol Buffer

## The problem, in English

> [!quote] From the source (translated)
> One of the ever-present discussions in every project is **how information moves between programs**. This chapter is about exactly that.
>
> Moving information exists in **every** project. It can be **server-to-server** or **client-to-server**, so we have to choose an approach — and the **volume of data** and the **efficiency of the method** matter, which is why we also decide the **data format**. Two formats are the most common for moving information: **JSON** (JavaScript Object Notation) and **XML** (Extensible Markup Language).

## Serialization is the mechanism

> [!quote] From the source (translated)
> We know that moving information requires **serialization**, and we must be sure that the other side can **deserialize** it back into the **same type** in the receiving program. It matters how that is done.
>
> **Compatibility** is important too: it means that **if the format of the data changes, the application should not break**.

## Why the comparison is JSON vs Protobuf

> [!quote] From the source (translated)
> For this purpose we compare **Protobuf** against **JSON**, because JSON is extremely common for moving information between **client and server**. Comparing the two gives a clearer picture of the **performance** and the **use cases**.

| Concept | Question it answers |
| ------- | ------------------- |
| **Serialization** | How do I turn an object into bytes? |
| **Deserialization** | How do I turn bytes back into the same type? |
| **Compatibility** | Does a format change break existing clients? |
| **Performance** | How many bytes, and how much CPU? |

## The `.proto` file, restated

A Protobuf schema is a **contract + a serializer description** in one file:

```protobuf
syntax = "proto3";
package ecommerce;

message Product {
  string id    = 1;
  string name  = 2;
  string desc  = 3;
  float  price = 4;
}
```

```text
   product.proto ──► protoc ──► Product (C# class)
                           ├──► Product (Java class)
                           ├──► Product (Go struct)
                           └──► Product (Python class)
```

> [!info] The takeaway
> Protobuf is not just “a smaller JSON”. It is a **schema**, a **code generator** and a **binary format** in one — which is precisely why gRPC chose it as its IDL ([[07 - Service Definition]]).

> [!tip] Choosing between them
> **Small, human-inspected, free-form payloads → JSON** ([[11 - JSON vs Protobuf]]). **Large, structurally similar, performance-critical → Protobuf.**

---

**Prev:** [[21 - gRPC Server Reflection]] · **Index:** [[00 - Index]] · **Next:** [[23 - Contract First and API Rules]]

#grpc/protobuf
