---
title: Service Definition
chapter: 7
section: Service Definition
tags:
  - grpc
  - protobuf
  - idl
  - proto3
created: 2026-11-14
---

> [!abstract] Chapter 07 — Service Definition
> gRPC uses **Protocol Buffers** as the IDL. A `.proto` file defines the **service**, its **remote methods** and the **messages** that travel between client and server.

# 07 — Service Definition

## Definition

> gRPC uses **Protocol Buffers** as the **IDL** to define the service interface. Protocol Buffers are a **language-agnostic**, **platform-neutral**, **extensible** mechanism for **serializing structured data**.

## The sample contract

The source material's example is an e-commerce service. Every annotation below corresponds to a numbered concept:

```protobuf
syntax = "proto3";

package ecommerce;

service ProductInfo {
  rpc addProduct (Product)   returns (ProductID);
  rpc getProduct (ProductID) returns (Product);
}

message Product {
  string id    = 1;
  string name  = 2;
  string desc  = 3;
  float  price = 4;
}

message ProductID {
  string value = 1;
}
```

| # | Concept | Explanation |
| :-: | ------- | ----------- |
| ① | `package ecommerce;` | **Package names prevent name clashes** between protocol message types, **and are used to generate code** |
| ② | `service ProductInfo { ... }` | **Defining the service interface** of a gRPC service |
| ③ | `rpc addProduct(...)` | **Remote method** to add a product that **returns the product ID as the response** |
| ④ | `rpc getProduct(...)` | **Remote method** to get a product **based on the product ID** |
| ⑤ | `message Product { ... }` | **Definition of the message format / type** of `Product` |
| ⑥ | `string id = 1;` | **Fields** (name–value pair) are **uniquely numbered**; the number is the **binary format** field number |
| ⑦ | `message ProductID { ... }` | **User-defined type** for the product identification number |

## Reading a field declaration

```protobuf
  string   id     = 1;
  ────┬─── ─┬─    ─┬─
      │     │      └── field number (wire identity) — 1..15 encode in one byte
      │     └───────── field name (comes from the domain / Ubiquitous Language)
      └─────────────── field type (scalar, enum, or another message)
```

> [!warning] Never reuse a field number
> The **number** is what travels on the wire, not the name. Renaming a field is safe; **reusing a retired number** silently decodes the wrong data. Mark removed numbers with `reserved 7, 9;`.

> [!tip] Naming convention
> In `.proto` files fields are **`snake_case`** (`product_id`). The C# generator emits **`PascalCase`** properties (`ProductId`) automatically — see [[23 - Contract First and API Rules]].

## The same pattern without a service

A `.proto` file does not have to contain a `service` block. A **messages-only** file is a perfectly valid, compact DTO library shared between projects.

> [!note] Next
> With the contract written, the project needs a server and a client: [[08 - Create gRPC Project (Server)]] and [[09 - Create gRPC Project (Client and Protos)]].

---

**Prev:** [[06 - What is gRPC (Service Interface)]] · **Index:** [[00 - Index]] · **Next:** [[08 - Create gRPC Project (Server)]]

#grpc/protobuf
