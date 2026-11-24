---
title: Build Anything with a Unified Platform
chapter: 2
section: Introduction & Platform
tags:
  - dotnet-aspire
  - platform
  - dotnet-9
created: 2026-11-15
---

> [!abstract] Chapter 02 — Introduction & Platform
> **One platform** for cloud, web, desktop, mobile, gaming, IoT and AI — and what **.NET 9** already ships for observability, resiliency, scalability and manageability.

# 02 — Build Anything with a Unified Platform

## 🟪 The platform picture

```text
                    ┌──────────────────────── .NET ────────────────────────┐
                    │  Cloud   Web   Desktop   Mobile   Gaming   IoT   AI  │
                    └──────────────────────────┬───────────────────────────┘
                                               │
        + Windows   + Linux   + macOS          + NuGet   + GitHub
                                               │
   Visual Studio · Visual Studio Code · CLI    Integrations, tools, library vendors
                 Tools                          Operating system           Ecosystem
```

| Layer | What it gives you |
| ----- | ----------------- |
| **Platform** | one runtime + one SDK for every app type |
| **Tools** | Visual Studio, VS Code and the .NET CLI |
| **Operating system** | Windows, Linux, macOS |
| **Ecosystem** | NuGet, GitHub, integrations, tool and library vendors |

> [!info] Why this slide leads the deck
> Aspire is not a new platform — it is a **stack on top of the platform you already have**. Everything here still applies; Aspire only adds the *distributed app* layer.

## 🟪 .NET 9 Includes

> [!quote] From the deck
> **Observability** — Built in metrics with dimensions (increased density), DI integration for metrics, better logging support, enrichment, redaction, testing fakes for logging & metrics.
> **Resiliency** — New **Polly** based **AOT** resiliency packages.
> **Scalability** — **SignalR** stateful reconnect, performance improvements (faster, object serialization), **Chiseled Ubuntu** images.
> **Manageability** — Certificate auto-rotation support in **Kestrel**.

| Need | .NET 9 feature |
| ---- | -------------- |
| Observability | metrics with dimensions, DI integration, enrichment, **redaction**, test fakes |
| Resiliency | Polly-based, **AOT-friendly** resilience packages |
| Scalability | SignalR **stateful reconnect**, faster object serialization, **Chiseled Ubuntu** |
| Manageability | **Kestrel** certificate auto-rotation |

> [!tip] Read the pillars as a checklist
> Aspire’s **Smart Defaults** (chapter 3) are exactly these four pillars turned into code you get for free. When you read chapter 07 you will recognise `AddOpenTelemetry`, `AddStandardResilienceHandler` and `AddDefaultHealthChecks` here.

> [!warning] Still not easy
> Even with all of this in the box, wiring it into *every* project by hand is repetitive and error prone — which is the segue into the next slide, **“It’s Still Not Easy”**.

---

**Prev:** [[01 - What is .NET Aspire]] · **Next:** [[03 - Quick Start]]

#dotnet-aspire/platform
