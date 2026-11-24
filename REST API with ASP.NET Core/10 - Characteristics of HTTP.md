---
title: Characteristics of HTTP
chapter: 10
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - http
created: 2026-11-14
---

> [!abstract] Chapter 10 — HTTP
> The three properties every REST API inherits from HTTP: **stateless**, **connectionless**, **media-independent**.

# 10 — Characteristics of HTTP

## 1. Stateless

> After sending a request to the server and receiving the response, **neither the client nor the server retains any information** about the exchanged request.

> [!important] Consequence for APIs
> Every request must be **self-describing**. Anything the server needs — identity, tenant, language, page number — must travel with the request (headers, query string or body).

## 2. Connectionless

> An HTTP connection is opened between client and server. Once the client has received the response, **the connection is closed**, and the connection between the two systems is not permanent.

> [!note] Keep-alive nuance
> HTTP/1.1 introduced **persistent connections** (`Connection: keep-alive`) and HTTP/2 multiplexes many requests over one TCP connection — but the *logical* model is still: a response completes the exchange.

## 3. Media independent

> The server can transmit **any media type**, as long as client and server "agree" on exchanging the content.

Examples of content the same protocol carries:

| Category | Examples |
| -------- | -------- |
| Text | `text/html`, `text/plain`, `text/csv` |
| Structured data | `application/json`, `application/xml` |
| Images | `image/png`, `image/jpeg`, `image/webp` |
| Binary | `application/pdf`, `application/octet-stream` |

> [!tip] Where the "agreement" happens
> The `Content-Type` header declares what is being sent, and `Accept` declares what the client wants. This mechanism is called **content negotiation**.

---

**Prev:** [[09 - HTTP Basics]] · **Next:** [[11 - An Overview of HTTP]]

#rest-api/http
