---
title: CDNs and Edge Computing
chapter: 15
section: Scale
tags:
  - system-design
  - cdn
  - edge
created: 2026-11-15
---

> [!abstract] Chapter 15 — Scale
> Speed of light is a design constraint. A **CDN** puts a cache of your content in hundreds of locations so the *last mile* is short; **edge computing** goes further and runs **code** there. Together they cut latency, absorb traffic and reduce the load and cost of the origin.

# 15 — CDNs and Edge Computing

## The latency problem

```text
   user (Tehran) ───► origin (Frankfurt)       ~ 90-120 ms per round trip
   user (Tehran) ───► edge (Tehran / Dubai)    ~ 5-20 ms per round trip
```

A page that makes 20 round trips is not *20 × the latency of one* — it is **seconds**. Moving the bytes closer is cheaper than optimising the code.

## What a CDN does

> [!info] Core jobs
> - **Caching** — store responses at the edge and serve them without touching the origin.
> - **TLS termination** — handshake close to the user.
> - **Routing** — anycast / DNS steering to the nearest healthy PoP.
> - **Offload** — 80–95 % of static traffic never reaches the origin.
> - **Protection** — absorb DDoS and bot traffic at the edge.

| Content type | Cacheable? | Typical TTL |
| ------------ | ---------- | ----------- |
| Images, CSS, JS (hashed filenames) | yes | months, `immutable` |
| Fonts, video segments | yes | long |
| HTML shell | yes, carefully | short + revalidate (`ETag`) |
| Personalised API responses | no (or private) | `Cache-Control: private, no-store` |

## Cache keys and invalidation

| Concept | Meaning |
| ------- | ------- |
| **Cache key** | what identifies a cached object (host + path + selected query + `Vary` headers) |
| **`Vary`** | which request headers split the cache (e.g. `Accept-Encoding`) |
| **Purge / invalidation** | remove an object before TTL expires |
| **Versioned filenames** | `app.3f9c1a.js` — the cheapest invalidation: never overwrite, always rename |

> [!tip] Invalidate by *naming*, not by purging
> A purge is a global operation with propagation delay. A content-hashed filename makes the old object irrelevant immediately, and the CDN keeps serving it to long-lived browser caches.

## Edge computing

> [!info] Definition
> Running **application logic** on the CDN's edge nodes instead of only caching bytes: auth checks, redirects, A/B routing, personalisation, image resizing, rate limiting, geo logic.

| Capability | Where it runs | Latency |
| ---------- | ------------- | ------- |
| Static cache hit | edge PoP | ~5–20 ms |
| Edge function | edge PoP | ~10–50 ms |
| Regional service | one region | ~50–100 ms |
| Origin | single location | ~100–300 ms |

> [!warning] Edge is not a database
> Edge functions have **no shared state**, short execution limits and no cheap transactional storage. Use them for **decisions on the request**, not for the system of record.

## Design checklist

- [ ] Is the content **static** or **personalised**? (Decides the TTL.)
- [ ] Are asset URLs **content-hashed**?
- [ ] Is `Cache-Control` explicit on every route (including `no-store` where needed)?
- [ ] Do we serve **stale content while revalidating** (`stale-while-revalidate`) on origin trouble?
- [ ] Is the origin protected against a **cache miss storm**?
- [ ] Is there a **purge strategy** for urgent fixes?

> [!info] Next
> Protecting the system from too much traffic → [[16 - Rate Limiting, Throttling and Traffic Spikes]].

---

**Index:** [[00 - Index]] · **Prev:** [[14 - Distributed Systems Challenges]] · **Next:** [[16 - Rate Limiting, Throttling and Traffic Spikes]]

#system-design/scale
