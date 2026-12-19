---
title: Cluster در برابر Sentinel
lang: fa
dir: rtl
chapter: 11
section: High Availability
tags:
  - redis
  - sentinel
  - cluster
  - high-availability
  - sharding
created: 2026-12-19
---

> [!abstract] فصل ۱۱ — Cluster در برابر Sentinel
> دو پاسخ متفاوت به دو مسئلهٔ متفاوت: **Sentinel** یک dataset را در دسترس نگه می‌دارد، **Cluster** یک dataset را در دسترس نگه می‌دارد *و* آن را روی چند ماشین پخش می‌کند. این دو جایگزین یکدیگرند، نه لایه‌های روی هم.

# ۱۱ — Cluster در برابر Sentinel

## مقایسه در یک نگاه

| | **Redis Sentinel** | **Redis Cluster** |
| --- | --- | --- |
| **مسئلهٔ حل‌شده** | **High availability** — failover خودکار | **High availability + horizontal scaling** — sharding |
| **Topology** | ۱ primary + N replica + sentinel quorum | N shard؛ هر shard یک primary + replicaها |
| **داده** | یک نسخهٔ کامل از dataset در هر shard | تقسیم به **۱۶۳۸۴ hash slot** روی nodeها |
| **Failover** | Sentinel یک replica را promote می‌کند | nodeهای Cluster رأی می‌دهند و یک replica از shard شکست‌خورده را promote می‌کنند |
| **Client** | با Sentinel حرف می‌زند تا آدرس primary فعلی را بگیرد | client آگاه از Cluster redirectهای `MOVED` / `ASK` را دنبال می‌کند |
| **`MULTI` گروهی** | پشتیبانی می‌شود | فقط درون یک hash slot (از keyهای `{hashtag}` استفاده کنید) |
| **چه وقت سراغش بروید** | dataset شما در یک node جا می‌شود و uptime می‌خواهید | dataset یا throughput نوشتن دیگر در یک node جا نمی‌شود |

```text
      SENTINEL                                CLUSTER
  ┌────────────────────┐              ┌───────────┐  ┌───────────┐  ┌───────────┐
  │ Primary  (writes)  │              │ Shard 1   │  │ Shard 2   │  │ Shard 3   │
  │        │           │              │ primary   │  │ primary   │  │ primary   │
  │        ▼ replicas  │              │   │repl.  │  │   │repl.  │  │   │repl.  │
  └────────────────────┘              └───────────┘  └───────────┘  └───────────┘
  sentinelها روی failover رأی می‌دهند  keyها با hash slot پخش می‌شوند، هر shard
                                      replicaهای خودش را برای failover نگه می‌دارد
```

> [!quote] نکتهٔ منبع
> **شما از Redis Cluster *یا* Redis Sentinel استفاده می‌کنید. داخل یک Redis Cluster از Redis Sentinel استفاده *نمی‌کنید*، و یک Redis Cluster به Sentinel *نیاز ندارد*.**

> [!warning] رایج‌ترین تصور غلط
> Sentinel یک افزودنی monitoring برای Cluster **نیست**. Cluster تشخیص failure و failover خودش را انجام می‌دهد؛ اضافه‌کردن sentinelها به آن یک misconfiguration است، نه یک upgrade.

> [!info] مرجع
> [Understanding Redis high availability — Cluster vs. Sentinel](https://medium.com/@khandelwal.praful/understanding-redis-high-availability-cluster-vs-sentinel-420ecaac3236) — مقاله‌ای که منبع به آن اشاره می‌کند.

## بقیهٔ مطالب هر کدام کجاست

| یادداشت | موضوع |
| ---- | ------- |
| [[12 - Redis Sentinel]] | Monitor، detect، protect، act — failover در یک setup primary-replica |
| [[13 - Redis Cluster]] | Sharding، replicaها به‌ازای هر shard، datasetهای بزرگ‌تر و throughput نوشتن |

---

**قبلی:** [[10 - Memory Management and Eviction Policies]] · **فهرست:** [[00 - Index]] · **بعدی:** [[12 - Redis Sentinel]]

#redis/high-availability/comparison
