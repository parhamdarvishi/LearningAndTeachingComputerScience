---
title: Batch Processing vs Stream Processing
chapter: 47
section: Data
tags:
  - system-design
  - data
  - batch
  - streaming
created: 2026-11-15
---

> [!abstract] Chapter 46 — Data
> Data never stops flowing, but **how** we process it makes all the difference. **Batch** processing collects data in chunks and processes it on a schedule; **stream** processing handles events continuously in real time. One buys **accuracy over time**, the other buys **immediate insight**.

# 47 — Batch vs. Stream Processing

> [!quote] The framing from the material
> Data never stops flowing, but how we process it makes all the difference. When building data systems, two main approaches emerge: **batch processing** and **stream processing**. Both have their place, depending on whether you need **accuracy over time** or **immediate insights**.
>
> - **Batch processing:** collects data in chunks and processes it at **scheduled intervals** — great for **reports and historical analysis**.
> - **Stream processing:** processes events **continuously in real time** — powering **dashboards, alerts and recommendations**.
>
> **Batch = high-volume, historical accuracy.**
> **Stream = low-latency, real-time action.**

## Side by side

| | **Batch** | **Stream** |
| --- | --------- | ---------- |
| **Trigger** | schedule / size threshold | each event, continuously |
| **Latency** | minutes to hours | milliseconds to seconds |
| **Volume** | very high per job | high but per-event |
| **State** | whole dataset available | only a window |
| **Reprocessing** | trivial — rerun the job | needs a retained log |
| **Cost model** | cheap per record, spiky | always-on |
| **Typical stack** | Spark, SQL, warehouse, cron | Kafka + Flink / Spark Streaming / KSQL |
| **Best for** | invoices, reconciliation, reports, ML training | fraud, alerts, live dashboards, pricing |

## The shape of each pipeline

```text
BATCH
  store ──► job (every night) ──► aggregate ──► warehouse ──► report

STREAM
  events ──► broker ──► stream processor (window, join, aggregate) ──► sink
                                   │
                                   └──► alert / live dashboard
```

## Choosing

> [!tip] Decision rules
> - Does someone need the answer **before the event stops being relevant**? → **stream**.
> - Does the answer have to be **exactly right** and reconcilable? → **batch** (or both).
> - Is the volume so large that per-record cost matters? → **batch** first.
> - Do you need the same metric **twice** (live and historical)? → **stream to a store, batch for the truth**, and reconcile.

> [!warning] The dual-pipeline divergence
> The most common production bug: the live dashboard computes revenue one way and the nightly report another, so the numbers **never match**. Keep one definition of the metric, or explicitly reconcile the two paths — see [[45 - Reconciliation and the Reconciliation Loop]].

## Windows in stream processing

| Window | Meaning | Use |
| ------ | ------- | --- |
| **Tumbling** | fixed, non-overlapping (per minute) | simple metrics |
| **Sliding** | fixed length, overlapping | "last 5 min, every 1 min" |
| **Session** | grouped by activity gaps | user sessions |
| **Watermark** | how long to wait for late events | correctness vs. latency |

> [!info] Next
> The special store built for a new kind of data → [[48 - Vector Databases]].

---

**Index:** [[00 - Index]] · **Prev:** [[46 - Types of Data]] · **Next:** [[48 - Vector Databases]]

#system-design/data
