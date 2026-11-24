---
title: Token Payload
chapter: 58
section: Security
tags:
  - rest-api
  - aspnet-core
  - jwt
  - security
created: 2026-11-14
---

> [!abstract] Chapter 58 — Security
> What is actually **inside a JWT**, and why the payload is **readable** by anyone.

# 58 — Token Payload

## Structure

A JWT is three Base64Url parts joined by dots:

```text
header.payload.signature
  │        │        │
  │        │        └── HMAC-SHA256(header + "." + payload, secret)
  │        └────────── claims (JSON) — NOT encrypted
  └─────────────────── { "alg": "HS256", "typ": "JWT" }
```

## A decoded payload

```json
{
  "sub": "8f1c2e4a-9b77-4b08-8c39-7a3e2d1f0c11",
  "email": "user@example.com",
  "role": ["Admin", "Editor"],
  "jti": "0c3f7a52-2b1d-4e6a-9d43-5a1e8f0b7c22",
  "iss": "https://localhost:5001",
  "aud": "https://localhost:5001",
  "iat": 1763100000,
  "nbf": 1763100000,
  "exp": 1763100900
}
```

## Registered claims

| Claim | Meaning |
| ----- | ------- |
| `sub` | Subject — the user id |
| `iss` | Issuer |
| `aud` | Audience — who the token is for |
| `exp` | Expiration time |
| `nbf` | Not valid **before** |
| `iat` | Issued **at** |
| `jti` | Unique token id (for revocation) |
| `role` | Application role (ASP.NET Core maps it to `ClaimTypes.Role`) |

## What must NOT go in the payload

> [!danger] The payload is signed, not encrypted
> Anyone holding the token can **Base64Url-decode** it and read every claim. Never put:
> - Passwords or password hashes
> - National ID / credit-card numbers
> - Internal secrets or connection strings
> - Full permission matrices that reveal your internals

## Sizing

| Concern | Guidance |
| ------- | -------- |
| Token size | Keep under ~4 KB — large tokens hit header limits in proxies |
| Role claims | Prefer a few coarse roles over hundreds of fine-grained claims |
| Permissions | Fetch from the server per request, or use a reference token |

> [!tip] Validate `aud` and `iss` too
> A signature check alone is not enough: without `ValidateAudience` and `ValidateIssuer`, a token minted for a **different** application that shares the same key would be accepted.

---

**Prev:** [[57 - Identity Service (Part 3)]] · **Next:** [[85 - Anemic vs Rich Domain Model]]

#rest-api/jwt
