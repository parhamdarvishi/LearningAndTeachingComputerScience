---
title: Redis Sentinel
lang: fa
dir: rtl
chapter: 12
section: High Availability
tags:
  - redis
  - sentinel
  - failover
  - replication
created: 2026-12-19
---

> [!abstract] فصل ۱۲ — Redis Sentinel
> Sentinel ابزار high availability برای یک deployment **primary-replica** است: نمونه‌ها را **monitor** می‌کند، failureها را **detect** می‌کند، و یک replica را خودکار **promote** می‌کند.

# ۱۲ — Redis Sentinel

## Deployment

```text
                       ┌──────────┐   ┌──────────┐   ┌──────────┐
                       │Sentinel 1│◄─►│Sentinel 2│◄─►│Sentinel 3│   (quorum،
                       └────┬─────┘   └────┬─────┘   └────┬─────┘    با هم حرف می‌زنند)
                            │  monitor     │  monitor     │
                            ▼              ▼              ▼
                     ┌─────────────────────────────────────────┐
                     │  Redis server      Redis server         │
                     │  (primary)   ────► (replica)            │
                     │       │                             ▲   │
                     │       └────────► (replica) ─────────┘   │
                     └─────────────────────────────────────────┘
```

## چه می‌کند

> [!quote] از منبع
> Redis Sentinel یک **ابزار high availability** است که نمونه‌های Redis را **monitor** می‌کند و برای یک **معماری primary-replica** **failover خودکار** فراهم می‌کند. وقتی node اصلی در دسترس نباشد، Sentinel **یکی از replicaها را به primary promote می‌کند** و **replicaهای باقی‌مانده را به‌روز می‌کند تا با primary جدید sync شوند**.

> [!quote] Sentinel — چهار وظیفه (ترجمه‌شده از خط فارسی منبع)
> **Monitoring، detection، protection و notification.**
> یک sentinel پیوسته بررسی می‌کند نمونه‌های monitored سالم باشند، تشخیص می‌دهد وقتی نیستند، با failover از deployment محافظت می‌کند، و تغییر را به clientها و اپراتورها نشان می‌دهد.

| وظیفه | در عمل |
| ---- | ----------- |
| **Monitoring** | `PING` به هر primary/replica/sentinel؛ `SDOWN` وقتی یک sentinel node را down می‌بیند |
| **Detection** | `ODOWN` وقتی quorum sentinelها توافق کنند node واقعاً down است |
| **Protection** | انتخاب یک sentinel رهبر، promote کردن یک replica، بازپیکربندی replicaهای دیگر |
| **Notification** | clientها `SENTINEL get-master-addr-by-name` می‌پرسند و به primary جدید وصل می‌شوند |

> [!example] یک پیکربندی کمینهٔ sentinel
> ```text
> port 26379
> sentinel monitor mymaster 10.0.0.10 6379 2      # quorum برابر ۲
> sentinel down-after-milliseconds mymaster 5000
> sentinel failover-timeout mymaster 60000
> sentinel parallel-syncs mymaster 1
> ```

> [!warning] Sentinel sharding نیست
> Sentinel **کل dataset** را روی هر node replicate می‌کند — uptime را حل می‌کند، نه ظرفیت را. وقتی dataset دیگر در یک ماشین جا نمی‌شود، sharding را لازم دارید که در [[13 - Redis Cluster]] توصیف شده.

> [!danger] همیشه تعداد فرد ≥ ۳ اجرا کنید
> یک sentinel تک یک single point of failure است، و دو sentinel نمی‌توانند اکثریت امن بسازند. **۳ یا ۵** sentinel روی ماشین‌های جداگانه استفاده کنید، و مطمئن شوید clientها هم connection string `sentinel` / `SENTINEL` را رعایت می‌کنند تا primary جدید را دنبال کنند.

---

**قبلی:** [[11 - Cluster vs Sentinel]] · **فهرست:** [[00 - Index]] · **بعدی:** [[13 - Redis Cluster]]

#redis/high-availability/sentinel
