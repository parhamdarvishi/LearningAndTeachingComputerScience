---
title: API Gateways
chapter: 50
section: API and Integration
tags:
  - system-design
  - api-gateway
  - microservices
created: 2026-11-15
---

> [!abstract] Chapter 49 — API and Integration
> An **API gateway** is the **single entry point** for all client traffic: it authenticates, rate-limits, routes, transforms and observes. It removes a dozen cross-cutting concerns from every service — at the price of being on the critical path of everything.

# 50 — API Gateways

## What it does

```text
   web ─┐
 mobile├──► API GATEWAY ──┬──► orders service
 devices┘   │  auth        ├──► users service
            │  rate limit   ├──► payments service
            │  routing      └──► legacy SOAP adapter
            │  caching
            │  metrics/tracing
            └──► (all requests, one place)
```

| Responsibility | Detail |
| -------------- | ------ |
| **Authentication** | validate JWT / API key / mTLS once |
| **Authorisation** | coarse scope checks before routing |
| **Rate limiting & quotas** | per key, per plan, per IP |
| **Routing** | path / host / header based |
| **Transformation** | protocol bridging (REST ↔ gRPC), header injection |
| **Response aggregation** | combine several services into one response |
| **Observability** | one place for access logs, metrics, traces |
| **Protection** | payload limits, schema validation, WAF integration |

## Gateway vs. reverse proxy vs. load balancer

| | **Load balancer** | **Reverse proxy** | **API gateway** |
| --- | ----------------- | ----------------- | --------------- |
| **Layer** | L4 / L7 | L7 | L7 + API semantics |
| **Knows** | connections | paths, hosts | APIs, keys, quotas, schemas |
| **Typical job** | spread traffic | TLS, route, cache | auth, quota, transform, aggregate |

> [!warning] The gateway as a single point of failure — and of coupling
> Everything passes through it, so it must be **horizontally scaled, health-checked and stateless**. And resist turning it into an orchestration engine: business logic in the gateway becomes invisible logic that nobody tests.

## The BFF pattern

> [!info] Backend for Frontend
> Instead of one generic gateway, give each client type its own thin backend (`web-bff`, `mobile-bff`) that calls internal services and shapes the response for that screen.
>
> - **Fewer round trips** for chatty mobile clients.
> - **Client-specific payloads** (small for mobile, rich for web).
> - **Independent evolution** of the API per client.
>
> Cost: more deployments and a place where UI requirements leak into the backend.

## Checklist

- [ ] Is the gateway **stateless** and horizontally scaled?
- [ ] Are **timeouts and retries** configured (and bounded)?
- [ ] Is **rate limiting** enforced here, not only in services?
- [ ] Are **access logs** correlated with trace ids?
- [ ] Is there a **health check** that reflects real upstream health?
- [ ] Is there a **limit** on request size and body depth?
- [ ] Can a bad upstream be **circuit-broken** at the edge?

> [!info] Next
> The property that makes retries safe → [[51 - Idempotency]].

---

**Index:** [[00 - Index]] · **Prev:** [[49 - Blob Storage]] · **Next:** [[51 - Idempotency]]

#system-design/api
