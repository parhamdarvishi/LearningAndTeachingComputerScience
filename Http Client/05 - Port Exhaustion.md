---
title: Port Exhaustion
chapter: 5
section: Lifetime and DNS
tags:
  - http-client
  - port-exhaustion
  - time-wait
  - ephemeral-ports
  - sockets
created: 2026-11-15
---

> [!abstract] Chapter 05 — Lifetime and DNS
> **What causes port exhaustion:** an application that **creates too many outbound TCP connections in a short period** — typically by creating many short-lived `HttpClient` instances — burns one local **ephemeral port** per connection, and the ports stay unavailable in **`TIME_WAIT`** long after the client is disposed.

# 05 — Port Exhaustion

> [!quote] From the source
> *"If your application creates too many outbound TCP connections in a short period (e.g., by creating many short-lived HttpClient instances), each connection consumes a local ephemeral port."*
> *"Even after the connection is closed, the port may remain unavailable for a short while (in TIME_WAIT state) to ensure all delayed packets are handled."*
> *"If the application exhausts all available ephemeral ports, it cannot open new TCP connections until some ports become free again."*

## The mechanism, step by step

```text
   short-lived clients, 1 s of traffic
   ───────────────────────────────────
   new HttpClient() ──► TCP connect ──► local port 50001 ──► api.example.com:443
   using …          ──► close        ──► 50001 = TIME_WAIT  (still reserved!)
   new HttpClient() ──► TCP connect ──► local port 50002 ──► local  50002 = TIME_WAIT
   new HttpClient() ──► TCP connect ──► local port 50003 ──► local  50003 = TIME_WAIT
   …                                ──► local port 5000N ──► ⛔ no free port
```

| Concept | Meaning |
| ------- | ------- |
| **Ephemeral port** *(dynamic port)* | A short-lived local port the OS hands out for outbound connections. The range is limited — on Windows it is configurable with `netsh int ipv4 show dynamicport tcp` |
| **`TIME_WAIT`** | The state a closed socket stays in so late or duplicated packets cannot be mistaken for a new connection. Typically ~2× the maximum segment lifetime |
| **4-tuple** | A connection is `(srcIP, srcPort, dstIP, dstPort)`. To the **same** destination you need a **distinct source port** for every concurrent/lingering connection |

> [!danger] Why it hits servers and not laptops
> A laptop makes a handful of calls per minute. A server handling thousands of requests per second — each spawning a client — asks for thousands of ports per second while old ones are still in `TIME_WAIT`. The burst of exceptions usually appears as:
> `System.Net.Sockets.SocketException: Only one usage of each socket address (protocol/network address/port) is normally permitted` or `An attempt was made to access a socket in a way forbidden by its access permissions`.

## The fix: one pool, many requests

```text
   pooled handler (factory or static + PooledConnectionLifetime)
   ─────────────────────────────────────────────────────────────
   1 pool ──► connection A (port 50001) ──┬─ request 1
                                          ├─ request 2      (keep-alive reuse)
                                          └─ request 3
              connection B (port 50002) ──  request 4        (only when A is busy)
```

| Approach | Connections per 1 000 requests | Ports in `TIME_WAIT` |
| -------- | ------------------------------ | -------------------- |
| `new HttpClient()` per call | up to 1 000 | up to 1 000 |
| shared / pooled client | a handful (bounded by concurrency) | a handful |

## Practical rules

> [!important] Do
> - Use `IHttpClientFactory` or a single `static` `HttpClient` with `PooledConnectionLifetime` — see [[04 - Long-lived vs Short-lived HttpClient]].
> - Keep `Timeout` short enough that a hung call does not pin a connection forever.
> - Pass `CancellationToken` so abandoned requests release their connection.

> [!warning] Don't
> - Do not "fix" it by creating a client per request in a `using` block — that **is** the cause.
> - Do not disable `TIME_WAIT` by fiddling with OS knobs in production; fix the client lifetime instead.
> - Do not set `MaxConnectionsPerServer` to a huge number: it raises concurrency, it does not remove port pressure on the client side when calls are abandoned.

> [!info] Symptom → cause cheat sheet
> | Symptom | Likely cause |
> | ------- | ------------ |
> | `SocketException` under load, fine in dev | short-lived clients · port exhaustion |
> | Latency to a healthy service drifts after a DNS change | long-lived client **without** `PooledConnectionLifetime` |
> | `HttpClient` disposed → later calls fail | client stored in a field and disposed by DI |
> | Random `InvalidOperationException` on headers | mutating `DefaultRequestHeaders` on a shared client |

---

**Prev:** [[04 - Long-lived vs Short-lived HttpClient]] · **Index:** [[00 - Index]] · **Next:** [[06 - Which Approach to Use]]

#http-client/lifetime
