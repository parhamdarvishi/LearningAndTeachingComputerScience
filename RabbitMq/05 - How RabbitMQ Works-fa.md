---
title: RabbitMQ چطور کار می‌کند
lang: fa
dir: rtl
chapter: 5
section: اجرای RabbitMQ
tags:
  - rabbitmq
  - broker
  - producers
  - queues
  - consumers
created: 2026-12-19
---

> [!abstract] فصل ۰۵ — RabbitMQ چطور کار می‌کند؟
> سه نقش و یک قیاس. **Producerها** publish می‌کنند، **queueها** buffer می‌کنند، **Consumerها** دریافت می‌کنند — و همهٔ این‌ها یک **ادارهٔ پست** است که به‌جای کاغذ، binary blob جابه‌جا می‌کند.

# ۰۵ — RabbitMQ چطور کار می‌کند

## سه نقش

> [!quote] از منبع
> - **Producers / Publishers** — اپلیکیشن‌هایی که داده را به RabbitMQ می‌فرستند
> - **Queues** — جایی که در RabbitMQ پیام را به آن می‌فرستیم؛ مثل یک buffer بزرگ پیام
> - **Consumers / Subscribers** — اپلیکیشن‌هایی که پیام‌های ذخیره‌شده در queueها را دریافت می‌کنند

| نقش | چه می‌کند | از چه خبر دارد | failure معمول |
| ---- | ---- | ----------- | --------------- |
| **Producer** | به یک exchange publish می‌کند | نام exchange + routing key/headers | unroutable message، broker down |
| **Queue** | پیام‌ها را buffer می‌کند (تحویل FIFO) | هیچ‌چیز — فقط storage است | سرریز، backlog رو به رشد |
| **Consumer** | دریافت و **acknowledge** می‌کند | نام queue | پردازش کند، exception، طوفان requeue |

```text
   ┌───────────┐    AMQP     ┌─────────────────────────┐    AMQP     ┌────────────┐
   │ Producer  │ ──────────► │  Exchange ──► Queue     │ ──────────► │  Consumer  │
   └───────────┘  publish    │            (buffer)     │   deliver   └────────────┘
                              └─────────────────────────┘                  │
                                                                             ▼
                                                                         ack / nack
```

> [!info] producer هرگز به queue نمی‌نویسد
> به یک **exchange** می‌نویسد، و exchange تصمیم می‌گیرد کدام queue(ها) کپی بگیرند — [[08 - Sending Messages - Queues and Exchanges]]. همین واسطه‌گری است که [[09 - Exchange Types]] را ممکن می‌کند.

## قیاس ادارهٔ پست

> [!quote] از منبع
> RabbitMQ یک message broker است: **پیام‌ها را می‌پذیرد و forward می‌کند**. می‌توانید آن را مثل ادارهٔ پست تصور کنید: وقتی نامه‌ای را که می‌خواهید پست شود در صندوق پست می‌گذارید، مطمئن هستید که نامه‌رسان سرانجام آن را به گیرنده می‌رساند. در این قیاس، RabbitMQ هم صندوق پست است، هم ادارهٔ پست **و** هم نامه‌رسان.
>
> تفاوت اصلی با ادارهٔ پست این است که با کاغذ کار نمی‌کند؛ در عوض **binary blobهای داده** را می‌پذیرد، ذخیره و forward می‌کند — *پیام‌ها*.

| ادارهٔ پست | RabbitMQ |
| ----------- | -------- |
| صندوق پست | exchange — جایی که نامه را می‌اندازید |
| بخش تفکیک نامه | routing (keyها، patternها، headerها) |
| نامه‌رسان | تحویل به یک consumer |
| پاکت پلاستیک‌پیچ‌شده | **binary payload** — broker هرگز آن را نمی‌خواند |
| برگشت به فرستنده | dead-letter کردن پیام غیرقابل‌تحویل ([[17 - Dead Letter Queue and DLX]]) |

> [!tip] «binary blob» یک قید طراحی است، نه یک جزئیات
> چون broker payload را parse نمی‌کند، نمی‌تواند آن را validate، transform یا بر اساس *محتوا*ش route کند — فقط بر اساس **metadata** (routing key، headerها). هر چیزی که به body نیاز دارد، به یک consumer یا یک مرحلهٔ transformation نیاز دارد.

> [!success] خلاصهٔ فصل
> Producer → exchange → queue → consumer → ack. queue همان buffer است که تفاوت سرعت دو سر را جذب می‌کند؛ و ack همان چیزی است که buffer را امن می‌کند.

---

**قبلی:** [[04 - Kafka vs RabbitMQ]] · **فهرست:** [[00 - Index]] · **بعدی:** [[06 - Install RabbitMQ with Docker]]

#rabbitmq/broker/how-it-works
