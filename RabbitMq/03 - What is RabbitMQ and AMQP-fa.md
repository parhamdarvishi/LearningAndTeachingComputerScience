---
title: RabbitMQ و AMQP چیست؟
lang: fa
dir: rtl
chapter: 3
section: RabbitMQ و AMQP
tags:
  - rabbitmq
  - amqp
  - broker
  - protocol
  - interoperability
created: 2026-12-19
---

> [!abstract] فصل ۰۳ — چیست، و AMQP چیست؟
> **RabbitMQ** یک message broker مبتنی بر **AMQP** است — محبوب‌ترین broker متن‌باز و cross-platform. **AMQP** همان پروتکل بازِ سطح wire است که «یک publisher دات‌نت و یک consumer در Node.js» را ممکن می‌کند.

# ۰۳ — RabbitMQ و AMQP چیست؟

## RabbitMQ چیست؟

> [!quote] از منبع
> **RabbitMQ** یک messaging broker مبتنی بر **AMQP** است و محبوب‌ترین message broker متن‌باز و cross-platform است. RabbitMQ راهی برای تبادل داده بین اپلیکیشن‌های پلتفرم‌های مختلف هم هست — پیامی که از یک اپلیکیشن **.NET** فرستاده می‌شود را می‌تواند اپلیکیشن **Node.js** یا **Java** بخواند.

```text
   .NET publisher        Node.js consumer        Java consumer
        │                       ▲                      ▲
        ▼                       │                      │
   ┌─────────────────────────────────────────────────────────┐
   │        RabbitMQ broker   (روی wire به AMQP حرف می‌زند)  │
   └─────────────────────────────────────────────────────────┘
        protocol همان contract است — runtime بی‌اهمیت
```

| اصطلاح | معنا در این‌جا |
| ---- | ------------ |
| **message broker** | processی که پیام‌ها را بین اپلیکیشن‌ها می‌پذیرد، ذخیره و forward می‌کند |
| **AMQP** | **پروتکل بازِ application-layer** که broker روی wire حرف می‌زند |
| **cross-platform** | روی Linux، Windows و در containerها اجرا می‌شود؛ برای بیشتر زبان‌ها client وجود دارد |
| **exchange** | مؤلفهٔ routing که publisher به آن می‌نویسد (هرگز مستقیم به queue نه) |

> [!info] نامی که مهم است
> RabbitMQ یک *پیاده‌سازی* است؛ AMQP یک *contract* است. عوض کردن پیاده‌سازی باید بدون بازنویسی producerها و consumerها ممکن باشد — غیر از دوران [[02 - History of Messaging Systems|vendor lock-in]].

## AMQP چیست؟

> [!quote] از منبع
> **Advanced Message Queuing Protocol (AMQP)** یک پروتکل استاندارد بازِ application-layer برای middleware پیام‌محور است. ویژگی‌هایش عبارت‌اند از **message orientation**، queue کردن، routing (شامل point-to-point و publish-and-subscribe)، reliability و security.

| ویژگی | چه چیزی به شما می‌دهد |
| ------- | ----------------- |
| **Message orientation** | واحد کار یک پیام است، نه یک فراخوانی متد |
| **Queuing** | پیام‌ها منتظر مصرف‌کننده می‌مانند، اگر مشغول باشد از دست نمی‌روند |
| **Routing** | point-to-point *و* publish-and-subscribe، برای هر exchange جدا |
| **Reliability** | acknowledgmentها، publisher confirmها، queueهای durable |
| **Security** | authentication و (اختیاری) TLS روی اتصال |

## اهداف طراحی AMQP

> [!quote] از منبع
> AMQP با این ویژگی‌های اصلی به‌عنوان هدف طراحی شد:

- **Security**
- **Reliability**
- **Interoperability** — توانایی سیستم‌های مختلف برای کار با هم
- **Standard**
- **Open**

> [!tip] چرا «interoperability» جدا از «standard» آمده
> استانداردی که فقط یک vendor آن را پیاده‌سازی کند، فقط یک بروشور است. AMQP در **سطح بایت** مشخص شده، پس یک client در Python و یک client در C# در برابر همین broker قابل‌جایگزینی هستند — این همان interoperability است و چیزی است که JMS هرگز نداد ([[02 - History of Messaging Systems]]).

> [!warning] AMQP پروتکل است، نه payload
> RabbitMQ داخل پیام شما را نگاه نمی‌کند. دو همتای AMQP همچنان می‌توانند دربارهٔ JSON schema، نام فیلدها یا نسخه اختلاف داشته باشند. **فرمت پیام contract شماست** — به همین دلیل MassTransit آن را در کد رسمیت می‌دهد ([[13 - MassTransit]]).

> [!success] خلاصهٔ فصل
> - RabbitMQ = broker؛ AMQP = پروتکل بازِ wire که حرف می‌زند.
> - اهداف: security، reliability، interoperability، standard، open.
> - broker *حمل* را تضمین می‌کند، هرگز *معنا* را — contract پیام مال شماست.

---

**قبلی:** [[02 - History of Messaging Systems]] · **فهرست:** [[00 - Index]] · **بعدی:** [[04 - Kafka vs RabbitMQ]]

#rabbitmq/amqp/what-is
