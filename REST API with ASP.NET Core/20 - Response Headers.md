---
title: Response Headers
chapter: 20
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - http
  - headers
created: 2026-11-14
---

> [!abstract] Chapter 20 — HTTP
> There are **four response header classes** — the mirror image of the request side.

# 20 — Response Headers

## The four classes

| # | Class | Purpose | Examples |
| :-: | ----- | ------- | -------- |
| 1 | **Control Data headers** | Control the response/caching behaviour | `Cache-Control`, `Expires`, `Age`, `Retry-After` |
| 2 | **Validator header fields** | Let the client validate its cached copy | `ETag`, `Last-Modified`, `Vary` |
| 3 | **Authentication Challenges headers** | Tell the client how to authenticate | `WWW-Authenticate`, `Proxy-Authenticate` |
| 4 | **Response Context headers** | Describe the response/server context | `Server`, `Location`, `Content-Type`, `Set-Cookie` |

## Practical example

```http
HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8
Cache-Control: private, max-age=60
ETag: "33a64df551425fcc"
Last-Modified: Fri, 14 Nov 2026 10:20:30 GMT
Vary: Accept-Encoding
Server: Kestrel

{ "id": 42, "name": "Keyboard" }
```

## Request ↔ Response pairs

| Request header | Response header | Purpose |
| -------------- | --------------- | ------- |
| `If-None-Match` | `ETag` | Content-based validation |
| `If-Modified-Since` | `Last-Modified` | Time-based validation |
| `Accept` | `Content-Type` | Content negotiation |
| *(none)* | `WWW-Authenticate` | Challenge after a `401` |

> [!info] `Vary` is frequently forgotten
> `Vary: Accept-Encoding` tells caches that the response differs between gzip and non-gzip clients. Without it, a proxy may serve the wrong representation.

---

**Prev:** [[19 - Request Headers]] · **Next:** [[21 - ASP.NET Core Overview]]

#rest-api/http/headers
