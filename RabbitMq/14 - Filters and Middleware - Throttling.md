---
title: Filters and Middleware - Throttling
chapter: 14
section: Flow Control
tags:
  - rabbitmq
  - masstransit
  - middleware
  - throttling
  - rate-limiting
created: 2026-11-15
---

> [!abstract] Chapter 14 — Filters and middleware: throttling
> **Throttling** is the deliberate limiting of a resource or operation rate so the system stays stable, responsive and fair. In MassTransit it is a **filter** — a step in the receive pipeline that runs before your consumer.

# 14 — Filters and Middleware — Throttling

## Filters and middleware

> [!info] Where a filter sits
> MassTransit builds a **pipeline** around every message. Each step is a *filter*: it can inspect the message, change it, delay it, retry it, or short-circuit it — and then either call the next filter or stop.

```text
   broker ──► [ receive endpoint ] ──► filter ──► filter ──► filter ──► consumer
                                        │          │          │
                                    deserialise  retry    throttle
                                        │          │          │
                                   (or your own custom middleware — it is just a filter)
```

| Kind of filter | Runs | Example |
| -------------- | ---- | ------- |
| **Receive filter** | before the consumer, per message | retry, throttle, deserialisation |
| **Publish / Send filter** | before the message leaves the bus | outbox, headers, tracing |
| **Consumer filter** | around the consumer's `Consume` | metrics, unit of work |
| **Custom middleware** | wherever you register it | tenant resolution, rate limits per tenant |

> [!tip] A filter is the extension point, not a feature list
> Everything in this note — throttling here, and **debouncing / load shedding / backpressure** in [[16 - Debouncing, Load Shedding and Backpressure]] — is the same idea applied at a different place in the pipeline.

## What throttling is

> [!quote] From the source
> Throttling in software is essentially **the intentional limiting of a resource or operation rate** so the system remains stable, responsive and fair under varying workloads. It is used in everything from APIs to databases, message queues, and even UI rendering.
>
> **Throttling** is when software deliberately controls the frequency or speed at which certain actions happen. This can mean:
> - limiting **requests per second** to a web service
> - slowing down **data reads/writes**
> - restricting **parallel task execution**
> - preventing **CPU/network overload**

| What is limited | Effect |
| --------------- | ------ |
| **requests per second** to a web service | protects the callee from a burst |
| **data reads/writes** | fewer locks, fewer timeouts |
| **parallel task execution** | bounded CPU and memory per node |
| **CPU / network load** | keeps the node below saturation |

```text
   without throttling                with throttling (N per second)

## Why we need throttling

> [!quote] From the source
> Throttling is used to:
> - **Prevent overload** — avoids crashing the service due to too many requests.
> - **Ensure fairness** — stops a single user from hogging all resources.
> - **Optimize performance** — keeps latency low under heavy load.
> - **Protect external dependencies** — APIs, DBs or third-party services often have their own limits.

| Goal | Failure it prevents |
| ---- | ------------------- |
| **Prevent overload** | the service crashing under its own success |
| **Ensure fairness** | one noisy tenant consuming the whole queue |
| **Optimise performance** | latency collapse when utilisation passes ~70–80 % |
| **Protect dependencies** | hitting a third party's hard quota (and getting blocked) |

> [!warning] Throttling is not the same as a bounded queue
> A queue can absorb a burst; throttling decides **how fast you drain it**. If you throttle but never monitor **queue depth**, the backlog simply grows without limit — the overload just moves from the API to the disk.

## Throttling in MassTransit

> [!info] Two practical shapes
> 1. **Prefetch / concurrency limit** on the receive endpoint — the broker hands over at most *N* unacked messages, so at most *N* consumers run at a time.
> 2. **A rate-limit filter** in the pipeline — a fixed number of messages per time window, independent of how many consumers exist.

```csharp
cfg.ReceiveEndpoint("order-created", e =>
{
    // shape 1 — bounded parallelism (prefetch + concurrency limit)
    e.PrefetchCount = 16;
    e.ConcurrentMessageLimit = 8;

    // shape 2 — rate limiting: a token bucket in the pipeline
    e.UseRateLimit(1000, TimeSpan.FromSeconds(1));   // 1000 messages / second
    e.UseConcurrencyLimit(8);                        // at most 8 at once

    e.ConfigureConsumer<OrderCreatedConsumer>(context);
});
```

| Knob | Bound | Symptom when set too high | Symptom when set too low |
| ---- | ----- | ------------------------- | ------------------------ |
| `PrefetchCount` | unacked messages held by the client | memory pressure, long unacked times | idle consumers |
| `ConcurrentMessageLimit` | parallel handlers | CPU spikes, DB connection exhaustion | low throughput |
| `UseRateLimit` | messages per time window | downstream quota errors | visible backlog |

> [!tip] Prefetch ≈ concurrency × average latency × throughput
> A rule of thumb from the RabbitMQ docs: `prefetch = concurrency × expected processing time (s)`. Too small and consumers starve; too large and you buffer the whole queue in memory.

## Use cases

> [!quote] From the source
> - **APIs** — limit to 100 requests/min per client
> - **Databases** — slow batch inserts to avoid locking and timeouts
> - **Messaging systems** — Kafka consumers pull messages at a controlled rate
> - **UI rendering** — throttle scroll/resize events in JS to avoid lag
> - **Background jobs** — process only N jobs/sec to avoid CPU spikes

| Layer | Limit | Why |
| ----- | ----- | --- |
| **API** | 100 req/min per client | fairness between tenants |
| **Database** | slow batch inserts | avoid lock contention and timeouts |
| **Messaging** | controlled pull rate | keep consumers within their budget |
| **UI** | throttled scroll/resize | no jank — see also [[16 - Debouncing, Load Shedding and Backpressure]] |
| **Background jobs** | N jobs/sec | no CPU spikes that hurt request latency |

> [!success] Recap
> Throttle to protect **the thing being called**, not the caller. In MassTransit the two levers are **prefetch/concurrency** (how much work is in flight) and a **rate-limit filter** (how much work per second). Always pair it with a queue-depth alarm.

---

**Prev:** [[13 - MassTransit]] · **Index:** [[00 - Index]] · **Next:** [[15 - Push vs Pull Model]]

#rabbitmq/flow-control/throttling


   ████████████████  → overload      █ █ █ █ █ █ █ █  → steady
   queue drains, API 503s,           queue may grow a little,
   downstream times out              downstream stays healthy
```
