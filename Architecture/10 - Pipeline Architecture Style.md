---
title: Pipeline Architecture Style
chapter: 10
section: Core Architectural Styles
tags:
  - architecture
  - architecture-style
  - pipeline
  - pipes-and-filters
created: 2026-11-15
---

> [!abstract] Chapter 10 — Core Architectural Styles
> The **pipeline architecture** — also known as **pipes and filters** — is one of the fundamental styles. **Pipes** move data unidirectionally from one filter to the next; **filters** are small, independent, usually stateless units that each perform **one task**.

# 10 — Pipeline Architecture Style

## The style

> [!important] Definition
> One of the fundamental styles, also known as the **pipes and filters** architecture.

```text
  Producer ──► │ Transformer │ ──► │ Tester │ ──► │ Transform │ ──► Consumer
     │             │                   │                │              ▲
     └──── pipe ───┴───── pipe ────────┴──── pipe ──────┴── pipe ─────┘
             (unidirectional, point-to-point, one filter = one task)
```

## Pipes

> [!info] Pipes
> Pipes form the **communication channel between filters**. Each pipe is typically **unidirectional** and **point-to-point** (rather than broadcast) for performance reasons, accepting input from one source and always directing output to another.
>
> The payload carried on the pipes may be **any data format**, but architects favour **smaller amounts of data** to enable high performance.

| Property | Value | Why |
| -------- | ----- | --- |
| Direction | Unidirectional | Simple reasoning, no loops |
| Fan-out | Point-to-point | Predictable performance |
| Payload | Any format, kept small | Throughput |

## Filters

> [!info] Filters
> Filters are **self-contained**, **independent** from other filters, and generally **stateless**. Filters should perform **one task only**. **Composite tasks** should be handled by a **sequence of filters** rather than a single one.

## Filter roles

| # | Role | Job |
| :-: | ---- | --- |
| 1 | **Producer** | Starts the flow (a request, a file, an event). |
| 2 | **Transformer** | Converts / enriches / maps the payload. |
| 3 | **Tester** | Validates and routes (pass, reject, branch). |
| 4 | **Consumer** | Terminates the flow (stores, displays, sends). |

> [!tip] The filter test
> *Can I delete this filter and still have a valid pipeline?* If a filter does two things, split it — that is the whole style in one sentence.

> [!example] Where you already see it
> HTTP middleware, compiler stages (tokenise → parse → optimise → emit), ETL and log-processing jobs, image / media conversion.

> [!warning] What the style makes hard
> **Error handling and retries** across a long chain, and **end-to-end observability**: when one filter silently drops a record, the pipeline keeps flowing. Add explicit *tester* filters and per-pipe tracing.

> [!info] Next
> The monolithic style built for product variants → [[11 - Microkernel Architecture Style]].

---

**Prev:** [[09 - Layered Architecture Style]] · **Index:** [[00 - Index]] · **Next:** [[11 - Microkernel Architecture Style]]

#architecture/styles
