---
title: Filter vs Middleware
chapter: 32
section: Controllers
tags:
  - rest-api
  - aspnet-core
  - filters
  - middleware
created: 2026-11-14
---

> [!abstract] Chapter 32 — Controllers
> Both wrap the request. The difference is **how far into ASP.NET Core you need to be**.

# 32 — Filter vs Middleware

## Comparison

| Concern | Middleware | Filter |
| ------- | ---------- | ------ |
| Registration | `app.Use...()` — every request | `options.Filters` / attributes — MVC endpoints |
| Has `HttpContext`? | ✅ | ✅ |
| Knows the action / route values? | ❌ (mostly) | ✅ `ActionExecutingContext` |
| Reaches non-MVC endpoints? | ✅ (minimal APIs, static files, Swagger) | ❌ |
| Runs before routing? | ✅ | ❌ |
| Caching, correlation ids, global errors | ✅ Best fit | — |
| Model validation, action logging, per-endpoint policy | — | ✅ Best fit |

## Diagram

```text
Request
  │
  ├─ MIDDLEWARE A (e.g. exception handling, correlation id, rate limiting)
  │   ├─ MIDDLEWARE B (e.g. routing)
  │   │   ├─ MIDDLEWARE C (authentication / authorization)
  │   │   │   ├─ FILTERS (authorization → resource → action → result)
  │   │   │   │     └─ ACTION METHOD
  │   │   │   └─ ...
  │   │   └─ ...
  │   └─ ...
  └─ Response
```

> [!tip] Decision guide
> - Need the **route/action metadata** or the **model state**? → **Filter**
> - Need to affect **everything** including 404s from routing and static files? → **Middleware**
> - Need **both**? Set the middleware first, then the filter.

---

**Prev:** [[31 - Filter Order]] · **Next:** [[33 - Attributes Recap]] · **See also:** [[35 - Middleware]]

#rest-api/filters
