---
title: Scaling Up and Out
chapter: 9
section: Database Models and Scaling
tags:
  - database
  - scalability
  - performance
created: 2026-11-14
---

> [!abstract] Chapter 09 — Scaling up and scaling out
> Two ways to survive growth: make **one machine bigger** (*scaling up*), or **add more machines** (*scaling out*).

# 09 — Scaling Up and Out

## The two directions

> [!info] Scaling up
> **Increase the capacity of the server** to improve performance — more CPU, more RAM, faster disks on the same box.
> ```text
>   ( 🖥 )   →   ( 🖥🖥🖥 )        same machine, more power
> ```

> [!info] Scaling out
> **Add additional servers** to improve performance — the work is spread across many machines.
> ```text
>   ( 🖥 )   →   ( 🖥 ) ( 🖥 ) ( 🖥 )     more machines, same size
> ```

## At a glance

| | **Scale up (vertical)** | **Scale out (horizontal)** |
| - | ----------------------- | -------------------------- |
| **Change** | Bigger machine | More machines |
| **Ceiling** | Hardware limit — and cost grows faster than capacity | Practically open-ended |
| **Complexity** | Low: the application does not change | High: replication, sharding, distributed transactions |
| **Single point of failure** | Still one machine | Survivable — losing one node is not fatal |

> [!tip] How this connects to the earlier chapters
> **Scaling out** is exactly what makes the *"remote work"* of the execution engine (see [[01 - Architecture of DBMS]]) and **replication** necessary: with more servers, coordinating reads and writes across them becomes the hard part.

---

**Prev:** [[08 - Database Types]] · **Index:** [[00 - Index]] · **Next:** [[10 - Schema and Schemaless]]

#database/scalability
