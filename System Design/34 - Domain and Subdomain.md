---
title: Domain and Subdomain
chapter: 34
section: Infrastructure
tags:
  - system-design
  - dns
  - domain
created: 2026-11-15
---

> [!abstract] Chapter 33 — Infrastructure
> A **domain** is a human-readable name you rent; a **subdomain** is a name below it that you control. Domains matter in design because they define **cookie scope**, **TLS certificates**, **CORS boundaries** and **routing**.

# 34 — Domain and Subdomain

```text
                     .com                     ← TLD
                       │
                   example                  ← registered domain (second level)
                  ┌────┴──────────────┐
              api.example        app.example     ← subdomains
                  │                    │
             v2.api.example      admin.app.example   ← deeper subdomains
```

| Term | Meaning |
| ---- | ------- |
| **TLD** | top-level domain (`.com`, `.ir`, `.io`) |
| **Registered domain** | `example.com` — what you buy |
| **Subdomain** | `api.example.com`, `staging.example.com` — free, unlimited |
| **Host** | the leftmost label resolved by DNS |
| **Origin** | `scheme + host + port` — the security boundary of the browser |

## Why the shape of your domains is an architecture decision

| Decision | Consequence |
| -------- | ----------- |
| `api.example.com` vs. `example.com/api` | **different origin** → CORS pre-flights, separate cookies, simpler isolation |
| `app.example.com` (subdomain per tenant) | per-tenant TLS and cookies, tenant isolation at the edge |
| wildcard certificate `*.example.com` | one cert for all subdomains; any subdomain can use it |
| cookie `Domain=.example.com` | **shared** across subdomains — convenient, and a security risk |
| cookie host-only on `app.example.com` | not sent to `api.example.com` — safer, needs an auth handshake |

> [!danger] Cookies and subdomains
> A cookie with `Domain=.example.com` is sent to **every** subdomain. One compromised or customer-controlled subdomain (e.g. a marketing CMS) can then steal the session. Keep sensitive cookies **host-only** and on an `HttpOnly; Secure; SameSite` basis.

> [!tip] Environment naming
> Use `api.example.com` / `api.staging.example.com` rather than `api-staging.example.com`: cookies and certificates follow the label structure, and matching cert patterns stay simple.

> [!info] Next
> Names resolve to addresses — and addresses have ports → [[35 - IP and Port]].

---

**Index:** [[00 - Index]] · **Prev:** [[33 - DNS]] · **Next:** [[35 - IP and Port]]

#system-design/infrastructure
