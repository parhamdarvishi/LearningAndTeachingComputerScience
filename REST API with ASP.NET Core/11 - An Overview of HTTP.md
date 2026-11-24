---
title: An Overview of HTTP
chapter: 11
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - http
created: 2026-11-14
---

> [!abstract] Chapter 11 — HTTP
> Where HTTP comes from, what it fetches, and the **client–server message model**.

# 11 — An Overview of HTTP

## What it fetches

> HTTP is a protocol for **fetching resources** such as HTML documents.

It is the foundation of any data exchange on the Web and it is a **client–server protocol**: requests are initiated by the recipient, usually the web browser. A complete document is typically constructed from resources such as text content, layout instructions, images, videos and scripts.

```text
index.html ──► + styles.css
             + app.js
             + logo.png
             + font.woff2
        = one rendered "page" = many HTTP requests
```

## The message model

Clients and servers communicate by exchanging **individual messages** (as opposed to a stream of data).

| Message | Sent by | Name |
| ------- | ------- | ---- |
| The message sent by the client | Client | **Request** |
| The message sent by the server as an answer | Server | **Response** |

## Evolution

> Designed in the early 1990s, HTTP is an **extensible protocol** which has evolved over time.

Because of its extensibility it is used not only to fetch hypertext documents, but also to fetch images and videos, or to **post content to servers** (as with HTML form results). HTTP can also fetch **parts of documents** to update web pages on demand.

> [!tip] "Parts of documents" in practice
> - **Range requests** (`Range: bytes=0-1023`) for resumable downloads and video seeking
> - **AJAX / `fetch`** for updating a section of a page without a full reload

---

**Prev:** [[10 - Characteristics of HTTP]] · **Next:** [[12 - HTTP Transport Layer - TCP and TLS]]

#rest-api/http
