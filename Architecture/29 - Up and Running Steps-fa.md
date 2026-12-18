---
title: گام‌های Up and Running
lang: fa
dir: rtl
chapter: 29
section: Microservices
tags:
  - architecture
  - microservices
  - seed
  - roadmap
created: 2026-11-15
---

> [!abstract] فصل ۲۹ — Microservices
> Microservices با کد شروع **نمی‌شوند**. ترتیب این است: **team design → microservice design → data design → cloud platform → development → release and change**. روش **SEED(S)** (**Seven Essential Evolutions of Design**) مسیر گام‌به‌گام را از **actorها** تا **پیاده‌سازی microservices** نشان می‌دهد.

# ۲۹ — گام‌های Up and Running

## ترتیب کار

> [!important] گام‌های up and running
> ۱. Team design
> ۲. Microservice design
> ۳. Data design
> ۴. Cloud platform
> ۵. Microservice development
> ۶. Release and change

| گام | چه سؤالی را پاسخ می‌دهد | جزئیات |
| ---- | ----------------- | ------ |
| ۱ | *چه کسی می‌سازد؟* | → [[30 - Good Decision Attributes]] |
| ۲ | *سرویس‌ها چه هستند؟* | → [[31 - Microservice Design Concerns]] |
| ۳ | *چه کسی مالک کدام داده است؟* | → [[31 - Microservice Design Concerns]] |
| ۴ | *کجا اجرا می‌شود؟* | پلتفرم ابری، خودکارسازی، محیط‌ها |
| ۵ | *چطور نوشته می‌شود؟* | pipelineهای هر سرویس، قراردادها، تست‌ها |
| ۶ | *چطور به‌صورت امن تغییر می‌کند؟* | versioning، rolling release، observability |

> [!warning] ردکردن گام ۱ یا ۳
> تیم‌ها و مالکیت داده دو چیزی هستند که **بعداً نمی‌توان ارزان refactor کرد**. شروع با development تقریباً همیشه یک **distributed monolith** می‌سازد — ببینید [[12 - Service-Based Architecture Style]].

## SEED(S) — Seven Essential Evolutions of Design

> [!quote] هفت گام
> ۱. **شناسایی actorها**
> ۲. **شناسایی کارهایی که actorها باید انجام دهند**
> ۳. **کشف patternهای تعامل** با sequence diagram
> ۴. **استخراج actionها و queryهای سطح‌بالا** بر اساس jobs to be done (JTBDها) و patternهای تعامل
> ۵. **توصیف هر query و action به‌شکل یک specification**، با یک استاندارد باز (مثل **OpenAPI Specification [OAS]** یا **GraphQL schemaها**)
> ۶. **گرفتن feedback روی API specification**
> ۷. **پیاده‌سازی microservices**

```text
  Actors ──► Jobs (JTBD) ──► Interaction patterns ──► Actions & Queries
                                                          │
                                     OpenAPI / GraphQL ◄──┘
                                            │
                                     Feedback ──► Implement
```

> [!tip] چرا API پیش از پیاده‌سازی می‌آید
> گام‌های ۴ تا ۶ یک طراحی **contract-first** است: specification مرز بین تیم‌هاست، پس باید **پیش از اینکه کسی سرویسی بنویسد** بازبینی شود. همین است که سرویس‌ها را در عمل **مستقل قابل deploy** می‌کند.

> [!example] یک actor
> **Actor:** مشتری. **Job:** پیگیری سفارشم. **Interaction:** *مشتری → پیگیری سفارش → وضعیت پیک*. **Queryها:** `GET /orders/{id}/status`. **Spec:** سند OAS که تیم پیک بازبینی می‌کند → سپس در سرویس پیگیری پیاده‌سازی می‌شود.

> [!info] بعدی
> چه چیزی یک decision record را قابل استفاده می‌کند → [[30 - Good Decision Attributes]].

---

**قبلی:** [[28 - Microservices]] · **فهرست:** [[00 - Index]] · **بعدی:** [[30 - Good Decision Attributes]]

#architecture/microservices
