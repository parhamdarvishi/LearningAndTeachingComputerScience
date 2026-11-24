---
title: Half-Open Connections and Dead Connection Detection
chapter: 44
section: Reliability
tags:
  - system-design
  - stability
  - connections
created: 2026-11-15
---

> [!abstract] Chapter 43 — Reliability
> The material's exercise on cracks that propagate has two concrete forms: a **half-open TCP connection** between a system and a firewall, and a **dead connection** at the database level. Both look like "the network is fine" while requests silently hang.

# 44 — Half-Open Connections and DCD

## Exercise

> [!question] Exercise from the material
> 1. Investigate the **half-open connection** problem in TCP communication **between the system and a firewall**.
> 2. Investigate the **Dead Connection Detection (DCD)** scenario **at the database level**.

## Half-open connections

> [!info] What happens
> A connection is **established on both sides**, then one side disappears **without sending a FIN** — a crashed VM, a killed container, a firewall dropping the state table entry, a NAT timeout, a load balancer idle timeout. The remaining side still believes the connection is open and keeps writing into a socket that nobody answers.
>
> The connection is **half-open**: one end thinks it is alive, the other has forgotten it.

```text
   app  ─────────── ESTABLISHED ───────────►  firewall / NAT
     ▲                                             │
     │  keeps sending requests, no reply           │  state entry expired,
     │  (waiting for a timeout that is too long)   │  packet silently dropped
     └─────────────────────────────────────────────┘
```

| Cause | Typical timeout |
| ----- | --------------- |
| Firewall / NAT idle timeout | 5 min – 1 h (often 300 s or 3600 s) |
| Load balancer idle timeout | 60 s (default in many LBs) |
| Keep-alive not enabled | a new connection per request, but stale pooled ones |
| Client-side pool retaining dead sockets | until `connectionTimeout` |

> [!danger] Why it is a *crack*
> A half-open socket does not fail **fast** — it fails **slowly**. Every request waits for the full timeout, the thread pool fills, and the service becomes unavailable while all its metrics look healthy (CPU low, no errors, only latency rising).

## Mitigations

| Layer | Technique |
| ----- | --------- |
| **TCP keep-alive** | `SO_KEEPALIVE` with a short interval; detects a silent peer |
| **Application heartbeat** | a ping/pong on idle pooled connections |
| **Idle timeout below the middlebox** | make the client's idle timeout **shorter** than the firewall/NAT one (e.g. 240 s vs 300 s) so the client closes first |
| **Connection pooling with validation** | validate before use, evict on error |
| **Aggressive request timeouts** | fail fast instead of waiting for TCP |
| **HTTP/2 keep-alive pings** | detects dead streams |

> [!tip] The rule
> **Whoever has the shortest idle timeout should be the one to close the connection.** Prefer that to be *your* client, because you can control what happens next (reconnect, retry) — the firewall will just drop packets.

## Dead Connection Detection (DCD)

> [!info] At the database level
> Databases keep a **server-side session** alive for pool connections. If the client vanishes (network cut, crashed app host), the server holds the session, its locks and its memory — sometimes indefinitely.
>
> **DCD** is the database feature (Oracle's name for it; SQL Server uses similar probes) that **probes idle sessions** and **terminates dead ones**, releasing locks and resources.

| Without DCD | With DCD |
| ----------- | -------- |
| dead sessions hold locks | sessions probed periodically |
| the table stays locked, users block | dead sessions killed, locks released |
| DBAs must kill sessions manually | automatic cleanup |
| the pool grows until `max sessions` | pool stays within limits |

> [!example] The typical incident
> An application host is killed during a deploy. Its 200 pooled connections stay "open" on the database for an hour, holding row locks. Every request on other hosts blocks on those rows. DCD (or `tcp_keepalive` + a validation query) turns a one-hour outage into a one-minute blip.

## Checklist

- [ ] Does every client set a **request timeout** and a **connect timeout**?
- [ ] Is the **connection pool idle timeout shorter** than any middlebox timeout?
- [ ] Is **TCP keep-alive** (or an app heartbeat) enabled on pooled connections?
- [ ] Does the pool **validate** a connection before handing it out?
- [ ] Is **DCD / session cleanup** enabled on the database?
- [ ] Are **stale locks** from dead sessions visible in monitoring?

> [!info] Next
> The patterns that repair the state after such cracks → [[45 - Reconciliation and the Reconciliation Loop]].

---

**Index:** [[00 - Index]] · **Prev:** [[43 - Cracks Propagate]] · **Next:** [[45 - Reconciliation and the Reconciliation Loop]]

#system-design/stability
