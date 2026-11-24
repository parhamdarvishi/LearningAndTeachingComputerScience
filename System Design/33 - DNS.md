---
title: DNS
chapter: 33
section: Infrastructure
tags:
  - system-design
  - dns
  - networking
created: 2026-11-15
---

> [!abstract] Chapter 32 — Infrastructure
> **DNS** turns a name into an address. It is the first network hop of every request, the cheapest global load-balancing tool you have, and — when it fails — the most total outage you can experience.

# 33 — DNS

## The resolution path

```text
 browser cache ─► OS cache ─► resolver (ISP / 1.1.1.1)
                                    │
                                    ├─► root servers        "ask .com"
                                    ├─► TLD servers (.com)  "ask ns1.example.com"
                                    └─► authoritative NS   "A = 203.0.113.10"
                        ◄── answer cached for the TTL ──┘
```

| Record | Meaning |
| ------ | ------- |
| `A` | name → IPv4 |
| `AAAA` | name → IPv6 |
| `CNAME` | alias to another name |
| `MX` | mail exchangers |
| `TXT` | verification, SPF, DKIM |
| `NS` | the authoritative name servers |
| `SRV` | service + port discovery |

## DNS as a design lever

> [!info] What you can do with DNS
> - **Geo-routing** — route the user to the nearest region / PoP.
> - **Failover** — move the name to a standby region when health checks fail.
> - **Blue/green & canary** — weight the name towards a new environment.
> - **Anycast** — one IP announced from many locations (how CDNs work).

> [!warning] DNS is not a fast failover mechanism
> Clients and resolvers **cache** the answer for the **TTL**. A 24-hour TTL means up to 24 hours of clients going to a dead IP. For fast failover: **short TTL (30–60 s) + a load balancer that fails over inside the region**.

> [!danger] DNS is a single point of total failure
> If the name does not resolve, *nothing* in your architecture is reachable — no CDN, no LB, no API. Use **multiple name servers**, DNS provider redundancy and pre-warmed caches.

> [!tip] TTL is a trade-off
> Long TTL = fewer lookups, faster, but slow to change. Short TTL = agile, but more resolver load. Most systems use a long TTL for static hosts and a short TTL for the entry point that may need to move.

> [!info] Next
> The vocabulary every DNS answer rests on → [[34 - Domain and Subdomain]].

---

**Index:** [[00 - Index]] · **Prev:** [[32 - What is a Server]] · **Next:** [[34 - Domain and Subdomain]]

#system-design/infrastructure
