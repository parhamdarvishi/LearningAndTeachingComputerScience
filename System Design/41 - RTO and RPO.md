---
title: RTO and RPO
chapter: 41
section: Reliability
tags:
  - system-design
  - disaster-recovery
  - rto
  - rpo
created: 2026-11-15
---

> [!abstract] Chapter 40 — Reliability
> Two numbers describe disaster recovery. **RTO** — how quickly must we be back? **RPO** — how much data may we lose? They are the *first* questions of any continuity design, because they decide the architecture: a backup, a warm standby or an active-active multi-region deployment.

# 41 — RTO and RPO

## RTO — Recovery Time Objective

> [!info] Definition
> **RTO** is the **maximum amount of downtime** your system can tolerate after a failure **before services are restored**.
>
> It answers: **“How quickly must the system be up again?”**

> [!example] Example
> If **RTO = 2 hours**, the service **must be restored within 2 hours** of a failure.

## RPO (or RFO) — Recovery Point Objective

> [!info] Definition
> **RPO** is the **maximum amount of data loss** (measured in time) your system can tolerate during a failure.
>
> It answers: **“How much data can we afford to lose?”**

> [!example] Example
> If **RPO = 15 minutes**, the system **must back up or replicate data at least every 15 minutes**.

## The timeline

```text
  normal       disaster        resume
  operation    strikes         normal operation
     │            │                 │
     ├────────────┼─────────────────┤
     │◄── RPO ───►│◄───── RTO ─────►│
     │            │                 │
  last good    failure           service
  backup/       occurs            restored
  replication
  point

  RPO asks: how much data may be lost?
  RTO asks: how much downtime may be tolerated?
```

| | RTO | RPO |
| --- | --- | --- |
| **Measures** | **time** (downtime) | **data** (loss, in time units) |
| **Question** | how fast must we recover? | how much can we lose? |
| **Driven by** | failover automation, standby | backup / replication frequency |
| **Cost driver** | warm/hot standby, automation | continuous replication, synchronous commits |

> [!warning] RTO vs. RTO — a typo that hides a real distinction
> The material's heading reads *“RTO vs RTO”*; the comparison intended is **RTO vs. RPO**. They are independent: you can recover in one minute (RTO = 1 min) and still lose two hours of data (RPO = 2 h) if your standby is restored from an old snapshot.

## Disaster recovery strategies

| Strategy | RTO | RPO | Cost |
| -------- | --- | --- | ---- |
| **Backup & restore** | hours–days | hours–days | $ |
| **Pilot light** (minimal core running, scale up on disaster) | tens of minutes–hours | minutes–hours | $$ |
| **Warm standby** (scaled-down full copy, always on) | minutes | seconds–minutes | $$$ |
| **Multi-site active/active** | near zero | near zero | $$$$ |

> [!info] Reference from the material
> The cloud provider's own catalogue of DR options is the standard reading:
> `https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html`

> [!tip] Ask for the number, not the pattern
> “We do nightly backups” answers *nothing* until someone says **RPO = 24 h**. For a money system that is unacceptable; for a reporting warehouse it is fine.

> [!info] Next
> The theorem behind all replication choices → [[13 - CAP Theorem and Consistency Models]].

---

**Index:** [[00 - Index]] · **Prev:** [[40 - Scaling - Vertical and Horizontal]] · **Next:** [[42 - Software Process and Deployment Strategy]]

#system-design/reliability
