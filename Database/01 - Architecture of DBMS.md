---
title: Architecture of DBMS
chapter: 1
section: Architecture of a DBMS
tags:
  - database
  - internals
  - architecture
  - query-processing
created: 2026-11-14
---

> [!abstract] Chapter 01 — Architecture of a DBMS
> The journey of a query: it is **received, parsed and authorised**, then the **optimizer** turns it into an **execution plan**, and finally the **execution engine** runs that plan locally and across the other servers of the cluster.

# 01 — Architecture of DBMS

## The two halves of the machine

A DBMS answers two very different questions — *what should be done?* and *how should it be done?* — and the architecture reflects that split:

| Stage | Question it answers | Main actor |
| ----- | ------------------- | ---------- |
| **Processing & optimisation** | *What does this query mean, and what is the cheapest way to run it?* | Query processor + optimizer |
| **Execution** | *Who actually does the work, and where?* | Execution engine |

## 1. Processing and optimisation (input → execution plan)

### Query processor

- Receives the query, **parses** it (`Parse`) to understand what it says.
- Then **validates** it: *is this statement even legal?*
- At this same stage the **access-control** checks happen — i.e. *does this user have permission to run this command?*

> [!info] Why it is called the brain
> The query processor is the *"brain"* of the database: first it throws away the pointless or impossible parts of the query, and only then hands the rest to the optimizer.

### Query optimizer

This part sees the query, drops the useless or impossible sections, and then — based on the **location of the data** and on **system statistics** (for instance, how many records are sitting in the indexes) — builds the **execution plan**.

> [!quote] Execution plan (`Execution Plan`)
> Finding the **fastest and cheapest path** to the result — *which server holds the data, which index should be touched first, in which order should the joins run.*

## 2. Execution

> [!example] Execution engine (`Execution Engine`)
> Receives the **execution plan** prepared by the optimizer and runs it. It is responsible for coordinating:
> - **local work** — everything that happens on this server;
> - **remote work** — talking to the other servers of the cluster for **reading / writing** data, or for **replication**.

The optimizer decides *what*; the engine is the muscle that *does* it.

---

**Index:** [[00 - Index]] · **Next:** [[02 - Storage Engine]]

#database/architecture
