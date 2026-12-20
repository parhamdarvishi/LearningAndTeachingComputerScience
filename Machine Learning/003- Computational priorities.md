---
title: Computational Priorities
chapter: 3
section: Foundations
tags:
  - machine-learning
  - ml
  - foundations
  - performance
  - latency
  - throughput
created: 2026-12-20
---

> [!abstract] Chapter 03 — Foundations
> Development optimizes for **fast training**; production optimizes for **fast inference**. The same words — latency and throughput — mean different trade-offs in research and in production.

# 03 — Computational Priorities

## Training vs. inference

When designing an ML system, people who haven’t deployed an ML system often make the mistake of focusing too much on the model development part and not enough on the model deployment and maintenance part.

During the **model development** process, you might train many different models, and each model does multiple passes over the training data. Each trained model then generates predictions on the validation data once to report the scores. The validation data is usually much smaller than the training data. During model development, **training** is the bottleneck. Once the model has been deployed, however, its job is to generate predictions, so **inference** is the bottleneck.

> [!important] Two priorities
> Research usually prioritizes **fast training**, whereas production usually prioritizes **fast inference**.

## Latency and throughput

One corollary of this is that research prioritizes **high throughput** whereas production prioritizes **low latency**. In case you need a refresh:

| Term | Meaning |
| ---- | ------- |
| **Latency** | The time it takes from receiving a query to returning the result |
| **Throughput** | How many queries are processed within a specific period of time |

For example, the average latency of Google Translate is the average time it takes from when a user clicks Translate to when the translation is shown, and the throughput is how many queries it processes and serves a second.

### One query at a time

If your system always processes one query at a time, higher latency means lower throughput. If the average latency is 10 ms, which means it takes 10 ms to process a query, the throughput is 100 queries/second. If the average latency is 100 ms, the throughput is 10 queries/second.

### Batched queries

However, because most modern distributed systems batch queries to process them together, often concurrently, higher latency might also mean higher throughput:

| Batch size | Time per batch | Average latency | Throughput |
| :--------: | :------------: | :-------------: | ---------: |
| 1 query | 10 ms | 10 ms | 100 queries/second |
| 10 queries | 10 ms | 10 ms | **1,000 queries/second** |
| 50 queries | 20 ms | 20 ms | **2,500 queries/second** |

If you process 10 queries at a time and it takes 10 ms to run a batch, the average latency is still 10 ms but the throughput is now 10 times higher — 1,000 queries/second. If you process 50 queries at a time and it takes 20 ms to run a batch, the average latency now is 20 ms and the throughput is 2,500 queries/second. **Both latency and throughput have increased!**

The difference in latency and throughput trade-off for processing queries one at a time and processing queries in batches:

![[Machine Learning/Attachments/Timing System.png]]

---

**Prev:** [[002- When to Use Machine Learning]] · **Next:** [[004- Machine Learning Systems Versus Traditional Software]] · **Index:** [[00 - Index]]

#machine-learning/foundations/performance