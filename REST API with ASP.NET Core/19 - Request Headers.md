---
title: Request Headers
chapter: 19
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - http
  - headers
created: 2026-11-14
---

> [!abstract] Chapter 19 — HTTP
> Like HTTP status codes, request headers are divided into **five classes**.

# 19 — Request Headers

## The five classes

| # | Class | Purpose | Examples |
| :-: | ----- | ------- | -------- |
| 1 | **Controls headers** | Direct the behaviour of the request | `Cache-Control`, `Expect`, `Host` |
| 2 | **Conditional headers** | Make the request conditional on a validator | `If-Match`, `If-None-Match`, `If-Modified-Since` |
| 3 | **Content Negotiation headers** | Negotiate the representation | `Accept`, `Accept-Language`, `Accept-Encoding` |
| 4 | **Authentication credentials headers** | Prove identity | `Authorization`, `Cookie` |
| 5 | **Request context headers** | Describe the client/context | `User-Agent`, `Referer`, `From` |

## Practical examples

```http
GET /api/products HTTP/1.1
Host: localhost:5001
Accept: application/json
Accept-Language: en-US
Accept-Encoding: gzip, br
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
If-None-Match: "33a64df551425fcc"
Cache-Control: no-cache
User-Agent: MyClient/1.0
```

> [!tip] Reading a request like a checklist
> 1. *Who am I?* → `Authorization`
> 2. *What do I want back?* → `Accept*`
> 3. *Is my copy still valid?* → `If-None-Match`
> 4. *How should the request be handled?* → `Cache-Control`, `Expect`

> [!info] Relationship to the response
> Conditional request headers are answered by **validator header fields** in the response (`ETag`, `Last-Modified`) — see [[20 - Response Headers]].

---

**Prev:** [[18 - HTTP Status Code Classes]] · **Next:** [[20 - Response Headers]]

#rest-api/http/headers
