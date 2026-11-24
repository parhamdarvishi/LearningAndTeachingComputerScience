---
title: CORS
chapter: 43
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - security
  - cors
created: 2026-11-14
---

> [!abstract] Chapter 43 — ASP.NET Core
> A security mechanism that determines **which domains may access your API**.

# 43 — CORS

## Definition

> A security mechanism that determines **which domains can access your API**.

## The response headers

| Header | Controls |
| ------ | -------- |
| `Access-Control-Allow-Origin` | Allowed **origins** (domains) |
| `Access-Control-Allow-Methods` | Allowed **HTTP methods** |
| `Access-Control-Allow-Headers` | Allowed **request headers** |
| `Access-Control-Allow-Credentials` | Permission to **send cookies / credentials** |

## Configuration in ASP.NET Core

```csharp
// 1. Register a policy
builder.Services.AddCors(options =>
{
    options.AddPolicy("Frontend", policy =>
        policy.WithOrigins("https://app.example.com")
              .WithMethods("GET", "POST", "PUT", "DELETE")
              .WithHeaders("Content-Type", "Authorization")
              .AllowCredentials());
});

// 2. Add to the pipeline — AFTER UseRouting, BEFORE UseAuthorization
app.UseCors("Frontend");
```

## Preflight flow

```text
Browser ──► OPTIONS /api/products
            Origin: https://app.example.com
            Access-Control-Request-Method: PUT
            Access-Control-Request-Headers: authorization, content-type
Server  ──► 204 No Content
            Access-Control-Allow-Origin: https://app.example.com
            Access-Control-Allow-Methods: GET, POST, PUT, DELETE
            Access-Control-Allow-Headers: authorization, content-type
            Access-Control-Allow-Credentials: true
Browser ──► (now) PUT /api/products
```

> [!danger] Never use `AllowAnyOrigin()` together with `AllowCredentials()`
> Browsers **reject** the combination, and ASP.NET Core throws `InvalidOperationException`. With credentials you must list explicit origins.

> [!warning] CORS is a browser feature, not server security
> CORS does **not** protect your API from `curl`, Postman, or a server-side caller. Authenticate and authorize every endpoint — see [[51 - Identity Service (Part 1)]].

---

**Prev:** [[42 - Before You Start a Project]] · **Next:** [[45 - Run, Use, Map in Middlewares]]

#rest-api/security
