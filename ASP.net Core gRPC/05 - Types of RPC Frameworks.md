---
title: Types of RPC Frameworks
chapter: 5
section: Foundations
tags:
  - grpc
  - soap
  - rest
  - rpc
created: 2026-11-14
---

> [!abstract] Chapter 05 — Foundations
> RPC was a popular **inter-process communication** technique for building client–service applications. Three frameworks dominate: **SOAP**, **REST** and **gRPC**.

# 05 — Types of RPC Frameworks

> [!quote] From the source
> RPC was a popular **inter-process communication technique** for building **client–service applications**. The three frameworks usually compared are **SOAP**, **REST** and **gRPC**.

## 1. SOAP — Simple Object Access Protocol

> SOAP is a **protocol for exchanging structured data** using **XML**. It uses **HTTP or other transport protocols** to send and receive messages between client and server applications. SOAP defines a **standard set of rules** for **encoding messages**, **defining services**, and **specifying how to invoke them**.

```xml
<soap:Envelope xmlns:soap="http://schemas.xmlsoap.org/soap/envelope/">
  <soap:Body>
    <GetProduct xmlns="urn:ecommerce">
      <ProductId>42</ProductId>
    </GetProduct>
  </soap:Body>
</soap:Envelope>
```

| Property | Value |
| -------- | ----- |
| Payload | **XML** (verbose, text) |
| Contract | **WSDL** (XML schema) |
| Transport | HTTP, SMTP, TCP, MSMQ… |
| Strengths | Formal, transactional, WS-* security standards |
| Weaknesses | Heavy, slow to parse, hard for humans to read |

## 2. REST — Representational State Transfer

> REST is an **architectural style for building web services** that uses **HTTP as its underlying communication protocol**. RESTful web services use HTTP methods like **GET, POST, PUT and DELETE** to interact with **resources identified by URLs**. REST is **lightweight**, **scalable** and **widely used** in modern web development.

```http
GET /api/products/42 HTTP/1.1
Host: api.example.com
Accept: application/json
```

| Property | Value |
| -------- | ----- |
| Payload | usually **JSON** (text) |
| Contract | **OpenAPI / Swagger** (optional, descriptive) |
| Transport | HTTP/1.1 or HTTP/2 |
| Strengths | Simple, cacheable, browser-friendly, tooling everywhere |
| Weaknesses | No streaming, no strict contract, not typed by default |

## 3. gRPC

> gRPC is a **high-performance, open-source RPC framework** developed by Google. It uses the **Protocol Buffers** data serialization format and supports **bi-directional streaming**, **flow control** and **message compression**. gRPC is designed to be **fast, efficient and easy to use**, with **support for many programming languages and platforms**.

```protobuf
syntax = "proto3";

service ProductInfo {
  rpc GetProduct (ProductID) returns (Product);
}
```

| Property | Value |
| -------- | ----- |
| Payload | **Protocol Buffers** (binary) |
| Contract | **`.proto`** file — *mandatory*, used to generate code |
| Transport | **HTTP/2** (TLS in practice) |
| Strengths | Fast, typed, streaming, multi-language |
| Weaknesses | Not human-readable, needs tooling, no native browser support |

## Side by side

| | **SOAP** | **REST** | **gRPC** |
| --- | -------- | -------- | -------- |
| Style | RPC over XML | Resource-oriented | RPC over binary |
| Payload | XML | JSON (usually) | Protobuf |
| Contract | WSDL (strict) | OpenAPI (optional) | `.proto` (strict) |
| Transport | HTTP/SMTP/… | HTTP/1.1 | **HTTP/2** |
| Streaming | limited | one-way only | ✅ **all four kinds** |
| Browser support | good | excellent | via **gRPC-Web** |
| Typical use | enterprise / legacy | public APIs | **internal services** |

> [!tip] Choosing
> **Public API for third parties → REST.** **Internal service-to-service, high volume, streaming → gRPC.** **Legacy enterprise contract → SOAP** (and you probably cannot change it).

---

**Prev:** [[04 - Benefits of gRPC]] · **Index:** [[00 - Index]] · **Next:** [[06 - What is gRPC (Service Interface)]]

#grpc/rpc
