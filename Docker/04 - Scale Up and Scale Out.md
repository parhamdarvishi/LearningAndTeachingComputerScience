---
title: Scale Up and Scale Out
chapter: 4
section: Scaling and Use Cases
tags:
  - docker
  - scaling
  - performance
created: 2026-12-18
---

> [!abstract] Chapter 04 — Scaling and Use Cases
> The two ways to handle more load: **Scale Up** — give *one* node more CPU/RAM — and **Scale Out** — add *more nodes*. Containers make **scale out** cheap, because a container is just a process that can be started again in milliseconds.

# 04 — Scale Up and Scale Out

> [!quote] Verbatim — from the source, the two slides
> - **Scale Up** — a single machine with a bigger size (the picture shows *one* large box).
> - **Scale Out** — several machines of the same size (the picture shows *many* small boxes).

> [!tip] One sentence
> **Scale up** = a *bigger* box. **Scale out** = *more* boxes. Containers turn the second one into a one-line command, because a replica is only **another copy of the same image**.

## 🟪 1. The two directions

| | **Scale Up** (vertical) | **Scale Out** (horizontal) |
| --- | --- | --- |
| What you add | CPU, RAM, disk on the **same** machine | more **machines / replicas** |
| Ceiling | the biggest machine money can buy | practically unbounded |
| Cost curve | grows faster than linearly at the top | linear, commodity hardware |
| Single point of failure | **yes** — one box | no — losing a node loses *one* replica |
| Downtime to grow | usually a restart / migration | none — add a replica |
| App requirement | none (works with any app) | app must be **stateless** (or share state externally) |
| Who does it | you (a bigger VM, a bigger plan) | a load balancer + an orchestrator |
| Undo it | hard — move back down is a migration | trivial — scale the replica count back down |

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

> [!warning] Both directions have a tax
> **Scale up** hits a *hard ceiling* (there is a biggest instance) and needs a **restart** to change size. **Scale out** hits a *software ceiling*: every piece of state that lives in the process — a local file, an in-memory session, an in-memory cache — breaks the moment a second replica exists.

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

> [!example] The same image, three times — what actually differs
> The three `docker run` lines above start **identical** containers from **one** image (`my-api:1.4.2`). The only differences are the **container name** and the **host port** — everything inside is the same:
>
> | | `api-1` | `api-2` | `api-3` |
> | --- | --- | --- | --- |
> | Image | `my-api:1.4.2` | `my-api:1.4.2` | `my-api:1.4.2` |
> | Host port | `8081` | `8082` | `8083` |
> | Container port | `8080` | `8080` | `8080` |
> | Filesystem | read-only image layer | read-only image layer | read-only image layer |
> | Writables | **each its own** — not shared | **each its own** — not shared | **each its own** — not shared |
>
> That last row is the whole story: by default **the three containers do not share a disk**.

> [!danger] Scaling out needs statelessness
> If the container writes files locally, replica #2 cannot see what replica #1 wrote. Put the state in a **volume** ([[10 - Docker Terminology and Taxonomy]]) or in an external service (database, Redis, object storage) — otherwise scale out silently corrupts data.

> [!example] Sticky sessions — why “it works on replica 1” is not enough
> Suppose the API keeps the logged-in user **in memory** (e.g. a `static Dictionary`). The load balancer sends the login to `api-1` and the next request to `api-2`:
>
> ```text
>   user logs in  ──►  api-1   (session stored in api-1's RAM)
>   next request  ──►  api-2   (api-2 has no session → 401 / logged out)
> ```
>
> The fix is **not** “make the load balancer sticky”. Sticky sessions just buy you a *broken node* (its sessions die with it) and an uneven load. Move the state out instead: a **Redis** / database-backed session store, or a signed **JWT** that the client carries. The same rule holds for **uploads**, **cache** and **background jobs**: if two replicas could disagree, the state does not belong inside the container.

> [!warning] Ports must be unique on the host
> `-p 8080:8080` can only be used **once per host**. Either publish on different host ports (as above) or let an orchestrator route traffic without publishing ports at all.
>
> ```bash
> # ❌ the second command fails: host port 8080 is already taken
> docker run -d --name api-1 -p 8080:8080 my-api:1.4.2
> docker run -d --name api-2 -p 8080:8080 my-api:1.4.2   # Bind for 0.0.0.0:8080 failed: port is already allocated
> ```
>
> In Kubernetes nothing is published on the host at all: every Pod gets its own IP and a **Service** load-balances across the Pods (`kubectl scale deployment/api --replicas=3`).

## 🟪 3. The scaling loop — how replicas are added

```text
        ┌─────────────────────────────────────────────────────┐
        │                                                     │
        ▼                                                     │
   metric  ──►  compare with  ──►  desired =  ──►  start / stop  ──┘
 (cpu, rps)     target            ceil(...)        replicas
        ▲
        └── every single container is only "on" once it reports
            ready (readiness probe) and gets traffic
```

> [!info] Three signals an orchestrator looks at
> | Signal | What it means | Typical use |
> | ------ | ------------- | ----------- |
> | **CPU / memory** | is the replica busy allocating? | scale on CPU above 70 % |
> | **Requests per second** | how much traffic each replica sees | queue depth, HTTP rate |
> | **Latency / p99** | users are waiting | user-facing SLO |
>
> Adding replicas only helps if the bottleneck is **per-replica**. If the *database* is the bottleneck, more API replicas just put more load on the same database — see [[05 - Docker Use Cases]] for the same lesson told through server consolidation.

> [!tip] Readiness ≠ liveness
> **Liveness** asks «is the process alive?» — a dead container is restarted. **Readiness** asks «is it ready to take traffic?» — a container that is still loading its cache is *alive* but must **not** get requests. During a scale-out the load balancer waits for **readiness**, so the first request is not a 503.

## 🟪 4. What scaling out *does* and *does not* fix

| Problem | Scale up | Scale out | Why |
| ------- | :------: | :-------: | --- |
| One heavy request needs more memory | ✅ | ⚠️ | one process can only use its own box; the request still lands on **one** replica |
| More concurrent users | ✅ | ✅ | both add throughput; scale out does it without downtime |
| A node dies | ❌ | ✅ | there is another replica behind the load balancer |
| Slow database query | ❌ | ❌ | more replicas means *more* queries on the same database |
| Local file written by one container | ❌ | ❌ | replica #2 cannot see replica #1's disk (unless a **volume** or external store is used) |

> [!success] Rule of thumb
> **Design for scale out**, and scale up only when a single process genuinely needs more RAM or CPU (a database, a build job). Containers give you scale out almost for free; they cannot make a monolith stateless for you.

> [!note] Scaling is not only `docker run`
> The same pattern appears at every layer: **Compose** (`--scale`) on one host, **Kubernetes** (`replicas:` in a Deployment) across a cluster, and a **managed platform** (App Service, Cloud Run, ECS) where you only set a number. In all three the unit is the same — **an immutable image + a replica count** ([[10 - Docker Terminology and Taxonomy]]).

---

**Prev:** [[03 - Brief History of Container Technology]] · **Index:** [[00 - Index]] · **Next:** [[05 - Docker Use Cases]]

#docker/scaling
