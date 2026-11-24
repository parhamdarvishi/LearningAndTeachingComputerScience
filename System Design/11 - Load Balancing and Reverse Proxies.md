---
title: Load Balancing and Reverse Proxies
chapter: 11
section: Building Blocks
tags:
  - system-design
  - load-balancer
  - proxy
created: 2026-11-15
---

> [!abstract] Chapter 11 — Building Blocks
> A **load balancer** spreads requests across many servers; a **reverse proxy** stands in front of the servers as their single public face. In practice one piece of software (nginx, Envoy, HAProxy, a cloud LB) does both. This chapter keeps the algorithms, the health-check model and the proxy vocabulary.

# 11 — Load Balancing and Reverse Proxies

## Forward vs. reverse proxy

```text
FORWARD PROXY (on behalf of the client)      REVERSE PROXY (on behalf of the servers)
                                             
  client ─► proxy ─► internet ─► server        client ─► proxy ─┬─► server A
            ▲                                                    ├─► server B
      the client hides                                       └─► server C
      itself from the server                                the servers hide
                                                            behind one address
```

| | Forward proxy | Reverse proxy |
| --- | ------------- | ------------- |
| **Represents** | the client | the servers |
| **Typical use** | anonymity, egress filtering, corporate gateway | TLS termination, routing, caching, rate limiting, WAF |
| **Client knows it** | yes (configured) | usually no |

## What the load balancer is for

> [!info] Five jobs
> - **Distribution** — no single server takes the whole traffic.
> - **Health checking** — stop sending requests to dead nodes.
> - **TLS termination** — decrypt once at the edge, not on every app server.
> - **Session handling** — sticky sessions *or*, better, stateless services.
> - **Zero-downtime deploys** — drain a node, upgrade it, put it back.

## Algorithms

| Algorithm | Behaviour | Best for |
| --------- | --------- | -------- |
| **Round robin** | one by one, in order | homogeneous servers, short requests |
| **Weighted round robin** | proportional to weight | mixed hardware sizes |
| **Least connections** | to the node with fewest active requests | long-lived or variable requests |
| **Least response time** | to the fastest node | latency-sensitive APIs |
| **IP hash** | same client → same node | cheap stickiness (fragile behind NAT) |
| **Consistent hashing** | key → stable node, minimal reshuffle | cache shards, stateful routing |

## Layer 4 vs. Layer 7

| | **L4 (TCP)** | **L7 (HTTP)** |
| --- | ------------ | ------------- |
| **Sees** | IP + port | method, path, headers, cookies |
| **Can** | forward fast, preserve the connection | route by path/host/header, rewrite, cache, rate limit |
| **Cost** | very low | higher (parses the request) |
| **Example** | network LB, `iptables`, HAProxy TCP mode | nginx, Envoy, API gateway |

> [!tip] The common production shape
> **L4 load balancer at the edge → L7 reverse proxy / API gateway → services.** The L4 hop is cheap and fault-tolerant; the L7 hop does the smart routing.

## Health checks and failure handling

> [!warning] Health checks lie
> A **shallow** check ("is the port open?") keeps sending traffic to a process that has lost its database connection. Use a **deep** check that verifies the critical dependencies, plus **passive** signal from real request failures — and remove a node from the pool automatically.

| Setting | Meaning |
| ------- | ------- |
| `interval` / `timeout` | how often to probe, how long to wait |
| `threshold` | consecutive failures before removal |
| `drain` / `graceful shutdown` | finish in-flight requests before removal |

> [!info] Next
> The asynchronous half of the building blocks → [[12 - Message Queues and Event-Driven Systems]].

---

**Index:** [[00 - Index]] · **Prev:** [[10 - Caching - Redis, Memcached, When and Why]] · **Next:** [[12 - Message Queues and Event-Driven Systems]]

#system-design/building-blocks
