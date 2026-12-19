---
title: مدل Push در برابر Pull
lang: fa
dir: rtl
chapter: 15
section: کنترل جریان
tags:
  - rabbitmq
  - push
  - pull
  - kafka
  - flow-control
created: 2026-12-19
---

> [!abstract] فصل ۱۵ — مدل push در برابر مدل pull
> دو راه برای این‌که consumer پیام بگیرد: **broker آن را push می‌کند** (RabbitMQ)، یا **consumer آن را pull می‌کند** (Kafka). این تفاوت تعیین می‌کند چه کسی نرخ را کنترل می‌کند — و در نتیجه، وقتی backlog پیش می‌آید چه کسی سرزنش می‌شود.

# ۱۵ — مدل Push در برابر Pull

```text
   PUSH MODEL  (RabbitMQ / AMQP basic.consume)
   ┌──────────┐   1. producer sends    ┌────────┐   2. consumer receives   ┌──────────┐
   │ Producer │ ─────────────────────► │ Broker │ ───────────────────────► │ Consumer │
   └──────────┘                        └────────┘   3. message pushed      └──────────┘
                                         (broker تصمیم می‌گیرد چه زمانی)

   PULL MODEL  (Kafka / AMQP basic.get)
   ┌──────────┐   1. producer sends    ┌────────┐ ◄── 2. consumer pulls ─── ┌──────────┐
   │ Producer │ ─────────────────────► │ Broker │ ─────── batch ─────────► │ Consumer │
   └──────────┘                        └────────┘   (consumer تصمیم می‌گیرد چه زمانی)
```

| | **Push** (RabbitMQ) | **Pull** (Kafka) |
| --- | --- | --- |
| چه کسی انتقال را شروع می‌کند | **broker** | **consumer** |
| کنترل نرخ | `prefetch` / `basic.qos`، concurrency limit | حلقهٔ polling و اندازهٔ batch مربوط به consumer |
| latency برای یک پیام تک | فوری | محدود به فاصلهٔ poll |
| تطابق طبیعی | توزیع کار، حجم کم به‌ازای هر consumer | پردازش دسته‌ای، throughput بالا |
| وقتی خطرناک است | consumer کند غرق شود (push بی‌کران) | فاصلهٔ poll بیشتر از SLA باشد |
| دیده‌شدن backlog | عمق queue | lag مربوط به consumer |

> [!info] Push واقعاً «push بی‌کران» نیست
> یک broker نمی‌تواند پیام‌ها را به اپلیکیشنی که آماده نیست فشار دهد، پس push در RabbitMQ **مبتنی بر credit** است: `basic.qos(prefetch_count = N)` به broker می‌گوید *«هرگز بیشتر از N پیام unacknowledged به من نده»*. به همین دلیل throttling در [[14 - Filters and Middleware - Throttling|یادداشت ۱۴]] به‌صورت *prefetch* و *concurrency limit* بیان می‌شود.

> [!tip] س: چرا یک stream کوچک و پیوسته یا chunking استفاده نکنیم؟
> این سؤال منبع دربارهٔ محدودیت ۱ مگابایتی Kafka یک پاسخ flow-control دارد: یک **stream کوچک و پیوسته** دقیقاً همان چیزی است که مدل pull فراهم می‌کند — consumer چیزی را درخواست می‌کند که می‌تواند هندل کند. اما chunk کردن یک record بزرگ، atomicity یک log entry را می‌شکند: یک record نیمه‌مصرف‌شده offset معناداری ندارد. به همین دلیل اصلاح پیشنهادی **claim-check** است (بایت‌ها در object storage، اشاره‌گر در پیام)، نه chunking — به [[04 - Kafka vs RabbitMQ]] نگاه کنید.

> [!warning] هر دو مدل به backpressure نیاز دارند
> push وقتی consumer کند است غرقش می‌کند؛ pull وقتی consumer بیش‌ازحد محتاط است می‌تواند pipeline را متوقف کند. هیچ‌کدام نیاز به سیگنال فشاری که در [[16 - Debouncing, Load Shedding and Backpressure]] توصیف شده را برطرف نمی‌کند.

> [!success] خلاصهٔ فصل
> **Push** = broker-محور، latency پایین، محدود به prefetch. **Pull** = consumer-محور، مستعد batch، محدود به حلقهٔ polling. RabbitMQ push است؛ Kafka pull.

---

**قبلی:** [[14 - Filters and Middleware - Throttling]] · **فهرست:** [[00 - Index]] · **بعدی:** [[16 - Debouncing, Load Shedding and Backpressure]]

#rabbitmq/flow-control/push-vs-pull
