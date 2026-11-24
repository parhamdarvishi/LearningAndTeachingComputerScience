---
title: Observability - Logging, Monitoring, Metrics and Tracing
chapter: 17
section: Operability and Security
tags:
  - system-design
  - observability
  - monitoring
created: 2026-11-15
---

> [!abstract] Chapter 17 — Operability and Security
> **Monitoring** answers questions you already had; **observability** lets you ask new ones about a system you cannot see inside. The three pillars are **logs**, **metrics** and **traces** — correlated by a request id — and the tooling in the syllabus is **Grafana**, **Prometheus** and the **ELK** stack.

# 17 — Observability

## The three pillars

| Pillar | What it is | Tool (syllabus) | Cost driver |
| ------ | ---------- | --------------- | ----------- |
| **Logs** | discrete events with context | **ELK** (Elasticsearch, Logstash, Kibana) | volume |
| **Metrics** | numeric aggregates over time | **Prometheus** + **Grafana** | cardinality |
| **Traces** | the path of one request through services | OpenTelemetry + Jaeger / Tempo | sampling rate |

> [!info] Correlation is the point
> A log line without a **trace id** is a needle in a haystack. Propagate **`traceparent`** through every hop (HTTP headers, queue messages, DB comments) so a dashboard, a log entry and a span all point at the same request.

## Metrics that matter

| Category | Examples |
| -------- | -------- |
| **Traffic** | requests per second, message rate |
| **Latency** | p50, p90, **p99** — never the average alone |
| **Errors** | 4xx / 5xx rate, business failures, DLQ depth |
| **Saturation** | CPU, memory, connections, queue depth, thread pool |
| **Dependencies** | downstream latency, circuit-breaker state |

> [!tip] The four golden signals
> **Latency**, **Traffic**, **Errors**, **Saturation** — if a dashboard does not show these four for a service, it is not finished.

## Logging rules

- **Structured** (JSON), not free text.
- **Context** in every line: service, version, trace id, user/tenant id, outcome.
- **Levels mean something**: `ERROR` = someone must act, `WARN` = degraded, `INFO` = business event, `DEBUG` = off in production.
- **No secrets or personal data** in logs.
- **Sampling** for high-volume paths; **keep all errors**.

## Tracing

```text
 trace 3f9c…
 ├─ api-gateway           12 ms
 │  ├─ order-service       48 ms
 │  │  ├─ inventory (HTTP) 21 ms  ← the actual bottleneck
 │  │  └─ db (SQL)          9 ms
 │  └─ payment (queue)     async, 1.2 s p99
```

> [!warning] Alerting on averages
> An average of 120 ms can hide a p99 of 4 s affecting 1 % of users — which is thousands of checkouts. Percentiles and **burn rate** alerts are what catch it.

## SLI, SLO and error budget

| Term | Meaning |
| ---- | ------- |
| **SLI** | the measurement (e.g. % of requests < 300 ms) |
| **SLO** | the internal target (e.g. 99.5 % over 28 days) |
| **SLA** | the contractual promise to the customer |
| **Error budget** | `1 - SLO` — the allowed amount of badness, spent on releases and risk |

> [!info] Next
> The security half of operability → [[18 - Security and Authentication at Scale]].

---

**Index:** [[00 - Index]] · **Prev:** [[16 - Rate Limiting, Throttling and Traffic Spikes]] · **Next:** [[18 - Security and Authentication at Scale]]

#system-design/operability
