---
title: HTTPS, TLS and HSTS
chapter: 73
section: Security
tags:
  - rest-api
  - aspnet-core
  - security
  - tls
  - https
created: 2026-11-14
---

> [!abstract] Chapter 73 — Security
> Transport security for an API: **redirect to HTTPS**, **enforce TLS**, and **pin it with HSTS**.

# 73 — HTTPS, TLS, HSTS

## The three layers

| Layer | What it does | ASP.NET Core API |
| ----- | ------------ | ---------------- |
| **HTTPS** | HTTP over TLS | `app.UseHttpsRedirection()` |
| **TLS** | Encrypts + authenticates the connection | Certificate binding (Kestrel / proxy) |
| **HSTS** | Tells browsers to *only* use HTTPS for this host | `app.UseHsts()` |

## Typical configuration

```csharp
var app = builder.Build();

if (!app.Environment.IsDevelopment())
{
    app.UseHsts();                 // 1. Strict-Transport-Security header
}

app.UseHttpsRedirection();         // 2. redirect http→https

app.UseRouting();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
```

```csharp
builder.Services.AddHsts(options =>
{
    options.MaxAge = TimeSpan.FromDays(365);
    options.IncludeSubDomains = true;
    options.Preload = true;
});
```

## The response header

```http
Strict-Transport-Security: max-age=31536000; includeSubDomains; preload
```

| Directive | Effect |
| --------- | ------ |
| `max-age` | How long the browser remembers to force HTTPS |
| `includeSubDomains` | Applies to every subdomain |
| `preload` | Allows inclusion in browser preload lists |

> [!danger] HSTS is hard to undo
> Once a browser sees `max-age=31536000`, it will refuse plain HTTP to that host for a **year** — even if you remove the header. Test in Development first, and start with a short `max-age`.

> [!warning] HSTS only applies to HTTPS responses
> Browsers **ignore** `Strict-Transport-Security` sent over plain HTTP. And never enable it in Development: `https://localhost` becomes permanently pinned and your local cert errors get much harder to clear.

> [!tip] Behind a reverse proxy
> Terminate TLS at Nginx/IIS/Azure Front Door and forward `X-Forwarded-Proto`. Then configure `ForwardedHeaders` so `UseHttpsRedirection()` does not cause a redirect loop.

---

**Prev:** [[72 - Prometheus]] · **Next:** [[76 - SSL vs TLS (Part 1)]] · **Related:** [[12 - HTTP Transport Layer - TCP and TLS]]

#rest-api/security
