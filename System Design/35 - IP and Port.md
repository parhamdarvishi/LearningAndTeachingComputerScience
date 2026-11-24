---
title: IP and Port
chapter: 35
section: Infrastructure
tags:
  - system-design
  - networking
  - ip
created: 2026-11-15
---

> [!abstract] Chapter 34 — Infrastructure
> An **IP address** identifies a machine on a network; a **port** identifies a process on that machine. `IP + port` is the actual endpoint every connection targets — everything else (DNS, domains, load balancers) exists to make that pair human-friendly and highly available.

# 35 — IP and Port

## IPv4 vs. IPv6

| | IPv4 | IPv6 |
| --- | ---- | ---- |
| **Size** | 32-bit, ≈ 4.3 billion addresses (exhausted) | 128-bit, effectively unlimited |
| **Notation** | `203.0.113.10` | `2001:db8::1` |
| **NAT** | common workaround for scarcity | not needed in principle |
| **Design impact** | NAT complicates peer-to-peer and client identity | cleaner end-to-end addressing |

## Public, private and shared addresses

| Type | Example | Where it is used |
| ---- | ------- | ---------------- |
| **Public** | `203.0.113.10` | reachable from the internet |
| **Private** | `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16` | inside a VPC / LAN, behind NAT |
| **Loopback** | `127.0.0.1` | the machine itself |
| **Shared / anycast** | one IP announced from many PoPs | CDNs, DNS roots |

## Ports

| Range | Use |
| ----- | --- |
| `0 – 1023` | well-known: 80 HTTP, 443 HTTPS, 22 SSH, 53 DNS, 25 SMTP, 5432 PostgreSQL, 6379 Redis |
| `1024 – 49151` | registered application ports |
| `49152 – 65535` | ephemeral — the client side of a connection |

```text
   client 203.0.113.50:51822  ────────►  server 198.51.100.20:443
          └─ ephemeral ─┘                        └─ service ─┘
```

> [!warning] Exposing a database port
> A database reachable on `5432` from the internet is found by scanners **within minutes**. Keep data stores in private subnets, allow only the application subnet, and require TLS + strong auth even internally.

> [!info] Why this matters in a design review
> “It works on my machine” is usually an **address/port** problem: the service binds `localhost`, the container exposes the wrong port, or the health check hits a private address. Naming the exact `0.0.0.0:8080` in the diagram prevents half of all deployment incidents.

> [!info] Next
> The protocol that makes sense of those addresses → [[36 - What is a Protocol]].

---

**Index:** [[00 - Index]] · **Prev:** [[34 - Domain and Subdomain]] · **Next:** [[36 - What is a Protocol]]

#system-design/infrastructure
