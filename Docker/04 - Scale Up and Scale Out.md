---
title: Scale Up and Scale Out
chapter: 4
section: Scaling and Use Cases
tags:
  - docker
  - scaling
  - performance
created: 2026-11-15
---

> [!abstract] Chapter 04 — Scaling and Use Cases
> The two ways to handle more load: **Scale Up** — give *one* node more CPU/RAM — and **Scale Out** — add *more nodes*. Containers make **scale out** cheap, because a container is just a process that can be started again in milliseconds.

# 04 — Scale Up and Scale Out

> [!quote] From the source — the two slides
> - **Scale Up** — a single machine with a bigger size (the picture shows *one* large box).
> - **Scale Out** — several machines of the same size (the picture shows *many* small boxes).

## 🟪 1. The two directions

| | **Scale Up** (vertical) | **Scale Out** (horizontal) |
| --- | --- | --- |
| What you add | CPU, RAM, disk on the **same** machine | more **machines / replicas** |
| Ceiling | the biggest machine money can buy | practically unbounded |
| Cost curve | grows faster than linearly at the top | linear, commodity hardware |
| Single point of failure | **yes** — one box | no — losing a node loses *one* replica |
| Downtime to grow | usually a restart / migration | none — add a replica |
| App requirement | none (works with any app) | app must be **stateless** (or share state externally) |

```text
  Scale Up                            Scale Out
  ┌───────────────┐                   ┌────┐ ┌────┐ ┌────┐ ┌────┐
  │               │                   │ 2c │ │ 2c │ │ 2c │ │ 2c │
  │   32 vCPU     │                   │4 GB│ │4 GB│ │4 GB│ │4 GB│
  │    128 GB     │                   └────┘ └────┘ └────┘ └────┘
  └───────────────┘                      │      │      │      │
                                     ─────┴──────┴──────┴──────┴─────
                                       load balancer / orchestrator
```

## 🟪 2. Why containers make “scale out” the default

> [!info] The mechanics
> Scaling out with containers means **starting more copies of the same image** behind a load balancer. Because the image is immutable and the start-up time is measured in milliseconds, the platform can add or remove replicas automatically (autoscaling).

```bash
docker run -d --name api-1 -p 8081:8080 my-api:1.4.2
docker run -d --name api-2 -p 8082:8080 my-api:1.4.2
docker run -d --name api-3 -p 8083:8080 my-api:1.4.2
```

With Compose this is one flag:

```bash
docker compose up -d --scale api=3
```

With an orchestrator (Kubernetes, Swarm) it is a desired-replica count that the cluster keeps true — see [[10 - Docker Terminology and Taxonomy]].

> [!danger] Scaling out needs statelessness
> If the container writes files locally, replica #2 cannot see what replica #1 wrote. Put the state in a **volume** ([[10 - Docker Terminology and Taxonomy]]) or in an external service (database, Redis, object storage) — otherwise scale out silently corrupts data.

> [!warning] Ports must be unique on the host
> `-p 8080:8080` can only be used **once per host**. Either publish on different host ports (as above) or let an orchestrator route traffic without publishing ports at all.

> [!success] Rule of thumb
> **Design for scale out**, and scale up only when a single process genuinely needs more RAM or CPU (a database, a build job). Containers give you scale out almost for free; they cannot make a monolith stateless for you.

---

**Prev:** [[03 - Brief History of Container Technology]] · **Next:** [[05 - Docker Use Cases]]

#docker/scaling
