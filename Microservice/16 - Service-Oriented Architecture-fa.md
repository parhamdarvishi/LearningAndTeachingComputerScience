---
title: Service-Oriented Architecture
lang: fa
dir: rtl
chapter: 16
section: Deployment و دغدغه‌های توزیع‌شده
tags:
  - microservices
  - soa
  - architecture
created: 2026-11-15
---

> [!abstract] فصل ۱۶ — Deployment و دغدغه‌های توزیع‌شده
> SOA جد بزرگ است: برنامه را با **تجزیه به چند سرویس** ساختار دهید — معمولاً HTTP — که به‌عنوان **subsystem یا tier** دسته‌بندی می‌شوند. کانتینرها مشکل استقرارش را حل کردند؛ برای scale کردنش هنوز به یک orchestrator نیاز بود.

# ۱۶ — Service-Oriented Architecture

## تعریف

> [!quote] SOA
> SOA یعنی برنامه‌تان را با **تجزیه به چند سرویس** ساختار دهید — اغلب به‌شکل **سرویس‌های HTTP** — که می‌توانند به انواع مختلفی مثل **subsystemها** یا **tierها** دسته‌بندی شوند. این سرویس‌ها اکنون می‌توانند به‌عنوان **کانتینرهای Docker** مستقر شوند، که مشکل استقرار را حل می‌کند، چون **همهٔ dependencyها در image کانتینر گنجانده شده‌اند**.

اما وقتی به **scale up کردن برنامه‌های SOA** نیاز دارید، ممکن است با **چالش‌های scalability و availability** مواجه شوید اگر روی **hostهای تک Docker** مستقر می‌کنید. این‌جاست که **نرم‌افزار clustering Docker یا یک orchestrator** کمک می‌کند — همان‌طور که در رویکردهای استقرار microservices توضیح داده شده.

```text
   SOA with one Docker host                SOA with a cluster / orchestrator
 ┌──────────────────────────────┐        ┌────────────────────────────────────┐
 │ Docker host                  │        │ Cluster (Kubernetes / Swarm …)      │
 │  ┌────────┐ ┌────────┐       │  ───►  │  service A × N   service B × M      │
 │  │ svc A  │ │ svc B  │       │        │  + scheduling, health checks,       │
 │  │ 1 inst │ │ 1 inst │       │        │    service discovery, rolling I/O   │
 │  └────────┘ └────────┘       │        └────────────────────────────────────┘
 └──────────────────────────────┘         scale out across hosts, survive a host
   single point of failure, hard to scale
```

## SOA در برابر microservices

| جنبه | SOA | Microservices |
| ------ | --- | ------------- |
| **خاستگاه** | دورهٔ enterprise integration | cloud-native، دورهٔ پس از کانتینر |
| **Granularity** | درشت: subsystemها / tierها، اغلب با یک ESB | ریز: یک business capability به ازای هر سرویس |
| **ارتباط** | پروتکل‌ها و middleware سنگین (SOAP، WS-*، ESB) | سبک‌وزن: HTTP/REST، gRPC، messaging |
| **داده** | اغلب یک دیتابیس enterprise مشترک | دیتابیس به ازای هر سرویس |
| **Governance** | متمرکز، تیم پلتفرم | غیرمتمرکز، خودمختاری تیم |
| **استقرار** | اپلیکیشن سرورهای مشترک | یک pipeline به ازای هر سرویس، کانتینرها |
| **رابطه** | **ایدهٔ والد** | یک **تخصص‌یافتگی** از همان ایده — به‌علاوهٔ مرزهای سخت‌گیرانه‌تر و automation |

> [!important] ایدهٔ مشترک
> هر دو می‌گویند: **برنامه را به سرویس‌ها تجزیه کن**. تفاوت در *چقدر درشت*، *چقدر جفت‌شده* و *چقدر خودکار* است. microservices سرویس‌گرایی را اختراع نکرد؛ **مرزهای کوچک‌تر، دادهٔ مستقل و استقرار مستقل** را اضافه کرد.

> [!warning] درسی که SOA به جا می‌گذارد
> یک bus متمرکز یا یک دیتابیس مشترک میان سرویس‌ها، monolith را پشت یک لایهٔ integration بازسازی می‌کند. اگر هر سرویس برای حرف‌زدن باید از یک component عبور کند، آن component اکنون سقف availability شماست — ببینید [[07 - Circuit Breaker]] و [[06 - Bulkhead Pattern]].

> [!tip] برداشت عملی
> کانتینری‌سازی **packaging** را حل کرد (ببینید [[12 - Web API Service Concerns]])؛ orchestration **scale و availability** را حل کرد. اگر چند سرویس را روی یک host تک Docker اجرا می‌کنید، SOA روی یک لپ‌تاپ دارید: یک restart همه‌چیز را زمین می‌زند.

---

**قبلی:** [[15 - Sharding and Correlation ID]] · **فهرست:** [[00 - Index]] · **بعدی:** [[17 - Inter-Service Communication]]

#microservices/soa
