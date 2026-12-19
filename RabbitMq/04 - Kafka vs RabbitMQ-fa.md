---
title: Kafka در برابر RabbitMQ
lang: fa
dir: rtl
chapter: 4
section: RabbitMQ و AMQP
tags:
  - rabbitmq
  - kafka
  - comparison
  - throughput
  - retention
created: 2026-12-19
---

> [!abstract] فصل ۰۴ — Kafka در برابر RabbitMQ
> دو پاسخ متفاوت به «داده را بین سیستم‌ها جابه‌جا کن». RabbitMQ یک **broker باهوش با consumerهای کودن** است؛ Kafka یک **log کودن با consumerهای باهوش**. جدول زیر مقایسهٔ خودِ مطالب منبع است، بسط‌یافته.

# ۰۴ — Kafka در برابر RabbitMQ

> [!quote] از منبع
> منبع این دو broker را روی protocol، performance، payload size، retention، exchange model و کاربران معمول مقایسه می‌کند.

## مقایسه

| بعد | **RabbitMQ** | **Kafka** |
| --------- | ------------ | --------- |
| عامل محبوبیت | انتخاب پروتکل: **AMQP** | تبدیل به انتخاب محبوب برای معماری **event-driven** و **microservice** |
| Throughput | حدود **۳۰–۴۰ هزار msg/sec** به‌ازای هر node | حدود **۲ میلیون msg/sec** به‌ازای هر cluster |
| اندازهٔ payload | **بدون محدودیت** (محدودیت عملی = حافظه/دیسک) | محدودیت پیش‌فرض **۱ مگابایت**، قابل‌تنظیم |
| نگهداشت پیام | **مبتنی بر acknowledgement** — پیام پس از مصرف می‌رود | **مبتنی بر policy** — مثلاً *۲ روز نگه دار* بدون توجه به مصرف |
| مدل routing | **exchange typeها:** direct، fanout، topic، headers | **topic-partitionها**؛ عملاً publish/subscribe بر اساس key |
| کجا استفاده می‌شود | سیستم‌های سازمانی: مالی، monitoring، دادهٔ عملیاتی | **حدود ۷۰۰۰ مشتری**؛ monitoring، log، stock، دادهٔ عملیاتی |

```text
   RabbitMQ — push، حذف پس از ack         Kafka — log فقط-افزودنی، قابل replay

   producer ─► exchange ─► queue ─► consumer   producer ─► topic/partition
                             │                                   │
                        ack → پیام                           offset 0 1 2 3 4 5
                        حذف می‌شود                          consumerها از offset
                                                            خودشان می‌خوانند
```

## سؤالی که منبع می‌پرسد

> [!question] چرا payload در Kafka به ۱ مگابایت محدود است — و چرا یک stream کوچک و پیوسته یا chunking را استفاده نمی‌کنیم؟
> چون یک blob بزرگ وعدهٔ اصلی log را می‌شکند: **appendهای متوالی ارزان و replay ارزان**. سقف ۱ مگابایت هر record را cache-friendly نگه می‌دارد و حساب `log.segment` / index را ساده می‌کند. اگر داده واقعاً بزرگ است (ویدیو، تصویر، JSON بزرگ)، الگوی درست **claim-check** است: *اشاره‌گر* را از broker بفرستید و *بایت‌ها* را از object storage. در RabbitMQ چنین محدودیتی نیست، پس راحت می‌شود ناخواسته یک queue از پیام‌های ۵۰ مگابایتی ساخت — که به حافظه و تأخیر ack بیش از آن‌که کمک کند ضرر می‌زند.

| اگر این را لازم دارید... | انتخاب کنید |
| -------------- | ------ |
| قواعد routing پیچیده به‌ازای هر پیام (**headers**، pattern matching) | RabbitMQ |
| replay رویدادهای گذشته برای یک consumer جدید | Kafka |
| throughput خام بسیار بالا، pipelineهای دسته‌ای | Kafka |
| acknowledgment به‌ازای هر پیام و queueهای اولویت‌دار | RabbitMQ |
| payloadهای بزرگ (با احتیاط) | RabbitMQ |
| یک event log دائمی به‌عنوان system of record | Kafka |

> [!warning] فقط با benchmark انتخاب نکنید
> مقایسهٔ ۳۰–۴۰ هزار در ثانیه با ۲ میلیون در ثانیه مقایسهٔ **سیب و پرتقال** است — یکی brokerی است که پیام‌های acknowledgeشده را push می‌کند، دیگری یک log اختصاصیِ فقط-افزودنی است. بر اساس *semantics* انتخاب کنید: آیا مصرف‌کننده به **replay** نیاز دارد، و آیا پیام **پس از ack حذف** می‌شود یا **بر اساس policy نگه داشته** می‌شود؟

> [!info] یک ایده، دو اسم
> **fanout / topic exchange** در RabbitMQ و **topic** در Kafka هر دو publish/subscribe را پیاده می‌کنند. تفاوت در این است که *چه کسی یادش می‌ماند*: RabbitMQ پس از ack فراموش می‌کند، Kafka تا پایان پنجرهٔ retention یادش می‌ماند.

> [!success] خلاصهٔ فصل
> - RabbitMQ: routing باهوش، retention مبتنی بر ack، بدون سقف payload، throughput متوسط.
> - Kafka: مبتنی بر partition، retention مبتنی بر policy (قابل replay)، recordهای حدود ۱ مگابایت، throughput عظیم.
> - محدودیت payload یک نتیجهٔ طراحی از log است، نه یک قاعدهٔ دلبخواه.

---

**قبلی:** [[03 - What is RabbitMQ and AMQP]] · **فهرست:** [[00 - Index]] · **بعدی:** [[05 - How RabbitMQ Works]]

#rabbitmq/comparison/kafka
