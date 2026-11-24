---
title: What is a Microservice
chapter: 1
section: Foundations
tags:
  - microservices
  - foundations
  - architecture
created: 2026-11-15
---

> [!abstract] Chapter 01 — Foundations
> A microservice is not a small program: it is an **independently deployable component** with a **bounded scope**, reachable only through **message-based communication**.

# 01 — What is a Microservice

## The core idea

> [!quote] Service call becomes a method call
> In this architecture we turned a **service call** into a **method call** — the remote boundary behaves, from the caller's point of view, like calling a method on an object instead of invoking an endpoint of a foreign application.

> [!quote] Martin Fowler
> An approach to developing a single application as **a suite of small services**, each running in **its own process** and communicating with **lightweight mechanisms** […] built around **business capabilities** and **independently deployable** by **fully automated deployment machinery**.

> [!important] The working definition
> A microservice is an **independently deployable component** of **bounded scope** that supports **interoperability** through **message-based communication**.

## Microservice architecture as a style

> [!info] Architecture style
> Microservice architecture is a style of engineering **highly automated, evolvable** software systems made up of **capability-aligned** microservices.

| Phrase | What it commits you to |
| ------ | ---------------------- |
| **Independently deployable** | One service can ship without redeploying the rest of the system |
| **Bounded scope** | A service owns one coherent slice of the business, not half of three |
| **Message-based communication** | Services talk through contracts (HTTP, gRPC, events) — never through shared memory |
| **Capability-aligned** | The service boundary follows the **business**, not the technical layer |
| **Highly automated** | Deployment, testing and operations must be automated, otherwise the model does not scale |
| **Evolvable** | Each service can change independently, because nothing else compiles against it |

> [!tip] The one-line test
> If you cannot deploy the piece on its own, on a Friday afternoon, without coordinating with another team — it is not a microservice yet, it is a **module in a distributed monolith**.

## Characteristics at a glance

| Aspect | Monolith | Microservice |
| ------ | -------- | ------------ |
| Deployable unit | The whole application | One service |
| Owns its data | Shared database | Database / schema per service |
| Failure containment | One bug can take everything down | Failures are contained (see [[06 - Bulkhead Pattern]]) |
| Team ownership | Shared codebase | Capability-aligned, autonomous teams |
| Communication | In-process method calls | Network contracts, with latency and failure |
| Cost | Simple to start | Needs automation, observability and resilience |

---

**Index:** [[00 - Index]] · **Next:** [[02 - Design Patterns Catalog]]

#microservices/foundations
