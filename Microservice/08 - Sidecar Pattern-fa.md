---
title: Sidecar Pattern
lang: fa
dir: rtl
chapter: 8
section: Resilience Patternها
tags:
  - microservices
  - resilience
  - patterns
created: 2026-11-15
---

> [!abstract] فصل ۰۸ — Resilience Patternها
> **دغدغه‌های cross-cutting** را در یک کانتینر دوم کنار سرویس‌تان بگذارید، تا خود سرویس فقط حاوی کد کسب‌وکار باشد.

# ۰۸ — Sidecar Pattern

## ایده

> [!info] Sidecar
> یک **پروسه یا کانتینر کمکی را کنار** هر instance سرویس مستقر کنید — در همان pod / host / واحد استقرار — که یک دغدغهٔ cross-cutting مثل logging، proxying، TLS، tracing یا configuration را انجام می‌دهد. سرویس از طریق `localhost` با آن حرف می‌زند؛ بقیهٔ سیستم با آن جفت حرف می‌زند.

```text
   ┌──────────────── Kubernetes pod ────────────────┐
   │  ┌──────────────┐        ┌──────────────────┐  │
   │  │  Application │◄──────►│     Sidecar      │◄─┼── network / traffic
   │  │  container   │ localhost│ (proxy, log,    │  │
   │  │  (business)  │        │  metrics, TLS)   │  │
   │  └──────────────┘        └──────────────────┘  │
   └────────────────────────────────────────────────┘
        both share the pod's network namespace and lifecycle
```

## sidecar برای چه استفاده می‌شود

| دغدغه | چرا sidecar برای آن مناسب است |
| ------- | ---------------------- |
| **Service mesh / proxy** | mTLS، retry، timeout و تقسیم ترافیک بدون تغییر کد برنامه |
| **Log shipping** | جمع‌کردن فایل‌های log کانتینر و فرستادنشان (ببینید [[12 - Web API Service Concerns]]) |
| **Metrics & tracing** | خروجی telemetry به قالب پلتفرم، هر زبانی که باشد |
| **Configuration refresh** | کشیدن config و secretها و در معرض گذاشتن محلی‌شان |
| **Security** | پایان‌دادن TLS، چرخاندن گواهی‌ها، اعمال policy |

> [!quote] مرجع
> Microsoft Learn — *Sidecar pattern*: `https://learn.microsoft.com/en-us/azure/architecture/patterns/sidecar`

## مصالحه‌ها

| به‌دست می‌آورید | می‌پردازید |
| -------- | ------- |
| **مستقل از زبان** — یک پیاده‌سازی به سرویس‌های نوشته‌شده با هر stackی خدمت می‌کند | یک کانتینر اضافه به ازای هر instance: **حافظه و CPU بیشتر** با همان تعداد replica |
| **بدون تغییر در کد کسب‌وکار** — دغدغه‌ها از سرویس بیرون کشیده می‌شوند | **یک چیز بیشتر برای عملیات، patch و پایش** |
| **رفتار یکنواخت** — هر سرویس همان logging، TLS، retry را می‌گیرد | **فرض localhost** — sidecarهایی که ترافیک را می‌گیرند به راه‌اندازی درست شبکه / iptables نیاز دارند |
| **تکامل مستقل** — sidecar را ارتقا دهید بدون redeploy برنامه | **جفت‌شدگی خرابی** — یک sidecar خراب می‌تواند کانتینر برنامهٔ سالم را هم بشکند |

> [!warning] Sidecar در برابر library
> یک sidecar به‌طور خودکار بهتر از یک بستهٔ NuGet نیست. وقتی به **stackهای ناهمگن**، **policy سطح پلتفرم** یا **proxying به ازای هر instance** نیاز دارید sidecar را انتخاب کنید؛ وقتی دغدغه ارزان و درون‌پروسه‌ای است و یک deployable واحد می‌خواهید، library را انتخاب کنید.

> [!tip] خویشاوندان نزدیک
> - **Ambassador** — sidecar callهای *خروجی* به دنیای بیرون را proxy می‌کند.
> - **Adapter** — sidecar *interface*ای را که برنامه ارائه می‌دهد یکنواخت می‌کند.
> - **Sidecar** — دغدغه به‌قدری عمومی است که کنار سرویس بنشیند.

---

**قبلی:** [[07 - Circuit Breaker]] · **فهرست:** [[00 - Index]] · **بعدی:** [[09 - System Stability Factors]]

#microservices/resilience
