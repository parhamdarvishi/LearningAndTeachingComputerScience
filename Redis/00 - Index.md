---
title: Redis — Index
tags:
  - redis
  - caching
  - index
created: 2026-11-15
---

> [!abstract] Redis — caching, data structures and high availability
> A complete, chapter-by-chapter reference of the **Redis** notes: from the **reference books**, the **five data structures** and the **patterns around caching**, through the four **use cases** (sessions, leaderboards, rate limiting, autocompletion), **persistence** and **memory/eviction**, to **Sentinel vs. Cluster**, **Lua scripting with the .NET client**, and a closer look at **hashes** and **sets**.
>
> **16 notes** · ordered exactly like the source material · every Persian passage translated to English.

---

**Author:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟥 1. Introduction & Data Model · `01 – 02`

| # | Note |
| :-: | ---- |
| 01 | [[01 - Redis References]] |
| 02 | [[02 - Data Structures]] |

## 🟧 2. Caching · `03 – 04`

| # | Note |
| :-: | ---- |
| 03 | [[03 - Caching Patterns]] |
| 04 | [[04 - Redis Caching Overview]] |

## 🟨 3. Use Cases · `05 – 08`

| # | Note |
| :-: | ---- |
| 05 | [[05 - Session Management]] |
| 06 | [[06 - Real-time Analytics and Leaderboards]] |
| 07 | [[07 - Rate Limit]] |
| 08 | [[08 - Search Autocompletion]] |

## 🟩 4. Durability & Memory · `09 – 10`

| # | Note |
| :-: | ---- |
| 09 | [[09 - Persistence - AOF vs RDB]] |
| 10 | [[10 - Memory Management and Eviction Policies]] |

## 🟦 5. High Availability · `11 – 13`

| # | Note |
| :-: | ---- |
| 11 | [[11 - Cluster vs Sentinel]] |
| 12 | [[12 - Redis Sentinel]] |
| 13 | [[13 - Redis Cluster]] |

## 🟪 6. Working with Redis · `14 – 16`

| # | Note |
| :-: | ---- |
| 14 | [[14 - Scripting with Lua and the .NET Client]] |
| 15 | [[15 - Hashes - Storing Objects]] |
| 16 | [[16 - Sets - Unique Members]] |

## 📎 Appendix

| # | Note |
| :-: | ---- |
| — | [[Style Snippet]] *(optional CSS for this folder)* |
| — | [[Redis]] *(original source material)* |

---

> [!tip] How to read this vault
> Every note ends with **Prev / Index / Next** links, so you can walk the whole material sequentially. Each note also carries a `section` property and a `#redis/...` tag, so you can filter by topic in the **Tags** pane.

> [!info] Styling
> See [[Style Snippet]] for the optional CSS snippet — plus the ready-to-use file `_css/redis-notes.css` — that adds the Redis palette, colour-coded callouts, card-style headings and a calmer code palette for this folder.

> [!note] Translation policy
> The original file mixes English and Persian. In these notes every Persian sentence has been **rewritten in English** — nothing was dropped, only translated. The only Persian line in the source (the four jobs of Sentinel) now reads: *monitoring, detection, protection, and notification*.

> [!info] Related material in this vault
> Cache latency, durability and replication are treated from the database side in **[[Database/00 - Index|Database]]** — see *[[Database/04 - Durability|Durability]]* and *[[Database/09 - Scaling Up and Out|Scaling Up and Out]]* — and from the distributed-systems side in *Designing Data-Intensive Applications*, listed in [[01 - Redis References]].

#redis/index
