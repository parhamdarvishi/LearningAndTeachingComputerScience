---
title: HTTP Basics
chapter: 9
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - http
created: 2026-11-14
---

> [!abstract] Chapter 09 — HTTP
> **HTTP** is the transport language of REST APIs. This chapter covers what it is and why the web is built on it.

# 09 — HTTP

## Definition

> The **HyperText Transfer Protocol (HTTP)** is a network protocol for exchanging data between **clients and servers**.

## Primary purpose

**HTTP is the foundation of the web.**

Every time you open a website (for example `google.com`), your browser sends a **request** to the server over HTTP, and the server returns **responses** such as HTML pages, images, or other files.

```text
Browser (client)                        Server
      │                                     │
      │  GET / HTTP/1.1                     │
      │  Host: google.com            ─────► │  route the request
      │                                     │  build the response
      │  ◄─────  HTTP/1.1 200 OK            │
      │          Content-Type: text/html    │
      │          <html> ... </html>         │
```

> [!info] Request / Response is the unit of work
> An HTTP interaction is always **one request → one response**. The client always initiates; the server never pushes a response on its own.

---

**Prev:** [[08 - What is a RESTful API]] · **Next:** [[10 - Characteristics of HTTP]]

#rest-api/http
