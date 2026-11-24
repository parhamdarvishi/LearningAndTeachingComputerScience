---
title: Developer Dashboard
chapter: 10
section: Developer Dashboard
tags:
  - dotnet-aspire
  - dashboard
  - observability
  - traces
created: 2026-11-15
---

> [!abstract] Chapter 10 — Developer Dashboard
> What the dashboard shows: **structured logs, metrics, distributed traces, dependencies** — one pane of glass for the whole running app model.

# 10 — Developer Dashboard

## 🟩 The six views

> [!quote] From the deck
> **Developer Dashboard** — Structured Logs · Metrics · Distributed Traces · Dependencies

| View | Answers the question |
| ---- | -------------------- |
| **Resources** | which resources exist, and in what **state**? |
| **Structured logs** | what did each resource log, filterable by level/property? |
| **Metrics** | request rate, latency, GC and thread-pool health |
| **Distributed traces** | the full path of one request across services |
| **Console logs** | raw stdout/stderr of each process |
| **Details** | environment variables and injected connection strings per resource |

## 🟩 The Resources table

```text
Resources                                             [ filter…
 Type      Name          State     Start time   Source              Endpoints
 Project   apiservice    Running   2:34:57 PM   AspireApp7.ApiSer…  https://localhost:7107
 Project   webfrontend   Running   2:34:57 PM   AspireApp7.Web.cs…  https://localhost:7107
 Container postgres      Running   2:34:58 PM   docker               localhost:5432
 Container cache         Running   2:34:58 PM   docker               localhost:6379
```

> [!info] It is a live view of the app model
> The dashboard is generated from the **same** `builder.AddXxx(...)` calls you wrote in the AppHost. Add a resource → it appears; reference it → its endpoint environment variables appear under **Details**.

## 🟩 Telemetry comes through OTLP

```text
 YOUR SERVICE                          DASHBOARD
 ────────────                          ─────────
 logs ──────┐
 metrics ───┼──► OTLP (gRPC) ────────► traces · metrics · logs
 traces ────┘        ▲
                     │
   OTEL_EXPORTER_OTLP_ENDPOINT  (injected by the AppHost)
```

> [!tip] The dashboard is only as good as the instrumentation
> If a trace stops at the API and does not continue into the database, the missing piece is usually an **integration** that adds the client's instrumentation (for example the Npgsql / EF Core telemetry).

> [!warning] It is a *developer* dashboard
> There is no built-in authentication story for production use here. Chapter 11 shows how to run the dashboard **standalone** for apps that are not launched by an AppHost.

---

**Prev:** [[09 - Health Checks]] · **Next:** [[11 - Integrating the Developer Dashboard]]

#dotnet-aspire/dashboard
