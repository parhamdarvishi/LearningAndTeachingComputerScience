---
title: Dead Letter Queue و DLX
lang: fa
dir: rtl
chapter: 17
section: کنترل جریان
tags:
  - rabbitmq
  - dlq
  - dead-letter-exchange
  - retry
  - ttl
created: 2026-12-19
---

> [!abstract] فصل ۱۷ — Dead Letter Queue (DLQ)
> یک **DLQ یک ویژگی ویژهٔ RabbitMQ نیست** — یک *queue معمولی* است که پیام‌هایی را دریافت می‌کند که هیچ‌کس نتوانست هندلشان کند. ویژگی‌ای که آن‌ها را به آن‌جا *می‌فرستد*، **dead-letter exchange (DLX)** است.

# ۱۷ — Dead Letter Queue (DLQ)

## یک DLQ فقط یک queue است

> [!quote] از منبع
> یک **DLQ** به‌خودی‌خود یک ویژگی ویژهٔ RabbitMQ نیست — فقط یک _queue معمولی_ است که پیام‌هایی را دریافت می‌کند که نمی‌توانند با موفقیت پردازش شوند.

```text
   مسیر عادی                          مسیر park-and-inspect

   exchange ──► [ orders ] ──► consumer          [ orders ] ──✘ (rejected / expired / full)
                     │                                                     │
                     ✓ ack → رفت                                           ▼
                                                               x-dead-letter-exchange
                                                                           │
                                                               [ dlx.exchange ]
                                                                           │
                                                                           ▼
                                                               [ orders.dead ]  ──► alerting / replayer
```

## چه زمانی پیام به DLQ می‌رود؟

> [!quote] از منبع
> پیام‌ها وقتی شرایط خاصی رخ دهد به یک DLQ منتقل می‌شوند، مثل:
> - پیام **reject** شود (`basic.reject` یا `basic.nack`) _با_ `requeue = false`
> - پیام **expire** شود (TTL تمام شود)
> - خود queue **سرریز** کند (max length/size برسد)

| trigger | چه اتفاقی افتاد | باید DLX تنظیم کنید؟ |
| ------- | ------------- | ------------------------- |
| **`basic.reject` / `basic.nack` با `requeue = false`** | مصرف‌کننده ردش کرد | **بله** — وگرنه حذف می‌شود |
| **TTL تمام شد** (`x-message-ttl`، `expiration` به‌ازای پیام) | کسی به‌موقع مصرفش نکرد | **بله** |
| **سرریز queue** (`x-max-length`، `x-max-length-bytes`) | queue به سقفش رسید | **بله** |

> [!warning] `requeue = true` dead-letter **نمی‌کند**
> requeue کردن پیام را مستقیم به سرِ همان queue برمی‌گرداند — پس پیامی که همیشه fail می‌شود تا ابد می‌چرخد و هر چیزی که پشتش است را گرسنه می‌گذارد. با `requeue: false` reject کنید (یا بگذارید سیاست retry تمام شود) تا به DLX برسد.

> [!danger] DLX تنظیم‌نشده = پیام بی‌صدا دور انداخته می‌شود
> وقتی یک queue `x-dead-letter-exchange` ندارد، هر سه شرط بالا به **حذف** می‌انجامند. همین تلهٔ alternate exchange نداشتن در [[10 - Exchange Configuration]] — و از دید producer به همان اندازه نامرئی.

## Dead-letter exchange (DLX) — ویژگی واقعی

> [!quote] از منبع
> در Rabbit ما مفهوم‌های (DLX) داریم!

```csharp
// اول DLX و queueاش را declare کن
channel.ExchangeDeclare("dlx.exchange", ExchangeType.Fanout, durable: true);
channel.QueueDeclare("orders.dead", durable: true, exclusive: false, autoDelete: false);
channel.QueueBind("orders.dead", "dlx.exchange", routingKey: "");

// بعد queue کاری را به آن اشاره بده
var args = new Dictionary<string, object>
{
    ["x-dead-letter-exchange"]    = "dlx.exchange",
    ["x-dead-letter-routing-key"] = "orders.dead",   // اختیاری: key ثابت به‌جای اصلی
    ["x-message-ttl"]             = 60_000,          // پیام‌های منقضی هم به DLX می‌روند
    ["x-max-length"]              = 10_000,          // سرریز هم به DLX می‌رود
    ["x-queue-type"]              = "quorum"         // پیش‌فرض سازگار با v7
};

channel.QueueDeclare("orders", durable: true, exclusive: false, autoDelete: false, arguments: args);
```

| argument | اثر |
| -------- | ------ |
| `x-dead-letter-exchange` | پیام‌های غیرقابل‌تحویل کجا می‌روند (**لازم** برای DLQ) |
| `x-dead-letter-routing-key` | routing key را بازنویسی می‌کند؛ بدون آن key اصلی می‌ماند |
| `x-message-ttl` | بعد از این تعداد ms، پیام dead-letter می‌شود |
| `x-max-length` / `x-max-length-bytes` | trigger سیاست سرریز |
| `x-queue-type` | `classic` یا `quorum` — یک **mismatch حالا در v7 fail می‌شود** ([[12 - Rabbit Client Package - Connections and Channels]]) |

> [!tip] الگوی retry کلاسیک — queue با TTL و بدون consumer
> یک retry exchange را به queueای اشاره بده که پیام‌هایش **expire** می‌شوند و **DLX آن همان exchange اصلی است**. پیام‌ها منتظر می‌مانند، expire می‌شوند و خودکار دوباره publish می‌شوند — یک حلقهٔ تأخیر بدون هیچ کد consumer:

```text
   [ orders ]──✘ reject requeue=false──► [ retry.exchange ]
                                                  │
                                                  ▼
                                       [ orders.retry ]  (ttl = 30 s، بدون consumer)
                                                  │ expires
                                                  ▼
                                       x-dead-letter-exchange ──► [ orders.exchange ] ──► [ orders ]
```

> [!info] در MassTransit از قبل ساخته شده
> یک پیام که retryهایش تمام شده به `<queue>_error` می‌رود، و filterهای retry/scheduling آن حلقه‌های تأخیر را فراهم می‌کنند. queue `_error` را در management UI ببینید ([[07 - Enable the Management Plugin]]) و با plugin *shovel* یا یک ابزار کوچک replay کنید — به [[13 - MassTransit]] نگاه کنید.

> [!success] خلاصهٔ فصل
> یک **DLQ** یک queue معمولی است؛ **DLX** همان ویژگی routing است که آن را پر می‌کند. روی هر queue واقعی `x-dead-letter-exchange` را تنظیم کنید، با `requeue: false` reject کنید، و **روی عمق dead queue alarm بگذارید** — یک DLQ بدون monitoring فقط راهی کندتر برای از دست دادن پیام‌هاست.

---

**قبلی:** [[16 - Debouncing, Load Shedding and Backpressure]] · **فهرست:** [[00 - Index]] · **بعدی:** [[Style Snippet]]

#rabbitmq/flow-control/dlq

