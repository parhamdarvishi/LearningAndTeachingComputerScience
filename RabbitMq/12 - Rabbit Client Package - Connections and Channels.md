---
title: Rabbit Client Package - Connections and Channels
chapter: 12
section: Working with the Broker
tags:
  - rabbitmq
  - dotnet
  - client
  - channels
  - connections
  - v7
created: 2026-11-15
---

> [!abstract] Chapter 12 — The RabbitMQ client package
> One rule governs everything in this note: **connections and channels are long-lived**. Open one connection per application, one channel per concurrency slot, and reuse them.

# 12 — Rabbit Client Package

## Where to look

> [!quote] From the source
> For checking developer tools, go to:
> `https://www.rabbitmq.com/client-libraries/dotnet-api-guide`

```text
   official .NET guide        https://www.rabbitmq.com/client-libraries/dotnet-api-guide
   client library + versions  https://www.rabbitmq.com/client-libraries/dotnet
```

| Package | Purpose |
| ------- | ------- |
| `RabbitMQ.Client` | the official low-level .NET client (connections, channels, `basic.publish` / `basic.consume`) |
| `MassTransit.RabbitMQ` | the transport for MassTransit — [[13 - MassTransit]] |

> [!tip] Check the version before you copy a sample
> The v7 client is a substantial rewrite (async-first). Code written for v6 will not compile against v7 without changes — see the migration table below.

## Connection and channel lifespan

> [!quote] From the source
> Connections are meant to be **long-lived**. The underlying protocol is designed and optimised for long-running connections. Opening a new connection per operation — e.g. per published message — is unnecessary and **strongly discouraged**, as it introduces a lot of network round trips and overhead.
>
> Channels are also meant to be long-lived, but since many recoverable protocol errors result in **channel closure**, a channel's lifespan can be shorter than its connection. Closing and opening new channels per operation is usually unnecessary but can be appropriate. **When in doubt, consider reusing channels first.**
>
> Channel-level exceptions — such as an attempt to consume from a queue that does not exist — result in **channel closure**. A closed channel can no longer be used and will not receive any more events from the server (such as message deliveries). Channel-level exceptions are logged by RabbitMQ and initiate a shutdown sequence for the channel.

```text
   Connection  (TCP + AMQP handshake — expensive, one per app)
   ├── Channel 1  ── publish
   ├── Channel 2  ── consume queue A
   └── Channel 3  ── consume queue B

   ✘ bad:  connection per publish   → TCP + handshake per message
   ✘ bad:  one channel shared by concurrent threads → interleaved frames, errors
   ✔ good: connection per app, channel per concurrent operation / consumer
```

| Object | Cost | Lifetime | Created per |
| ------ | ---- | -------- | ----------- |
| **Connection** | TCP handshake + AMQP negotiation + TLS | application lifetime | application start (singleton) |
| **Channel** | cheap — multiplexed over the connection | long, but **ends on a channel exception** | consumer, or per concurrent publisher |
| **Consumer** | cheap | until cancelled | one per channel |

> [!warning] Channels are **not** thread-safe
> Concurrent `basic.publish` calls on the **same** channel interleave frames and can corrupt the protocol state. Share a **connection** across threads, never a **channel** — pool channels, or create one per worker.

> [!danger] A channel exception kills the consumer, silently
> "Queue does not exist", "PRECONDITION_FAILED — property mismatch" (for example redeclaring a queue as `durable` when it exists as `transient`) or an `ack` for an unknown delivery tag all close the **channel**. The application keeps running, the connection stays open, and **nothing is consumed any more**. Handle `ModelShutdown` / `CallbackException` and recreate the channel — or let a library such as MassTransit own the lifecycle.

## V6 vs V7 — key differences

> [!quote] From the source
> - **Quorum queue support** — v7 fully supports quorum queues: replicated, distributed queues that ensure durability and high availability
> - **New delay infrastructure** — v7 introduces a *v2* delay infrastructure built on quorum queues, for better reliability and performance
> - **Queue type mismatch handling** — v7 no longer ignores queue type mismatches, enforcing stricter adherence to configuration
> - **Async API** — v7 primarily uses asynchronous methods, which can require changes to existing code
> - **Resource usage** — upgrading may affect resource usage, so monitor performance and ensure sufficient capacity

| Area | v6 | v7 |
| ---- | -- | -- |
| Quorum queues | limited / partial | **full** support — replicated, durable, HA |
| Delayed messages | classic v1 delay | **v2 delay infrastructure** on quorum queues |
| Queue type mismatch | silently ignored | **throws** — stricter configuration |
| API shape | mostly synchronous | **async-first** (`CreateChannelAsync`, `BasicPublishAsync`, …) |
| Resource footprint | — | may increase; **monitor** after upgrade |

## Migration considerations

> [!quote] From the source
> - **Compatibility** — when upgrading, make sure .NET Aspire 9 (or a similar framework) has been updated to use the v7 client
> - **Code changes** — adjust code that uses synchronous methods to work with the asynchronous APIs in v7
> - **Quorum queue implementation** — if you use or plan to use quorum queues, configure the application to leverage them in v7
> - **Resource monitoring** — after upgrading, monitor resource usage to make sure the new version does not impact performance

> [!tip] Upgrade checklist
> 1. Align the orchestration layer and every package on the **v7** client.
> 2. Convert `using` blocks to `await using`, and sync calls to `…Async`.
> 3. Decide the queue type explicitly (`x-queue-type: quorum`) — mismatches now fail loudly.
> 4. Watch memory/CPU for a few days; quorum queues trade memory for durability.

> [!success] Recap
> **One connection per app, one channel per concurrency unit, reuse both.** A channel exception closes only the channel — which is why long-lived channels need a recreation strategy, and why v7's async API is the modern default.

---

**Prev:** [[11 - Queues and Bindings]] · **Index:** [[00 - Index]] · **Next:** [[13 - MassTransit]]

#rabbitmq/client/lifespan

