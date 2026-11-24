---
title: What is REST
chapter: 7
section: REST Fundamentals
tags:
  - rest-api
  - aspnet-core
  - rest
created: 2026-11-14
---

> [!abstract] Chapter 07 — REST Fundamentals
> What **REST** actually is — and, more importantly, what it is **not**.

# 07 — What is REST!

## Definition

> REST is an **architectural concept of data representation**.

The word **REST** is short for **Representational State Transfer** — literally *transferring the state of a representation*.

> [!important] REST is not a protocol and not a standard
> REST is a **set of architectural constraints**. It cannot be described as a protocol or a standard. API designers may apply REST through many different approaches.

## The constraints behind the style

| Constraint | Meaning |
| ---------- | ------- |
| **Client–Server** | Separate the UI concerns from the data storage concerns |
| **Stateless** | Each request carries everything needed to understand it |
| **Cacheable** | Responses must declare whether they can be cached |
| **Uniform Interface** | Resources are identified by URIs and manipulated through representations |
| **Layered System** | Intermediaries (proxies, gateways) are invisible to the client |
| **Code on Demand** *(optional)* | Servers may send executable code to clients |

## REST vs RESTful API

`REST API` — also known as **RESTful API** — is an API that **conforms to the REST architectural style**, allowing you to communicate with RESTful web services.

> [!tip] Practical reading
> In day-to-day work, "RESTful" mostly means: **nouns in the URL, verbs from HTTP, status codes for outcomes, JSON for representation**.

---

**Prev:** [[06 - API Use Cases (Part 3)]] · **Next:** [[08 - What is a RESTful API]]

#rest-api/rest
