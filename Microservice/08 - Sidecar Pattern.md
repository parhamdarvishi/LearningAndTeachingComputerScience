---
title: Sidecar Pattern
chapter: 8
section: Resilience Patterns
tags:
  - microservices
  - resilience
  - patterns
created: 2026-11-15
---

> [!abstract] Chapter 08 — Resilience Patterns
> Put the **cross-cutting concerns** in a second container next to your service, so the service itself contains only business code.

# 08 — Sidecar Pattern

## The idea

> [!info] Sidecar
> Deploy a **helper process or container alongside** each service instance — in the same pod / host / deployment unit — that handles a cross-cutting concern such as logging, proxying, TLS, tracing or configuration. The service talks to it over `localhost`; the rest of the system talks to the pair.

```text
   ┌──────────────── Kubernetes pod ────────────────┐
   │  ┌──────────────┐        ┌──────────────────┐  │
   │  │  Application │◄──────►│     Sidecar      │◄─┼── network / traffic
   │  │  container   │ localhost│ (proxy, log,    │  │
   │  │  (business)  │        │  metrics, TLS)   │  │
   │  └──────────────┘        └──────────────────┘  │
   └────────────────────────────────────────────────┘
        both share the pod's network namespace and lifecycle
```

## What a sidecar is used for

| Concern | Why a sidecar suits it |
| ------- | ---------------------- |
| **Service mesh / proxy** | mTLS, retries, timeouts and traffic splitting without changing application code |
| **Log shipping** | Collect the container's log files and forward them (see [[12 - Web API Service Concerns]]) |
| **Metrics & tracing** | Export telemetry in the platform's format, whatever the language |
| **Configuration refresh** | Pull config and secrets and expose them locally |
| **Security** | Terminate TLS, rotate certificates, enforce policy |

> [!quote] Reference
> Microsoft Learn — *Sidecar pattern*: `https://learn.microsoft.com/en-us/azure/architecture/patterns/sidecar`

## Trade-offs

| You gain | You pay |
| -------- | ------- |
| **Language-agnostic** — one implementation serves services written in any stack | Extra container per instance: **more memory and CPU** at the same replica count |
| **No business-code churn** — concerns are lifted out of the service | **One more thing to operate, patch and monitor** |
| **Uniform behaviour** — every service gets the same logging, TLS, retries | **Localhost assumed** — sidecars that capture traffic need correct network / iptables setup |
| **Independent evolution** — upgrade the sidecar without redeploying the app | **Failure coupling** — a broken sidecar can break a healthy application container |

> [!warning] Sidecar vs library
> A sidecar is not automatically better than a NuGet package. Choose a sidecar when you need **heterogeneous stacks**, **platform-level policy** or **per-instance proxying**; choose a library when the concern is cheap, in-process and you want a single deployable.

> [!tip] The close relatives
> - **Ambassador** — the sidecar proxies *outbound* calls to the outside world.
> - **Adapter** — the sidecar normalises the *interface* the application exposes.
> - **Sidecar** — the concern is generic enough to sit beside the service.

---

**Prev:** [[07 - Circuit Breaker]] · **Index:** [[00 - Index]] · **Next:** [[09 - System Stability Factors]]

#microservices/resilience
