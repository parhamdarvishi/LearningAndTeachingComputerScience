---
title: Inter-Service Communication
lang: fa
dir: rtl
chapter: 17
section: Deployment و دغدغه‌های توزیع‌شده
tags:
  - microservices
  - communication
  - messaging
created: 2026-11-15
---

> [!abstract] فصل ۱۷ — Deployment و دغدغه‌های توزیع‌شده
> سه راه برای حرف‌زدن سرویس‌ها: **هم‌گام**، **ناهم‌گام** و **event-driven**. هر کدام **latency**، **complexity** و **fault tolerance** را در برابر بقیه مبادله می‌کنند.

# ۱۷ — Inter-Service Communication

## پرسش

> [!question] چطور inter-service communication را در microservices مدیریت می‌کنید؟
> وقتی یک برنامه مجموعه‌ای از پروسه‌ها شد، هر «method call» اکنون یک call شبکه‌ای است — با latency، خرابی جزئی و بدون تراکنش مشترک.

## سه رویکرد

> [!info] گزینه‌ها
> Inter-service communication می‌تواند مدیریت شود با:
> - **HTTP/REST یا gRPC هم‌گام** برای ارتباط بلادرنگ
> - **ارتباط ناهم‌گام** با message brokerها (مثلاً RabbitMQ، Kafka)
> - **ارتباط event-driven** برای سرویس‌های جدا از هم (decoupled)
>
> هر رویکرد مصالحه‌هایی از نظر **latency**، **complexity** و **fault tolerance** دارد.

| رویکرد | شکل | Latency | جفت‌شدگی | Fault tolerance | خوب برای |
| -------- | ----- | ------- | -------- | --------------- | -------- |
| **Sync HTTP/REST** | request / response | قابل پیش‌بینی، اما جمع‌شونده | زمانی + قرارداد | کم — caller منتظر می‌ماند، خرابی‌ها پخش می‌شوند | CRUD، queryها، integrationهای ساده |
| **Sync gRPC** | request / response، باینری | **کمترین** (HTTP/2، protobuf، streaming) | زمانی + قرارداد (strongly typed) | مثل HTTP، اما خرابی‌ها صریح‌اند | callهای داخلی پرتوان، streaming |
| **Async messaging** (RabbitMQ، Kafka) | queue / topic، publish → consume | جدا از producer | کمتر — broker در وسط | بالا — broker بافر می‌کند، consumerها retry می‌کنند | work queueها، background jobها، جهش‌ها |
| **Event-driven** | event منتشرشده، مشترکین بسیار | جدا | **کمترین** — publisher consumerها را نمی‌شناسد | بالا — اما **eventually consistent** | اعلان‌ها، integration، audit، sagaها |

```text
  Synchronous                         Asynchronous / Event-driven
  ────────────                        ───────────────────────────
  A ──request──► B                    A ──OrderPlaced──► [ Broker ] ──► B
  A ◄─response── B                                                  └─► C
  A waits, A knows B                  A knows nothing about B or C
  B down ⇒ A fails (unless guarded)    B down ⇒ A unaffected; B catches up later
```

## انتخاب میان آن‌ها

> [!important] قاعده‌های سرانگشتی
> - **Read / query، و کاربر منتظر است** → هم‌گام (REST، یا gRPC وقتی داخلی و داغ است).
> - **اعلان، fan-out، کار طولانی‌مدت، جهش‌ها** → ناهم‌گام.
> - **یک واقعیت کسب‌وکاری که چند سرویس به آن اهمیت می‌دهند** → event.
> - **یک business transaction در میان سرویس‌ها** → هیچ‌کدام؛ از یک **saga** با compensation استفاده کنید (ببینید [[13 - Data Integration]]).

> [!warning] زنجیره‌های هم‌گام، زنجیره‌های availability هستند
> اگر A، B را صدا بزند و B، C را، آن‌گاه availability مربوط به A حاصل‌ضرب هر سه است. ده hop با ۹۹.۹٪ هر کدام، تقریباً ۹۹٪ می‌دهد — تلهٔ کلاسیک سیستم‌های توزیع‌شده. زنجیره‌ها را با async بشکنید هر جا کسب‌وکار اجازه می‌دهد، و بقیه را با timeout، retry و breaker محافظت کنید ([[11 - Fail Fast]]، [[07 - Circuit Breaker]]).

> [!tip] قرارداد همان سرویس است
> هر transportی که انتخاب کنید، **قرارداد** (DTOها، شکل خطاها، versioning) همان چیزی است که تیم‌های دیگر به آن وابسته‌اند. با آن مثل یک API منتشرشده رفتار کنید: نسخه‌اش دهید، با OpenAPI/protobuf مستندش کنید، و هرگز نگذارید یک type داخلی به آن نشت کند — ببینید [[12 - Web API Service Concerns]].

---

**قبلی:** [[16 - Service-Oriented Architecture]] · **فهرست:** [[00 - Index]] · **بعدی:** [[18 - Style Snippet]]

#microservices/communication
