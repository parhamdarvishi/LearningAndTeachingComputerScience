---
title: System Context Diagram
chapter: 9
section: Diagrams
tags:
  - c4-model
  - diagrams
  - context-diagram
  - level-1
created: 2026-11-15
---

> [!abstract] Chapter 9 — Diagrams
> The **four diagram types** (system context, container, component, code), and in detail the **system context diagram** — the zoomed-out view that shows **people and software systems**, and none of the technology.

# 9 — System Context Diagram

## The four diagram types

> [!quote] The list, verbatim
> - ● **System context** diagram
> - ● **Container** diagram
> - ● **Component** diagram
> - ● **Code** diagram

| Level | Diagram | Shows | Shows nothing about |
| :---: | ------- | ----- | ------------------- |
| **1** | System context | People + your system + external systems | Containers, technology, protocols |
| **2** | Container | Applications and data stores | Clustering, load balancing, replication |
| **3** | Component | Groupings of functionality inside one container | Packaging, deployment |
| **4** | Code | Classes, interfaces, enums, functions | Anything above the code |

> [!tip] The one rule of diagram selection
> **One diagram = one level = one audience.** If a reader has to ask "is this a server or a box on a whiteboard?", you have mixed two levels.

## System context diagram

> [!quote] Verbatim
> Detail isn't important here as this is your **zoomed out view** showing a big picture of the **system landscape**.
>
> The **focus should be on people (actors, roles, personas, etc) and software systems** rather than technologies, protocols and other low-level details. It's the sort of diagram that you could show to **non-technical people**.

## What belongs on it

| Belongs | Does not belong |
| ------- | --------------- |
| **People** — actors, roles, personas | Servers, ports, queues |
| **Your software system** — one box | Databases, caches |
| **Other software systems** it depends on | Protocols and technologies |
| A one-line purpose per box | Deployment topology |

## Example landscape — internet banking system

```text
                     ┌──────────────────────┐
                     │  Personal Banking    │
                     │  Customer            │
                     │  [Person]            │
                     └──────────┬───────────┘
                                │ views account balances,
                                │ makes payments
                                ▼
 ┌───────────────────────────────────────────────────────────────┐
 │                 Internet Banking System                       │
 │  [Software System]                                            │
 │  Allows customers to view their accounts and make payments    │
 └───────┬───────────────────────────────────────┬───────────────┘
         │ sends e-mail                          │ gets account data
         │                                       │ and makes payments
         ▼                                       ▼
 ┌──────────────────────┐            ┌──────────────────────────┐
 │  E-mail System       │            │  Mainframe Banking       │
 │  [Software System]   │            │  System                  │
 │  Sends e-mails       │            │  [Software System]       │
 └──────────────────────┘            │  Core banking            │
                                     └──────────────────────────┘
```

> [!info] Reading the example
> The original figure of the material is a container diagram of the same system rather than a pure context diagram: it shows the **Personal Banking Customer**, the **Single-Page Application**, the **Mobile App**, the **E-mail System**, the **Mainframe Banking System** and the **Internet Banking System** itself, with the relationships *"makes API calls to"*, *"sends e-mails"*, *"gets account data and makes payments"* and *"provides internet banking"*. Note the labels are **business phrases, not technology** — that is the whole point of level 1.

> [!warning] No technology on the context diagram
> If the box says "ASP.NET Core 8", it is no longer a context diagram. The context diagram is the one drawing you can hand to a **product owner, an auditor or a new joiner** — keep it jargon-free.

> [!example] Questions a context diagram answers
> * Who are the users of this system?
> * Which external systems will the integration team have to talk to?
> * Where does the data ultimately come from and go to?
> * What is our blast radius if a dependency is down?

> [!info] Next
> The three remaining diagram types, and their gotchas → [[10 - Container, Component and Code Diagrams]].

---

**Prev:** [[08 - Code]] · **Index:** [[00 - Index]] · **Next:** [[10 - Container, Component and Code Diagrams]]

#c4-model/diagrams
