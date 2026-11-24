---
title: HTTP - Revisited
chapter: 37
section: Protocols and HTTP
tags:
  - system-design
  - http
  - protocols
created: 2026-11-15
---

> [!abstract] Chapter 36 — Protocols and HTTP
> A second pass over HTTP, from the direction of the material's **API protocol overview**: an aside on **CMS vs. REST**, the *protocol* framing of HTTP, its **layered** nature over TCP or TLS, and the *"which protocol does each API style use?"* question.

# 37 — HTTP Revisited

## CMS vs. REST

| | Classic CMS API | REST API |
| --- | --------------- | -------- |
| **Access** | often SOAP/XML RPC, session-based | resources + HTTP verbs |
| **State** | server session | stateless |
| **Data shape** | fixed documents | negotiable representations |
| **Caching** | poor | HTTP caching semantics (ETag, `Cache-Control`) |
| **Clients** | server-side pages | web, mobile, services |

> [!info] Why the comparison appears
> SOAP-based CMS endpoints are the classic counter-example to REST: they *do* use HTTP, but only as a **transport for an envelope**, not as an **interface with semantics**.

## HTTP as a protocol, not a transport

> [!quote] Overview
> HTTP is a **protocol** for fetching resources such as HTML documents. It is the foundation of any data exchange on the Web and a **client-server protocol**: requests are initiated by the recipient, usually the Web browser.
>
> A complete document is typically constructed from **resources** — text content, layout instructions, images, videos, scripts. Clients and servers communicate by exchanging **individual messages** (as opposed to a stream of data). The messages sent by the client are called **requests**, and the messages sent by the server as an answer are called **responses**.

> [!important] Designed in the early 1990s, extensible by design
> HTTP is an **application-layer protocol** sent over **TCP**, or over a **TLS-encrypted TCP connection** — though in theory any **reliable transport protocol** could be used. Because it is extensible, it is used not only to fetch hypertext, but also images, videos, and to **post content** to servers (HTML form results) — and to fetch **parts** of documents to update pages on demand.

## `HTTP` + `TLS` explained plainly

| Term | Meaning |
| ---- | ------- |
| **TCP** (Transmission Control Protocol) | the standard way to send data reliably on the internet — it guarantees the data arrives **complete and in order** |
| **TLS-encrypted TCP** | the same TCP, wrapped in a security layer that **encrypts** the information so it cannot be stolen or altered — this is what the `https://` prefix in a site address means |

## Which protocol does each API style use?

> [!question] In which architectural / design style of API is HTTP used?
> The styles listed in the material are **REST, GraphQL, SOAP, gRPC, WebSocket, Webhook, SSE**.

| Style | Uses HTTP? | How |
| ----- | ---------- | --- |
| **SOAP** | **Yes** | usually HTTP (`POST` + an XML body), though it can run over other protocols such as SMTP — it is **not limited to HTTP** |
| **GraphQL** | **Yes** | usually HTTP, though not tied to particular verbs (`GET` or `POST`); the request/response **structure** differs from REST |
| **gRPC** | **Not directly** | it does **not** use HTTP/1.1 — it is built on **HTTP/2** and uses `multiplexing` and `streaming`; messages are sent in a compressed binary format, **Protocol Buffers**, instead of JSON |
| **WebSocket** | **Initially** | it starts with an HTTP **handshake**, then switches to the **WebSocket** protocol — a permanent, bidirectional, full-duplex connection |

> [!tip] The single sentence to remember
> **REST and GraphQL use HTTP *as the interface*; SOAP uses HTTP *as a carrier*; gRPC *replaces* the semantics with HTTP/2 + Protobuf; WebSocket *upgrades away* from HTTP.**

> [!info] Next
> The REST style in full → [[38 - REST and RESTful APIs]].

---

**Index:** [[00 - Index]] · **Prev:** [[36 - What is a Protocol]] · **Next:** [[38 - REST and RESTful APIs]]

#system-design/http
