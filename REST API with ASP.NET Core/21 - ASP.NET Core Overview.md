---
title: ASP.NET Core Overview
chapter: 21
section: ASP.NET Core
tags:
  - rest-api
  - aspnet-core
  - aspnet-core
created: 2026-11-14
---

> [!abstract] Chapter 21 — ASP.NET Core
> What ASP.NET Core is and **where it can be hosted** — the platform for everything that follows.

# 21 — ASP.NET Core

## Definition

> **ASP.NET Core** is a cross-platform, high-performance, open-source framework for building modern, cloud-enabled, Internet-connected apps.

| Property | Meaning |
| -------- | ------- |
| **Cross-platform** | Runs on Windows, Linux and macOS |
| **High-performance** | Ships with **Kestrel**, one of the fastest web servers available |
| **Open-source** | Developed in the open on GitHub |
| **Cloud-enabled** | Container-friendly, configuration-driven, health-check aware |
| **Internet-connected** | Designed for APIs, real-time, gRPC and background services |

## Hosting options

> Ability to host on the following:

| Server | Notes |
| ------ | ----- |
| **Kestrel** | The default, cross-platform web server |
| **IIS** | Windows, usually together with Kestrel |
| **HTTP.sys** | Windows-only server |
| **Nginx** | Linux reverse proxy in front of Kestrel |
| **Apache** | Linux reverse proxy in front of Kestrel |
| **Docker** | Container image host — the most common deployment target |

```text
Internet ──► Nginx / Apache ──► Kestrel ──► ASP.NET Core app
Internet ──► IIS (reverse proxy) ──► Kestrel ──► ASP.NET Core app
Internet ──► Docker container (Kestrel) ──► ASP.NET Core app
```

> [!tip] Rule of thumb
> In production, put a **reverse proxy** (Nginx, Apache, IIS) in front of **Kestrel** for TLS termination, compression and rate limiting.

---

**Prev:** [[20 - Response Headers]] · **Next:** [[22 - ASP.NET Core Contents]]

#rest-api/aspnet-core
