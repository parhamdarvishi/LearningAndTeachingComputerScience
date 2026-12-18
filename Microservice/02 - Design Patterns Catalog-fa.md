---
title: کاتالوگ Design Patternها
lang: fa
dir: rtl
chapter: 2
section: مبانی
tags:
  - microservices
  - foundations
  - patterns
created: 2026-11-15
---

> [!abstract] فصل ۰۲ — مبانی
> کل واژگان microservices در یک صفحه: **پنج خانواده از patternها**، هر کدام پرسشی متفاوت را پاسخ می‌دهند — *چطور تجزیه‌اش کنم*، *تکه‌ها چطور با هم حرف می‌زنند*، *داده کجا زندگی می‌کند*، *چطور ببینم چه خبر است*، *اصلن هر سرویس به چه چیزی نیاز دارد*.

# ۰۲ — کاتالوگ Design Patternها

## نقشه

```text
                        Design Patterns for Microservices
                                     │
   ┌──────────────┬─────────────────┼──────────────────┬──────────────────┐
   │              │                 │                  │                  │
Decomposition   Integration      Database         Observability     Cross-Cutting
  Patterns        Patterns        Patterns           Patterns     Concern Patterns
   │              │                 │                  │                  │
• Decompose by   • API Gateway     • Database per     • Log Aggregation  • External
  Business         Pattern           Service          • Performance        Configuration
  Capability     • Service         • Database           Metrics
• Decompose by     Aggregation       Shared (anti-    • Distributed
  Subdomain        Pattern           pattern)           Tracing
• Decompose      • Proxy Pattern   • Event Sourcing   • Health Check
  Transactions   • Gateway                              Pattern
  by Strangler     Routing
  Pattern        • Chained
                   Pattern
                 • Client-side
                   Composition
                   Pattern
```

## پنج خانواده

| خانواده | پرسشی که پاسخ می‌دهد | Patternها |
| ------ | ------------------- | -------- |
| **Decomposition** | چطور monolith را به تکه‌های درست ببرم؟ | Decompose by Business Capability · Decompose by Subdomain · Decompose Transactions by Strangler Pattern |
| **Integration** | تکه‌ها چطور حرف می‌زنند، و client چطور به آن‌ها می‌رسد؟ | API Gateway · Service Aggregation · Proxy · Gateway Routing · Chained · Client-side Composition |
| **Database** | داده مال کیست؟ | Database per Service · Database Shared *(anti-pattern)* · Event Sourcing |
| **Observability** | چطور بفهمم در میان این‌همه پروسه چه خبر است؟ | Log Aggregation · Performance Metrics · Distributed Tracing · Health Check |
| **Cross-Cutting Concern** | چه چیزی باید در هر سرویس درست باشد تا production-ready شود؟ | External Configuration · Circuit Breaker · Blue-Green Deployment |

## هر pattern کجای این یادداشت‌ها است

| Pattern | یادداشت |
| ------- | ---- |
| Decompose by Business Capability | [[04 - Decompose by Business Capability]] |
| Decompose by Subdomain | [[03 - Decomposition Pattern]] *(پوشهٔ DDD را هم ببینید)* |
| Strangler / Decompose Transactions | [[05 - Strangler Pattern]] |
| Database per Service · Event Sourcing · دیتابیس مشترک | [[13 - Data Integration]] |
| Circuit Breaker | [[07 - Circuit Breaker]] |
| Bulkhead *(هم‌خانوادهٔ Circuit Breaker)* | [[06 - Bulkhead Pattern]] |
| Sidecar | [[08 - Sidecar Pattern]] |
| External Configuration · Health Check · Metrics · Tracing | [[12 - Web API Service Concerns]] |
| API Gateway / Aggregation / Routing / Proxy | [[17 - Inter-Service Communication]] |
| Sharding *(scale داده، نه patternی در نقشه)* | [[15 - Sharding and Correlation ID]] |

> [!tip] مدل ذهنی
> **Decomposition** *design time* است، **Integration / Database / Observability** *run time* هستند، و **cross-cutting concernها** قیمت پذیرش از جنس *غیرکارکردی*اند. microserviceی که ستون آخر را نادیده بگیرد یک demo است، نه سرویس.

> [!warning] کاتالوگ یک چک‌لیست نیست
> شما یک pattern را از نقشه «انتخاب» نمی‌کنید فقط چون وجود دارد. هر pattern به یک **نیروی مشخص** پاسخ می‌دهد — اگر آن نیرو در سیستم شما وجود ندارد (مثلاً یک دیتابیس گزارش مشترک واقعاً مشکلی ندارد)، اعمال آن pattern هزینه می‌افزاید بی‌هیچ سودی.

---

**قبلی:** [[01 - What is a Microservice]] · **فهرست:** [[00 - Index]] · **بعدی:** [[03 - Decomposition Pattern]]

#microservices/patterns
