---
title: HTTP Status Code Classes
chapter: 18
section: HTTP
tags:
  - rest-api
  - aspnet-core
  - http
  - status-codes
created: 2026-11-14
---

> [!abstract] Chapter 18 — HTTP
> In a REST API the status code is part of the **contract**. Learn the five classes before the individual codes.

# 18 — HTTP Status Code Classes

| Class | Meaning | Colour cue |
| :---: | ------- | :--------- |
| **1xx** | They are purely **informational** | ℹ️ |
| **2xx** | The server received and processed the request **successfully** | ✅ |
| **3xx** | The server has gone through a **redirection** — the resource is not at the indicated address, but the request will be redirected there automatically | ↪️ |
| **4xx** | The request (**client-side**) is malformed and/or the client (the end user) probably made an input error. **Errors the client can fix** | ⚠️ |
| **5xx** | The request on the server has **not been completed due to an error** | ❌ |

## The most useful codes

| Code | Name | When to return it |
| :--: | ---- | ----------------- |
| `200` | OK | Success with a body |
| `201` | Created | `POST` created a resource (send `Location`) |
| `204` | No Content | Success without a body (`PUT`/`PATCH`/`DELETE`) |
| `301` | Moved Permanently | The URI changed permanently |
| `304` | Not Modified | Cache validation succeeded |
| `400` | Bad Request | Malformed syntax / validation failure |
| `401` | Unauthorized | Missing or invalid credentials |
| `403` | Forbidden | Authenticated, but not allowed |
| `404` | Not Found | Resource does not exist |
| `409` | Conflict | State conflict (duplicate, concurrency) |
| `422` | Unprocessable Entity | Semantically invalid payload |
| `429` | Too Many Requests | Rate limit exceeded |
| `500` | Internal Server Error | Unhandled server-side failure |
| `503` | Service Unavailable | Overloaded / dependency down |

> [!warning] The `4xx`/`5xx` boundary is a design decision
> A validation error caused by user input is **`4xx`** — never `500`. If the client can fix it, it is a client error.

---

**Prev:** [[17 - Difference Between URI and URL]] · **Next:** [[19 - Request Headers]]

#rest-api/http/status-codes
