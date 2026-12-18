---
title: دغدغه‌های طراحی Microservice
lang: fa
dir: rtl
chapter: 31
section: Microservices
tags:
  - architecture
  - microservices
  - data-isolation
  - api-layer
  - sidecar
created: 2026-11-15
---

> [!abstract] فصل ۳۱ — Microservices
> سه دغدغهٔ طراحی microservices: **data isolation** (هر سرویس مالک دادهٔ خودش است — بدون پایگاه دادهٔ مشترک)، **API layer** (اختیاری، بخشی از هویت سرویس‌ها نیست) و **operational reuse** (monitoring، logging — که با **sidecar** حل می‌شود، نه یک سرویس مشترک).

# ۳۱ — دغدغه‌های طراحی Microservice

## Data isolation

> [!important] تعریف
> در معماری‌های قبلی **یک پایگاه داده** داشتیم. در microservices، **مالکیت داده** متعلق به سرویس است: داده **پخش نمی‌شود** — **دادهٔ هر سرویس مال خودش است**.

```text
   Layered / service-based           Microservices
   ──────────────────────            ─────────────
   ┌───────┐ ┌───────┐                ┌───────┐ ┌───────┐
   │ Svc A │ │ Svc B │                │ Svc A │ │ Svc B │
   └───┬───┘ └───┬───┘                └───┬───┘ └───┬───┘
       └────┬────┘                        │         │
       ┌────▼────┐                    ┌───▼──┐  ┌───▼──┐
       │ Shared  │                    │ DB A │  │ DB B │
       │   DB    │                    └──────┘  └──────┘
       └─────────┘                     (owned)   (owned)
```

| قاعده | پیامد |
| ---- | ----------- |
| یک مالک برای هر مجموعه‌داده | بدون هماهنگی schema بین تیم‌ها |
| دسترسی از طریق API / eventهای سرویس | پایگاه داده یک جزئیات پیاده‌سازی خصوصی است |
| بدون join بین‌سرویسی | گزارش‌گیری به projection نیاز دارد → [[27 - CQRS and MediatR]] |

> [!warning] بخش سخت
> Data isolation **تراکنش‌های بین سرویس‌ها را ناممکن** می‌کند — و دقیقاً به همین دلیل sagaها وجود دارند → [[33 - Resilience, Service Discovery and Scaling]].

## API Layer

> [!info] تعریف
> این یک مورد **اختیاری** است — ممکن است باشد یا نباشد، و **بخشی از هویت اصلی** microservice architecture **نیست**.
>
> *آیا می‌توانیم **micro-frontend** داشته باشیم؟* این **ممکن است** — اما آن هم **اختیاری** است.

| دغدغه | اختیاری؟ | یادداشت |
| ------- | --------- | ---- |
| Service APIها | **نه** | هر سرویس باید یک قرارداد ارائه دهد |
| **API layer / gateway** | **بله** | routing، aggregation، دغدغه‌های cross-cutting |
| **Micro-frontend** | **بله** | UI مستقل برای هر تیم |

> [!tip] اختیاری یعنی *تصمیم‌گرفته‌شده*، نه *نادیده‌گرفته‌شده*
> اگر یک API layer اضافه می‌کنید، **چرا** را ثبت کنید (aggregation؟ auth؟ rate limiting؟) در یک decision record — وگرنه به یک monolith دوم تبدیل می‌شود → [[30 - Good Decision Attributes]].

## Operational Reuse

> [!quote] سؤال
> مجموعه‌ای از عملیات داریم که باید دوباره استفاده شوند — **monitoring**، **logging** و مانند آن. *آیا داشتن یک **process یا سرویس مشترک** برای این نوع نیازمندی درست است؟*

> [!warning] چرا نه یک سرویس مشترک
> اگر برای این کار به **سرویس** دیگری وابسته شوید، **به آن سرویس وابسته می‌شوید** — و باید به آن هم connection یا تراکنش برقرار شود. این دقیقاً همان فضای **distributed** است که می‌خواستیم از آن پرهیز کنیم.

> [!success] پاسخ — SideCar pattern
> **Sidecar pattern** اینجا راه میانه است: عملیات **در کنار** سرویس، در همان **واحد deployment** (همان pod / host) پیاده می‌شود، تا چرخهٔ حیات را شریک شود بدون اینکه وابستگی زمان‌اجرا به یک سرویس راه‌دور ایجاد کند.

```text
   ┌───────────── Pod / deployment unit ─────────────┐
   │  ┌──────────────┐        ┌──────────────────┐  │
   │  │ App container│───────►│ Sidecar: logging │  │
   │  │  (service)   │        │ monitoring, proxy│  │
   │  └──────────────┘        └──────────────────┘  │
   └──────────────────────────────────────────────────┘
          no remote service dependency
```

| رویکرد | Coupling | داوری |
| -------- | -------- | ------- |
| سرویس مرکزی مشترک | وابستگی زمان‌اجرا | ❌ مسئلهٔ distributed را برمی‌گرداند |
| copy-paste در هر سرویس | تکرار | ❌ انحراف (drift) |
| **Sidecar** | فقط سطح deployment | ✅ پیاده‌سازی مشترک، بدون وابستگی زمان‌اجرا |

> [!example] کجا از قبل آن را می‌بینید
> Service meshها (sidecar proxyها)، log shipperها، metric exporterها، TLS terminatorها.

> [!info] بعدی
> چه کسی جریان را هماهنگ می‌کند → [[32 - Orchestration vs Choreography]].

---

**قبلی:** [[30 - Good Decision Attributes]] · **فهرست:** [[00 - Index]] · **بعدی:** [[32 - Orchestration vs Choreography]]

#architecture/microservices
