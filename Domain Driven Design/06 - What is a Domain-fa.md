---
title: Domain چیست
lang: fa
dir: rtl
chapter: 6
section: Domain
tags:
  - ddd
  - domain
created: 2026-11-14
---

> [!abstract] فصل ۰۶ — Domain
> خودِ واژه — یک **حوزهٔ علاقه یا کنترل** — و اینکه یک **Domain Model** در کد واقعاً چیست.

# ۰۶ — Domain چیست؟

## واژه

> [!quote] Domain
> *یک حوزهٔ علاقه، یا حوزه‌ای که یک شخص بر آن کنترل دارد.*

هر چیز دیگری در DDD یک زیرتقسیم یا یک مرز است که درون همین ایده کشیده می‌شود.

## Domain Model

> [!info] Domain Model به زبان ساده
> یک **Domain Model** صرفاً **مجموعه‌ای از کلاس‌هایی است که برای یک حوزه از کسب‌وکار می‌سازیم**.

```csharp
// A tiny domain model for the "shipping" area
public class Shipment
{
    public ShipmentId Id { get; }
    public Address Destination { get; }

    public void Dispatch(DateTime at) { /* invariant: must be planned first */ }
}
```

> [!tip] Model ≠ database schema
> model آن چیزی است که **کسب‌وکار** به نظر می‌رسد؛ schema آن چیزی است که **ذخیره‌سازی** به نظر می‌رسد. نگاشت یکی به دیگری یک دغدغهٔ جداست — ببینید [[32 - Active Record]] و [[36 - Storing Value Objects in DB]].

## Shape domainها در برابر colour domainها

یک تصویر مفید از منبع: دو «domain» متفاوت می‌توانند در یک جا زندگی کنند و هرگز هم‌پوشانی نداشته باشند.

| مثال | Domain | modelی که نیاز دارد |
| ------- | ------ | -------------- |
| **Shape domainها** | هندسه: دایره‌ها، مربع‌ها، مساحت‌ها | مبتنی بر فرمول؛ تقریباً بدون state |
| **Colour domainها** | فضاهای رنگ: RGB، HSV، ترکیب | پر از value؛ بدون identity |

نکته این است که **مرز یک domain با زبان و قواعد داخلش تعریف می‌شود**، نه با چارت سازمانی یا repository.

## کجا می‌رود بعدش

```text
Domain
 ├── Business Domain   → [[07 - Business Domain]]
 │    └── Subdomains   → [[08 - Subdomains]]
 │         ├── Core         → [[09 - Core Subdomain]]
 │         ├── Generic      → [[10 - Generic Subdomain]]
 │         └── Supporting   → [[11 - Supporting Subdomain]]
```

> [!info] رابطه با Bounded Context
> یک **Domain** یک مفهوم *problem-space* است (کسب‌وکار چیست). یک **Bounded Context** یک مفهوم *solution-space* است (model کجا معتبر است). این‌ها **یک‌به‌یک نیستند** — ببینید [[20 - Bounded Context vs Subdomain]].

---

**قبلی:** [[05 - Strategic vs Tactical Design]] · **فهرست:** [[00 - Index]] · **بعدی:** [[07 - Business Domain]]
