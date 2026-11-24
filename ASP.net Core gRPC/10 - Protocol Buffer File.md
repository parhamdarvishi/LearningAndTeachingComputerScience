---
title: Protocol Buffer File
chapter: 10
section: Protocol Buffers
tags:
  - grpc
  - protobuf
  - serialization
created: 2026-11-14
---

> [!abstract] Chapter 10 — Protocol Buffers
> What a `.proto` file *is*: a **language-neutral, platform-neutral, extensible** way to describe structured data — *“think XML, but smaller, faster and simpler.”*

# 10 — Protocol Buffer File

## Definition

> [!quote] From the source
> Protocol Buffers are Google's **language-neutral, platform-neutral, extensible mechanism** for **serializing structured data** — *think XML, but smaller, faster and simpler*. You define **how you want your data to be structured once**, then you can use special **generated source code** to easily **write and read your structured data** to and from a **variety of data streams** and using a **variety of languages**.

## Where the `.proto` file sits

```text
   ┌──────────────┐        ┌──────────────┐
   │ gRPC Client  │        │ gRPC Server  │
   └──────┬───────┘        └──────┬───────┘
          │      HTTP/2            │
          │   ┌──────────────┐     │
          ├──►│ Request      │────►│
          │   ├──────────────┤     │
          │◄──│ Response     │◄────┤
          │   └──────────────┘     │
          │                        │
     ┌────┴────────────────────────┴────┐
     │        product.proto             │   ← ONE contract,
     │   (messages + rpc methods)       │     compiled on BOTH sides
     └──────────────────────────────────┘
```

| Layer | Responsibility |
| ----- | -------------- |
| `.proto` | **What** the data looks like (schema, field numbers, types) |
| Generated code | **How** to read/write that data in your language |
| gRPC runtime | **Where** it travels (HTTP/2 streams) |

## Define once, generate everywhere

> [!example] One definition, many languages
> ```protobuf
> syntax = "proto3";
> package ecommerce;
> option csharp_namespace = "Ecommerce.Contracts";
>
> message Product {
>   string id    = 1;
>   string name  = 2;
>   string desc  = 3;
>   float  price = 4;
> }
> ```
> ```csharp
> // generated — never hand-written
> public sealed partial class Product : pb::IMessage<Product>
> {
>     public string Id    { get; set; }
>     public string Name  { get; set; }
>     public string Desc  { get; set; }
>     public float  Price { get; set; }
>     // WriteTo(CodedOutputStream) / MergeFrom(CodedInputStream) ...
> }
> ```

> [!tip] Why “extensible”
> Adding a **new field with a new number** is a safe, backward-compatible change: old readers ignore it, new readers see the default when it is missing. This is why the contract can evolve without a new endpoint version.

> [!info] Protobuf vs a serializer such as JSON
> Protobuf **does not carry field names** on the wire — only numbers. That is what makes the payload small and the encoding cheap. The next chapter puts the two side by side: [[11 - JSON vs Protobuf]].

---

**Prev:** [[09 - Create gRPC Project (Client and Protos)]] · **Index:** [[00 - Index]] · **Next:** [[11 - JSON vs Protobuf]]

#grpc/protobuf
