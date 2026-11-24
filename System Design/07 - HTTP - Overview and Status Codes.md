---
title: HTTP - Overview and Status Codes
chapter: 7
section: Protocols and HTTP
tags:
  - system-design
  - http
  - protocols
created: 2026-11-15
---

> [!abstract] Chapter 7 — Protocols and HTTP
> **HTTP** is the *network protocol for exchanging data between clients and servers*. It is **stateless**, **connectionless** and **independent of the media** — and it is the foundation of any data exchange on the web. This chapter collects the characteristics, the request/response shape, the status-code classes and the header classes.

# 7 — HTTP Overview and Status Codes

## What HTTP is

> [!quote] Definition
> The **HyperText Transfer Protocol (HTTP)** is a network protocol for exchanging data between **clients** and **servers**.
>
> HTTP is a **protocol** for fetching resources such as HTML documents. It is the **foundation of any data exchange on the Web**, and it is a **client-server protocol**: requests are initiated by the recipient, usually the Web browser.

## Why HTTP exists — its main use

- It is the **basis of the web world**: every time you open a website (for example `google.com`), your browser sends an **HTTP request** to the server.
- The server returns **responses**: HTML pages, images, or other files.
- A complete document is typically assembled from **many resources** — text, layout instructions, images, videos, scripts.

## The three characteristics

| Characteristic | Meaning |
| -------------- | ------- |
| **It is stateless** | After sending a request and receiving the response, **neither the client nor the server retains any information** about that exchange. |
| **It is connectionless** | An HTTP connection is open between client and server; once the response is received the connection is **closed**, and the connection is **not permanent**. |
| **It is media-independent** | The server can transmit **any media**, as long as client and server **agree** on the content type (see headers). |

> [!warning] “Stateless” is not “session-less”
> Statelessness means **the protocol** keeps no memory. Sessions, carts and logins exist because we **add** state on top: cookies, tokens, server-side session stores or sticky routing. That added layer is where most scaling problems start.

## A request and a response

```text
      CLIENT                                                   SERVER
        │  1.  Verb + URI + Parameters + Headers                 │
        │ ──────────────────────────────────────────────────────► │
        │                                                        │
        │  2.  Status Code + payload (optional) + Headers        │
        │ ◄────────────────────────────────────────────────────── │
        ▼                                                        ▼
   browser or another application
```

| Part | Examples |
| ---- | -------- |
| **Verb** | `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS` |
| **URI** | `/orders/42?expand=items` |
| **Parameters** | path, query, body |
| **Headers** | `Accept`, `Authorization`, `Content-Type`, `Cache-Control` |
| **Status code** | `200`, `201`, `304`, `404`, `429`, `503` |

## The status classes

> [!info] Five classes
> - **1xx** — purely **informational**.
> - **2xx** — the server **received and processed** the request successfully.
> - **3xx** — the server has **redirected**: the resource is not at the address indicated, and the request will be redirected there automatically.
> - **4xx** — the request (**client-side**) is malformed and/or the client probably made an **input error**. **4xx errors the client can fix.**
> - **5xx** — the request was **not completed due to a server error**.

| Code | Meaning | Design note |
| :--: | ------- | ----------- |
| `200` | OK | the normal happy path |
| `201` | Created | return a `Location` header |
| `204` | No Content | successful, empty body |
| `301` / `308` | Moved permanently | cacheable redirect; `308` keeps the method |
| `304` | Not modified | the cache answered, not the origin |
| `400` / `422` | Bad request / unprocessable | validation failures |
| `401` / `403` | Unauthorised / forbidden | *who are you* vs. *I know you, still no* |
| `404` | Not found | do not leak whether a private resource exists |
| `409` | Conflict | concurrent update / duplicate |
| `429` | Too many requests | pair with `Retry-After` |
| `500` / `502` / `503` / `504` | Server errors | `503` + `Retry-After` for sheds, `504` for gateway timeouts |

> [!tip] Reading a status code in an interview
> `4xx` = **the caller should change the request**. `5xx` = **the caller can retry (with backoff) or you must fix the service**. That single sentence decides your retry policy, your alerting and your SLA metric.

## Request headers

Like HTTP status codes, request headers are divided into **five** classes:

| Class | Purpose |
| ----- | ------- |
| **Control headers** | Direct the request processing (`Cache-Control`, `Expect`) |
| **Conditional headers** | Make the request conditional (`If-None-Match`, `If-Modified-Since`) |
| **Content negotiation headers** | Tell the server what the client can handle (`Accept`, `Accept-Language`, `Accept-Encoding`) |
| **Authentication credentials headers** | Carry identity (`Authorization`, `Cookie`) |
| **Request context headers** | Describe the client/context (`From`, `User-Agent`, `Referer`, `Host`) |

## Response headers

There are **four** response header classes:

| Class | Purpose |
| ----- | ------- |
| **Control data headers** | Caching and revalidation instructions (`Cache-Control`, `Expires`, `Age`) |
| **Validator header fields** | Let the client validate a cached copy (`ETag`, `Last-Modified`) |
| **Authentication challenges headers** | Ask the client to authenticate (`WWW-Authenticate`, `Proxy-Authenticate`) |
| **Response context headers** | Metadata about the response and the server (`Server`, `Vary`, `Location`) |

> [!info] Next
> The **styles** that sit on top of HTTP — REST, GraphQL, gRPC, WebSockets and the rest → [[08 - Overview of API Styles]].
>
> The protocol-concept pass is repeated later, after the infrastructure chapters → [[36 - What is a Protocol]].

---

**Index:** [[00 - Index]] · **Prev:** [[06 - What is a Protocol]] · **Next:** [[08 - Overview of API Styles]]

#system-design/http
