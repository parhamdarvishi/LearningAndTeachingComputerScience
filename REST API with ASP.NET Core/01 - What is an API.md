---
title: What is an API?
chapter: 1
section: Fundamentals
tags:
  - rest-api
  - aspnet-core
  - fundamentals
  - api
created: 2026-11-14
---

> [!abstract] Chapter 01 — Fundamentals
> **What an API is**, why it exists, and where the term "contract" comes from.

# 01 — What is an API?

`API` stands for **Application Programming Interface**, and in Persian it is usually translated as *application programming interface*.

## Definition

An API is a **set of rules and guidelines** through which software applications — or different components of the same program — communicate with each other.

> [!quote] The core idea
> Just as the full name suggests, the job of an API is to **connect two different objects or entities** to each other.

Sometimes an API is described as **a contract between the information provider and the information consumer**.

## Why is it a "contract"?

| Party | Responsibility |
| ----- | -------------- |
| **Provider** (server / service) | Promises to expose a defined set of operations with a fixed request/response shape |
| **Consumer** (client / app) | Promises to call those operations using exactly the agreed rules |

> [!tip] Mental model
> Think of a restaurant menu. The kitchen (provider) decides what is available and in which form; the customer (consumer) only orders from the menu. Neither side needs to know how the other one works internally.

## Key characteristics

- **Abstraction** — the consumer never needs to know *how* the provider implements the operation.
- **Stability** — as long as the contract does not change, either side can be rewritten freely.
- **Reusability** — one API can be consumed by a web app, a mobile app, and another service at the same time.

---

**Index:** [[00 - Index]] · **Next:** [[02 - API Protocols and Styles (Part 1)]]

#rest-api/fundamentals
