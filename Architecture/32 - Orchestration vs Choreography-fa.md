---
title: Orchestration در برابر Choreography
lang: fa
dir: rtl
chapter: 32
section: Microservices
tags:
  - architecture
  - microservices
  - orchestration
  - choreography
  - mediator
created: 2026-11-15
---

> [!abstract] فصل ۳۲ — Microservices
> دو خانوادهٔ **جریان ارتباط** بین سرویس‌ها وجود دارد. در **orchestration** چیزی **در وسط می‌نشیند** و هماهنگ می‌کند — یک mediator pattern. در **choreography** **رهبر واحدی نیست**: هر سرویس کار خودش را می‌کند و خودش واکنش می‌دهد، مثل **event sourcing**.

# ۳۲ — Orchestration در برابر Choreography

## دو خانواده

> [!important] Orchestration
> در **orchestration**، هر سرویس کار خودش را انجام می‌دهد، و **فقط یک واسطه برای هماهنگی** وجود دارد. هر چیزی که **در وسط بیاید و کار را مدیریت کند** جزو این pattern است — **Mediator** بخشی از آن است.

> [!important] Choreography
> در **choreography** **رهبر واحدی نداریم**: **هر سرویس به‌صورت جداگانه روی خودش عمل می‌کند** — مثل **event sourcing**.

```text
   ORCHESTRATION                      CHOREOGRAPHY
   ─────────────                      ────────────
          ┌────────────┐                ┌────────┐  OrderPlaced  ┌────────┐
          │Orchestrator │  ──►          │ Order  │ ────────────► │Invoice │
          └─────┬──────┘                └────────┘               └───┬────┘
      ┌─────────┼─────────┐                     ▲                  │ reacts
      ▼         ▼         ▼                     │                  ▼
   Service   Service   Service              ┌────────┐        ┌──────────┐
      ▲         ▲         ▲                 │Shipping│ ◄──────│Inventory │
      └─────────┴─────────┘                 └────────┘  reacts └──────────┘
              replies
```

## مقایسه

| | Orchestration | Choreography |
| --- | ------------- | ------------ |
| رهبر | **یک orchestrator / mediator** | **هیچ‌کس** |
| Coupling | سرویس‌ها orchestrator را می‌شناسند | سرویس‌ها فقط **eventها** را می‌شناسند |
| دید جریان | مرکزی — خواندن آسان | نوظهور — توزیع‌شده |
| خطاگیری | orchestrator دربارهٔ compensation تصمیم می‌گیرد | هر سرویس محلی واکنش می‌دهد |
| Scaling | orchestrator می‌تواند گلوگاه شود | طبیعی قابل scaling |
| مناسب | workflowهای پیچیده، sagaها | جریان‌های ساده، event-driven |
| همتای معماری | **[[13 - Event-Driven Architecture Style]]** | **[[13 - Event-Driven Architecture Style]]** |

> [!tip] بر اساس workflow انتخاب کن، نه مد روز
> اگر business می‌تواند *مراحل را روی وایت‌برد بکشد* و هر مرحله ممکن است fail شود، **orchestration** (و یک saga) می‌خواهید. اگر سرویس‌ها صرفاً **به واقعیت‌ها واکنش می‌دهند**، **choreography** می‌خواهید.

> [!warning] تلهٔ ترکیبی
> جریان‌های نیمه‌orchestrated و نیمه‌choreographed سخت‌ترین برای debug هستند. برای یک فرایند business یک گزینه انتخاب کنید و مستندش کنید.

> [!info] بعدی
> تراکنش‌ها، compensation و زنده نگه‌داشتن سیستم → [[33 - Resilience, Service Discovery and Scaling]].

---

**قبلی:** [[31 - Microservice Design Concerns]] · **فهرست:** [[00 - Index]] · **بعدی:** [[33 - Resilience, Service Discovery and Scaling]]

#architecture/microservices
