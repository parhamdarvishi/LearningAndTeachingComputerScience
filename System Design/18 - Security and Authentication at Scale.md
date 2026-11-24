---
title: Security and Authentication at Scale
chapter: 18
section: Operability and Security
tags:
  - system-design
  - security
  - authentication
  - oauth
created: 2026-11-15
---

> [!abstract] Chapter 18 — Operability and Security
> At scale, security is not a login page — it is **identity**, **delegated authorisation**, **token lifecycle**, **transport security** and **service-to-service trust**, all applied consistently across dozens of services. The syllabus names the core tools: **OAuth**, **JWT** and **API keys**.

# 18 — Security and Authentication at Scale

## Authentication vs. authorisation

| | Authentication | Authorisation |
| --- | -------------- | ------------- |
| **Question** | *Who are you?* | *What may you do?* |
| **Result** | an identity | a decision (allow / deny) |
| **Mechanism** | password, OTP, 2FA, OAuth login, certificate | roles, scopes, policies, ACLs |
| **Failure code** | `401 Unauthorized` | `403 Forbidden` |

## Post-login: how identity travels

| Mechanism | Shape | Best for |
| --------- | ----- | -------- |
| **Session cookie** | opaque id → server-side store | browser, same domain, revocable instantly |
| **JWT (Bearer)** | signed, self-contained claims | stateless APIs, microservices, mobile |
| **API key** | long-lived shared secret | server-to-server, third-party integrations |
| **mTLS** | client certificate | internal service-to-service |
| **OAuth 2.0** | delegated authorisation framework | "log in with…", third-party access |
| **OIDC** | identity layer on OAuth 2.0 | single sign-on, user identity |

## OAuth 2.0 in one picture

```text
 user ──1─► client app ──2─► authorization server ──3─► consent
                 ▲                                        │
                 └────────4── authorization code ─────────┘
 client app ──5─► token endpoint (code + client secret) ──► access token (+ refresh)
 client app ──6─► resource server ──► validate token ──► data
```

| Flow | Use when |
| ---- | -------- |
| **Authorization Code + PKCE** | every user-facing app (web, SPA, mobile) |
| **Client Credentials** | machine-to-machine |
| **Device Code** | TV / CLI without a browser |
| ~~Implicit~~ | deprecated — tokens in the URL |
| ~~Password~~ | legacy — the app collects the password |

## JWT — what to check

> [!important] A JWT is not encrypted
> The payload is **base64**, readable by anyone. It is only **signed**. Never put secrets or personal data inside it.

| Validation step | Why |
| --------------- | --- |
| **Signature** | proves the issuer signed it |
| **`iss`** | expected issuer |
| **`aud`** | intended audience (the *wrong* service must reject it) |
| **`exp` / `nbf`** | validity window, small clock skew |
| **`scope` / `role`** | authorisation decision |
| **Revocation** | JWTs are valid until expiry → keep them **short-lived** + refresh tokens |

> [!warning] The classic mistakes
> - `alg: none` accepted, or the key is taken from the header.
> - Long-lived access tokens (days) with no revocation path.
> - The same symmetric signing key shared with every service.
> - Admin checks done only in the UI.

## Protecting the surface

| Layer | Controls |
| ----- | -------- |
| **Transport** | TLS everywhere, HSTS, no plain HTTP internally |
| **Edge** | WAF, DDoS protection, bot detection, rate limits |
| **Input** | validation, parameterised queries, output encoding |
| **Service** | least-privilege scopes, per-endpoint policy, mTLS |
| **Data** | encryption at rest, field-level encryption, key rotation |
| **Secrets** | a vault, never in code or images, short-lived credentials |
| **Audit** | who did what, when — immutable log |

> [!danger] Internal network ≠ trusted
> Assume breach. Authorise **every** call, even between services, and scope tokens per audience so a compromised service cannot read everything.

> [!info] Next
> What to do when a dependency anyway fails → [[19 - Resiliency Patterns]].

---

**Index:** [[00 - Index]] · **Prev:** [[17 - Observability - Logging, Monitoring, Metrics and Tracing]] · **Next:** [[19 - Resiliency Patterns]]

#system-design/security
