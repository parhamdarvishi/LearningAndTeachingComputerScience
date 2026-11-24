---
title: Microservices
chapter: 28
section: Microservices
tags:
  - architecture
  - microservices
  - martin-fowler
created: 2026-11-15
---

> [!abstract] Chapter 28 — Microservices
> In microservices a **service call** replaces a **method call**. A microservice is an **independently deployable component of bounded scope** that supports interoperability through **message-based communication**; the architecture is a style of engineering **highly automated, evolvable** software systems made of **capability-aligned** services.

# 28 — Microservices

## Service call instead of method call

> [!important] The shift
> In this architecture we turned a **method call** into a **service call**.

```text
   Monolith                          Microservices
   ────────                          ─────────────
   order.Place()       ──►           POST /orders  (or OrderPlaced event)
   in-process, instant               over the network, may fail, may be slow
```

That single sentence is also the source of every microservice problem in this material — latency, partial failure, data consistency:

## The definitions

> [!quote] Martin Fowler
> An approach to developing a single application as a **suite of small services**, each running in its **own process** and communicating with **lightweight mechanisms** […] built around **business capabilities** and **independently deployable** by fully automated deployment machinery.

> [!quote] The second definition
> A microservice is an **independently deployable component of bounded scope** that supports **interoperability through message-based communication**. Microservice architecture is a style of engineering **highly automated, evolvable** software systems made up of **capability-aligned** microservices.

| Phrase | Concrete consequence |
| ------ | -------------------- |
| *suite of small services* | Many deployables, not one |
| *own process* | Failure isolation — and network boundaries |
| *lightweight mechanisms* | HTTP/REST, gRPC, messaging → **[[00 - Index\|ASP.net Core gRPC]]** |
| *business capabilities* | Aligned with the domain, not with layers |
| *independently deployable* | CI/CD pipeline per service |
| *fully automated deployment* | Automation is a **precondition**, not a bonus |
| *evolvable* | You can change one service without a big-bang release |

> [!warning] What you are buying
> Microservices buy **independent deployability and scale**, and charge you a **distributed system**: network latency, partial failure, eventual consistency, observability and operations. See [[16 - Laws of Software Architecture]].

> [!info] Next
> The prerequisites before writing the first service → [[29 - Up and Running Steps]].

---

**Prev:** [[27 - CQRS and MediatR]] · **Index:** [[00 - Index]] · **Next:** [[29 - Up and Running Steps]]

#architecture/microservices
