---
title: کاتالوگ Architecture Style
lang: fa
dir: rtl
chapter: 8
section: Characteristics و Styleها
tags:
  - architecture
  - architecture-style
  - catalog
created: 2026-11-15
---

> [!abstract] فصل ۸ — Characteristics و Styleها
> یک **architecture style** **topology**، **architecture characteristicهای فرضی و پیش‌فرض** — هم **مفید و هم مضر** — را توصیف می‌کند. سبک‌ها در دو خانوادهٔ **monolithic** و **distributed** دسته‌بندی می‌شوند.

# ۸ — کاتالوگ Architecture Style

## تعریف

> [!important] تعریف
> یک **architecture style** **topology**، **architecture characteristicهای فرضی و پیش‌فرض**، چه **مفید و چه مضر**، را توصیف می‌کند.

نیمهٔ مهم جمله *مضر* است: هر سبک **چیزی به شما می‌دهد و چیزی می‌گیرد**. انتخاب سبک یک trade-off است — ببینید [[16 - Laws of Software Architecture]].

## سبک‌های monolithic

| سبک | ایده | یادداشت |
| ----- | ---- | ---- |
| **Layered** | لایه‌های افقی، هر کدام با یک نقش | [[09 - Layered Architecture Style]] |
| **Pipeline** (pipes and filters) | جریان یک‌طرفه از میان filterها | [[10 - Pipeline Architecture Style]] |
| **Microkernel** (plug-in) | هستهٔ کوچک + componentهای plug-in | [[11 - Microkernel Architecture Style]] |

## سبک‌های distributed

| سبک | ایده | یادداشت |
| ----- | ---- | ---- |
| **Service-based** | سرویس‌های coarse-grained روی یک پایگاه دادهٔ مشترک | [[12 - Service-Based Architecture Style]] |
| **Event-driven** (EDA) | رویدادهای async از طریق broker یا mediator | [[13 - Event-Driven Architecture Style]] |
| **Space-based** | واحدهای پردازش درون حافظه + replication داده | in-processed grid، elasticity شدید |
| **Service-oriented** (SOA) | سرویس‌های مقیاس سازمانی و integration hubها | enterprise integration patternها |
| **Microservices** | سرویس‌های مستقلِ قابل deploy با دامنهٔ محدود | [[28 - Microservices]] |
| **Event-driven microservices** | microserviceهایی که با eventها سیم‌کشی شده‌اند | ترکیب EDA + microservices |

```text
                      ┌───────────────────┐
                      │  Architecture     │
                      │     styles        │
                      └─────────┬─────────┘
              ┌─────────────────┴──────────────────┐
        Monolithic                            Distributed
        ──────────                            ───────────
        • Layered                             • Service-based
        • Pipeline                            • Event-driven (EDA)
        • Microkernel                         • Space-based
                                              • Service-oriented (SOA)
                                              • Microservices
                                              • Event-driven microservices
```

## Monolithic در برابر distributed

| | Monolithic | Distributed |
| --- | ---------- | ----------- |
| Deployment | یک واحد قابل deploy | واحدهای قابل deploy بسیار |
| پیچیدگی | پیچیدگی کد | پیچیدگی **شبکه** |
| Performance | فراخوانی‌های درون‌پردازه‌ای ارزان | Latency، خطای جزئی |
| Testing | end-to-end ساده‌تر | سخت‌تر، نیازمند contract test |
| مناسب برای | سادگی، هزینه، محصولات اولیه | مقیاس، استقلال، availability |

> [!warning] Distributed «بهتر» نیست
> یک سبک distributed **scalability و autonomy** را می‌خرد و با **network latency، خطای جزئی، سازگاری داده و هزینهٔ عملیاتی** می‌پردازد. تا وقتی یک characteristic شما را *به اجبار* به سمت distribution نبرده، monolithic شروع کنید.

> [!info] بعدی
> اولین و رایج‌ترین سبک → [[09 - Layered Architecture Style]].

---

**قبلی:** [[07 - Architecture Characteristics Types]] · **فهرست:** [[00 - Index]] · **بعدی:** [[09 - Layered Architecture Style]]

#architecture/styles
