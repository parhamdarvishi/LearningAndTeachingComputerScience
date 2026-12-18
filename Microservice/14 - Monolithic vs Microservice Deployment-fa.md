---
title: استقرار Monolithic در برابر Microservice
lang: fa
dir: rtl
chapter: 14
section: Deployment و دغدغه‌های توزیع‌شده
tags:
  - microservices
  - deployment
  - architecture
created: 2026-11-15
---

> [!abstract] فصل ۱۴ — Deployment و دغدغه‌های توزیع‌شده
> تفاوت فقط *نحوهٔ بسته‌بندی* کد نیست — این است که **یک release یعنی چه** و **چطور scale می‌کنید**.

# ۱۴ — استقرار Monolithic در برابر Microservice

## دو رویکرد

> [!info] رویکرد استقرار monolithic
> یک برنامهٔ سنتی **بیشتر قابلیت‌هایش را در چند پروسه** دارد، componentبندی‌شده با **لایه‌ها و libraryها**. با **شبیه‌سازی برنامه روی چند سرور / VM** scale می‌کند.

> [!info] رویکرد برنامهٔ microservice
> یک برنامهٔ microservice **قابلیت‌ها را به سرویس‌های کوچک‌تر و جدا از هم تفکیک می‌کند**. با **استقرار مستقل هر سرویس** scale out می‌کند، با چند instance روی سرورها / VMها.

```text
          Monolith (clone the whole app)        Microservices (scale per service)
        ┌───────────────────────────────┐    ┌──────────┐ ┌──────────┐ ┌──────────┐
        │        App instance           │    │ Orders   │ │ Orders   │ │ Search   │
        │  UI │ Orders │ Search │ Bill  │    │ svc ×2   │ │ svc ×2   │ │ svc ×8   │
        │      one process, one image   │    │          │ └──────────┘ └──────────┘
        └───────────────────────────────┘    └──────────┘
         Scale out = N copies of everything  Scale out = more copies of the hot service
```

## کنار هم

| بُعد | استقرار monolithic | استقرار microservice |
| --------- | --------------------- | ----------------------- |
| **Packaging** | یک پروسه، لایه‌ها و libraryها | پروسه‌های کوچک زیاد، هر کدام یک سرویس قابل استقرار |
| **Scaling** | شبیه‌سازی برنامه روی سرورها / VMهای بیشتر | استقرار instanceهای بیشتر از همان سرویسی که نیاز دارد |
| **واحد release** | کل برنامه | یک سرویس |
| **شعاع انفجار یک release بد** | همه‌چیز | یک capability (اگر جداسازی واقعی باشد) |
| **ماشین‌آلات استقرار** | ساده: کپی و restart | نیاز به orchestrator، service discovery، health check، pipeline |
| **تازگی dependencyها** | همهٔ libraryها با هم نسخه می‌خورند | هر سرویس طبق برنامهٔ خودش ارتقا می‌یابد |
| **Granularity** | درشت | fine-grained — با هزینهٔ *density* عملیاتی بالاتر |

> [!important] مصالحهٔ density
> سرویس‌های fine-grained به شما **scaling و استقرار مستقل** می‌دهند، اما یعنی **پروسه‌های بسیار بیشتری برای اجرا، پایش، امن‌سازی و پرداخت هزینه**. microservices یک **سرمایه‌گذاری عملیاتی** است که فقط وقتی برمی‌گردد که استقرار مستقل و scaling هدفمند واقعاً در monolith مسدود شده باشند.

> [!warning] «Microservices» با یک pipeline
> اگر همهٔ سرویس‌ها همیشه با هم، هم‌قدم (lockstep)، از یک pipeline و یک دیتابیس مشترک منتشر می‌شوند، شما **استقرار monolithic با callهای شبکه‌ای در وسط** دارید. مدل استقرار تصمیم می‌گیرد کدام را ساخته‌اید، نه چیدمان پوشه‌ها.

> [!tip] Docker و orchestrator کجا جا می‌شوند
> کانتینرها packaging را حل می‌کنند — هر چیزی که سرویس نیاز دارد داخل image است. **Clustering / orchestration** (Kubernetes، Docker Swarm، Azure Container Apps) بقیه را حل می‌کند: scheduling، scaling، health check، service discovery و rolling upgrade. ببینید [[17 - Inter-Service Communication]] و پوشهٔ Docker.

---

**قبلی:** [[13 - Data Integration]] · **فهرست:** [[00 - Index]] · **بعدی:** [[15 - Sharding and Correlation ID]]

#microservices/deployment
