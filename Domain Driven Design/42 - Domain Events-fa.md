---
title: Domain Eventها
lang: fa
dir: rtl
chapter: 42
section: Eventها و Serviceها
tags:
  - ddd
  - domain-event
  - integration-event
created: 2026-11-14
---

> [!abstract] فصل ۴۲ — Eventها و Serviceها
> یک **Domain Event** بخشی درجه‌یک از model است: نمایان‌گر **چیزی که در domain رخ داده**، با نامی در زمان گذشته.

# ۴۲ — Domain Eventها

## تعریف

> [!quote] Eric Evans
> *یک **domain event** یک **بخش تمام‌عیار از domain model** است، **نمایان‌گر چیزی که در domain رخ داده**. فعالیت‌های نامرتبط domain را نادیده بگیر در حالی که eventهایی را که domain expertها می‌خواهند ردیابی کنند یا از آن‌ها مطلع شوند، یا آن‌هایی که با **تغییر state** در دیگر objectهای model مرتبط‌اند، صریح می‌کنی.*

سه عبارت مهم‌اند:

| عبارت | معنا |
| ------ | ------- |
| **بخش تمام‌عیار model** | نه یک کانال جانبی فنی — یک مفهوم domain با نامی از UL است |
| **چیزی که رخ داد** | همیشه **زمان گذشته**: `OrderConfirmed`، نه `ConfirmOrder` |
| **خبره‌ها می‌خواهند ردیابی‌اش کنند** | اگر کسب‌وکار اهمیت نمی‌دهد، domain event نیست |

## نام‌گذاری

| ✅ زمان گذشته | ❌ امری |
| ------------- | ------------- |
| `OrderPlaced` | `PlaceOrder` |
| `PaymentReceived` | `ReceivePayment` |
| `ShipmentDispatched` | `DispatchShipment` |

> [!tip] آزمون نام‌گذاری
> یک domain expert باید بتواند نام event را بخواند و بگوید *«بله، این چیزی است که در کسب‌وکار ما رخ می‌دهد»*. اگر بگوید *«چی؟»*، event یا فنی است یا بدنام.

## چه چیزی داخلش می‌رود

```csharp
public sealed record OrderConfirmed(
    OrderId OrderId,
    CustomerId CustomerId,      // reference by Id ([[41 - Golden Rules]])
    Money Total,
    DateTimeOffset OccurredAt);
```

| شامل شود | شامل نشود |
| ------- | ------- |
| **Id** aggregate | کل aggregate |
| **واقعیت‌هایی** که کسب‌وکار نیاز دارد | مجموعه‌های درونی |
| یک **timestamp** | رفتار / متدها |
| یک **event Id** پایدار (idempotency) | دغدغه‌های زیرساخت |

## Domain Event در برابر Integration Event

| | **Domain Event** | **Integration Event** |
| --- | ---------------- | --------------------- |
| دامنه | درون یک Bounded Context | **در سراسر** contextها |
| Dispatch | Application layer ([[40 - Communication between Aggregates]]) | Message broker / outbox ([[31 - Transaction Script Problems]]) |
| Model | ممکن است typeهای domain را نگه دارد | **فقط زبان منتشرشده** ([[26 - Open-Host Service]]) |
| consistency | آنی درون request | Eventual |
| مدیریت خطا | Exception / rollback | Retry، dead letter، idempotency |

> [!warning] نشت کلاسیک
> انتشار **خودِ object domain event** روی یک message bus. همان لحظه که consumer به آن وابسته شد، model درونی شما یک قرارداد عمومی می‌شود و دیگر نمی‌توانید بازآرایی‌اش کنید.

## جریان event در عمل

```text
  command ──► aggregate method ──► AddDomainEvent(...)
                                        │
                                 SaveAsync (transaction)
                                        │
                 Application layer dispatches ──► in-process handler
                                        │
                                 outbox row ──► publisher ──► other contexts
```

> [!danger] برافراز، نفرست
> aggregate event را **ثبت** می‌کند؛ Application layer آن را **منتشر** می‌کند. فرستادن از درون entity، eventهایی را برای stateای منتشر می‌کند که ممکن است هرگز commit نشود.

## Handlerها باید idempotent باشند

| تضمین تحویل | پیامد |
| ------------------ | ----------- |
| **At-least-once** (معمول) | یک handler می‌تواند دو بار اجرا شود → با event Id حذف تکراری کن |
| At-most-once | یک پیام می‌تواند گم شود → دادهٔ کسب‌وکار می‌لغزد |
| Exactly-once | عملاً در هر حال به handlerهای idempotent نیاز دارد |

---

**قبلی:** [[41 - Golden Rules]] · **فهرست:** [[00 - Index]] · **بعدی:** [[43 - Domain Services]]
