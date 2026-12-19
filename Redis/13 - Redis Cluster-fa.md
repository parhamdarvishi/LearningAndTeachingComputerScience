---
title: Redis Cluster
lang: fa
dir: rtl
chapter: 13
section: High Availability
tags:
  - redis
  - cluster
  - sharding
  - horizontal-scaling
created: 2026-12-19
---

> [!abstract] فصل ۱۳ — Redis Cluster
> Cluster **horizontal scaling** را روی high availability اضافه می‌کند: keyspace به shardها تقسیم می‌شود، هر shard یک primary و replicaها دارد، و هر node در تشخیص failure شرکت می‌کند.

# ۱۳ — Redis Cluster

## Topology

```text
   ┌──────────────────────┐   ┌──────────────────────┐   ┌──────────────────────┐
   │  Shard 1             │   │  Shard 2             │   │  Shard 3             │
   │  ─────────           │   │  ─────────           │   │  ─────────           │
   │  primary     ──► sla │   │  primary     ──► sla │   │  primary     ──► sla │
   │  (0–5460)            │   │  (5461–10922)        │   │  (10923–16383)       │
   └──────────────────────┘   └──────────────────────┘   └──────────────────────┘
            ▲                           ▲                            ▲
            └───────────── gossip bus: هر node همهٔ nodeها را می‌شناسد ──┘
                            (data shardها، به‌ازای هر shard replicated)
```

## چه می‌کند

> [!quote] از منبع
> Redis Cluster **high availability و horizontal scaling** فراهم می‌کند. داده را **به shardها تقسیم می‌کند**، پخش‌شده روی چند node. **هر shard یک node اصلی و برای fault tolerance replicaها دارد**. این به Redis Cluster اجازه می‌دهد **datasetهای بزرگ‌تر** و **throughput نوشتن بالاتر** را هندل کند.

| ویژگی | معنا |
| -------- | ------- |
| **Sharding** | ۱۶۳۸۴ hash slot (`CRC16(key) mod 16384`) پخش‌شده روی primaryها |
| **Replication به‌ازای shard** | هر primary replicaهای خودش را دارد؛ وقتی primary آن fail شود یک replica promote می‌شود |
| **Fault tolerance** | nodeها gossip می‌کنند، و اکثریت primaryها باید پیش از failover توافق کنند |
| **Throughput نوشتن** | نوشتن‌ها بین shardها پخش می‌شوند، پس throughput با تعداد nodeها scale می‌شود |
| **Datasetهای بزرگ‌تر** | داده دیگر مجبور نیست در RAM یک ماشین جا شود |

> [!quote] نکتهٔ منبع
> **شما از Redis Cluster *یا* Redis Sentinel استفاده می‌کنید. داخل یک Redis Cluster از Redis Sentinel استفاده *نمی‌کنید*، و یک Redis Cluster به Sentinel *نیاز ندارد*.**

> [!example] keyهایی که باید کنار هم زندگی کنند
> ```bash
> # slotهای مختلف → یک MULTI/EXEC بین آن‌ها رد می‌شود
> SET user:1:name ali
> SET user:1:plan pro
>
> # hash tag هر دو key را مجبور به همان slot می‌کند
> MSET {user:1}:name ali {user:1}:plan pro
> ```

> [!warning] فقط clientهای آگاه از Cluster
> یک client تک‌node ساده برای keyهایی که shard دیگری مالک‌شان است خطاهای `MOVED 5461 …` می‌بیند. از یک client آگاه از Cluster استفاده کنید. setup دات‌نت در [[14 - Scripting with Lua and the .NET Client]] یک container تک است — یک Cluster به topology حداقل **۳ primary** نیاز دارد.

> [!danger] کوچک‌کردن رایگان نیست
> Resharding hash slotها را بین nodeها جابه‌جا می‌کند در حالی که به ترافیک سرویس می‌دهند. تعداد shard را از ابتدا برنامه‌ریزی کنید، migrationهای slot را در ساعات خلوت نگه دارید، و `cluster_state` را monitor کنید — حالت `fail` همهٔ نوشتن‌ها را رد می‌کند.

---

**قبلی:** [[12 - Redis Sentinel]] · **فهرست:** [[00 - Index]] · **بعدی:** [[14 - Scripting with Lua and the .NET Client]]

#redis/high-availability/cluster
