---
title: What is a Server
chapter: 32
section: Infrastructure
tags:
  - system-design
  - server
  - infrastructure
created: 2026-11-15
---

> [!abstract] Chapter 31 — Infrastructure
> A **server** is any system that provides services, resources or data to clients over a network. The six roles the material lists — **web, application, database, file, mail, proxy** — are the recurring boxes of every architecture diagram.

# 32 — What is a Server

> [!quote] Definition
> A **server** in software and computing is a system (either **hardware**, **software**, or both) that provides **services**, **resources**, or **data** to other systems — called **clients** — over a network.

## The six types

| Server | Serves | Scaling unit | Failure symptom |
| ------ | ------ | ------------ | --------------- |
| **Web server** | web pages (HTML, CSS, JS) | replicas behind an LB | blank page, 502 |
| **Application server** | business logic and APIs | replicas behind an LB, stateless | 5xx, timeouts |
| **Database server** | structured data | vertical, then replicas, then shards | slow queries, failover |
| **File server** | stored and shared files | object storage, CDN | broken uploads/downloads |
| **Mail server** | sending / receiving email | queue + provider | notifications never arrive |
| **Proxy server** | intermediary: filters or redirects traffic | horizontally, anycast | everything is slow |

## Server roles in one topology

```text
  clients ──► proxy / LB ──► web server ──► application server ──► database server
                                                  │
                                                  ├──► file server (blobs)
                                                  └──► mail server (via queue)
```

> [!tip] Stateless where possible
> Web, application and proxy servers should be **stateless** so you can add or kill any instance at any time. State belongs in the **database**, the **cache** or the **object store** — never in a process's memory if you plan to scale.

## Serverless, in contrast

| | Server | Serverless |
| --- | ------ | ---------- |
| **You manage** | OS, runtime, scaling | code only |
| **Billing** | per hour of capacity | per request and duration |
| **Cold start** | none | yes |
| **Best for** | steady load, long-running work | spiky, event-driven glue |

> [!info] Next
> The system that turns names into addresses → [[33 - DNS]].

---

**Index:** [[00 - Index]] · **Prev:** [[31 - Top 30 System Design Concepts]] · **Next:** [[33 - DNS]]

#system-design/infrastructure
