---
title: Debouncing, Load Shedding and Backpressure
chapter: 16
section: Flow Control
tags:
  - rabbitmq
  - debouncing
  - load-shedding
  - backpressure
  - resilience
created: 2026-11-15
---

> [!abstract] Chapter 16 — Three more flow-control patterns
> **Debouncing** waits for a pause before acting. **Load shedding** drops work so the system survives. **Backpressure** tells the producer to slow down. Together with throttling they cover the whole family.

# 16 — Debouncing, Load Shedding and Backpressure

| Pattern | Acts on | Question it answers |
| ------- | ------- | ------------------- |
| **Throttling** ([[14 - Filters and Middleware - Throttling]]) | the **rate** | *how fast may this run?* |
| **Debouncing** | **time** | *is this input finished?* |
| **Load shedding** | **admission** | *can we afford to accept this at all?* |
| **Backpressure** | the **upstream** | *please produce less* |

## Debouncing

> [!quote] From the source
> To ensure an action is only triggered **after a pause in activity**, rather than on every event.
>
> **Key points:**
> - common in **UI programming** (e.g. search boxes, resize/scroll events)
> - useful when you do not want to process **rapidly repeating inputs**
> - waits for _inactivity_ before firing the function
> - helps **reduce unnecessary calls**, especially to APIs

```text
   events:   x x x x x          x            x x
   debounce:──────────► action   ───► action   ──► action
             (pause ≥ N ms)      (pause)        (pause)

   throttle: ─► action ─► action ─► action ...   (one per window, regardless)
```

| | **Debounce** | **Throttle** |
| --- | ------------ | ------------ |
| Fires when | input has **stopped** for N ms | at most once per N ms |
| Typical use | search-as-you-type, save-after-edit | scroll handlers, API quotas |
| Result | **one** call per burst | **a steady** call rate |

> [!info] Debouncing in a message system
> The same idea appears as **message aggregation**: instead of processing 40 "price changed" events for one product, wait ~1 s and process the latest state. RabbitMQ has no built-in debounce, so this is implemented with a delay queue + a "latest wins" key, or by the consumer itself.

> [!tip] Practical values
> UI search: 200–400 ms. Window resize: 100–200 ms. Auto-save: 1–2 s. Anything longer than that feels broken to the user.

## Load shedding

> [!quote] From the source
> To **protect a system under heavy load** by dropping or rejecting excess requests/work instead of trying to process everything.
>
> **Key points:**
> - used when resources are maxed out
> - prefers **graceful degradation** over total system failure
> - can be **priority-based** (e.g. serve premium customers first)
> - works like an electrical fuse — cuts off excess load to avoid a meltdown
> - a streaming service might drop low-priority background processing tasks when CPU usage is at 90 %

```text
   load ─────────────────────────────────────────────►
        │ accepted │            │ shed (503 / drop)   │
        └──────────┴────────────┴─────────────────────┘
          normal      degraded          overload

   fuse analogy: the breaker trips to save the house.
```

| Priority class | Under overload |
| -------------- | -------------- |
| Premium / paid requests | served |
| Standard requests | served while capacity allows |
| Batch / background jobs | **shed first** |
| Retries and replays | deferred |

> [!warning] Shedding must be *explicit*
> Dropping a message without a trace is **data loss with good manners**. Shed into a **dead-letter queue** ([[17 - Dead Letter Queue and DLX]]) or return a retryable status, so the work can be replayed later.

> [!danger] Losing messages is sometimes the correct choice
> If a queue holds **telemetry** or **cache invalidation hints**, dropping the oldest is cheaper than crashing. If it holds **payments**, shedding is never acceptable — the decision depends on the data, and it must be made deliberately.


## Backpressure

> [!quote] From the source
> **Purpose:** to **signal upstream components** to slow down production of data when the downstream system is overloaded.
>
> **Key points:**
> - common in **streaming systems**, **message queues** and **reactive programming**
> - prevents queues from growing uncontrollably
> - often implemented with **flow control protocols** (e.g. TCP window size, Kafka consumer lag)
>
> **Example:** in a video processing pipeline, if the encoder can only handle 5 frames/sec but the camera sends 30 frames/sec, the encoder sends a signal upstream to reduce the frame rate or buffer size.

```text
   camera 30 fps ──► encoder 5 fps ──► storage
                       │
                       └── signal upstream: "slow down / shrink buffer"

   without backpressure:  camera 30 fps ──► queue … ──► ✗ overflow
   with backpressure:     camera 5 fps  ──► encoder 5 fps ──► OK
```

| Mechanism | Where you meet it |
| --------- | ----------------- |
| **TCP window size** | the network already does this per connection |
| **`basic.qos` / prefetch** | RabbitMQ's credit-based flow control |
| **Kafka consumer lag → slow producers** | pull model, consumer-driven |
| **Publisher confirms + bounded queues** | the broker pushes back on the publisher |
| **Reactive Streams `request(n)`** | Rx / `IAsyncEnumerable` pipelines |

> [!info] Backpressure is the only one that *preserves* work
> Throttling delays, load shedding discards, debouncing merges — backpressure is the only pattern that makes the **producer** responsible, so nothing is lost and nothing piles up. That is why it is the preferred answer when the producer can be slowed at all.

> [!success] Recap
> **Debounce** = wait for silence. **Shed** = refuse the excess, deliberately and visibly. **Backpressure** = ask the producer to slow down. Choose by asking *who can be changed*: the input (debouncing), the admission policy (shedding), or the producer (backpressure).

---

**Prev:** [[15 - Push vs Pull Model]] · **Index:** [[00 - Index]] · **Next:** [[17 - Dead Letter Queue and DLX]]

#rabbitmq/flow-control/patterns
