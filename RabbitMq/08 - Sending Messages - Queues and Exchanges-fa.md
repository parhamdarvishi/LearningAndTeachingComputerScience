---
title: ارسال پیام — queueها و exchangeها
lang: fa
dir: rtl
chapter: 8
section: مدل messaging
tags:
  - rabbitmq
  - exchanges
  - queues
  - routing
created: 2026-12-19
---

> [!abstract] فصل ۰۸ — چطور پیام را به Rabbit می‌فرستید
> دو مقصد هست که publisher می‌تواند آدرسش را بدهد: یک **queue** یا یک **exchange**. اولی ساده اما کور است؛ دومی غیرمستقیم اما **انتخابی**.

# ۰۸ — ارسال پیام — queueها و exchangeها

## دو راه برای publish

> [!quote] از منبع
> **Queueها.** وقتی producer مستقیم به یک queue می‌فرستد، پیام را **همهٔ consumerهای آن queue** دریافت می‌کنند. اما اگر بخواهیم **بر اساس metadata موجود در پیام، پیام‌ها را انتخابی به queueهای مختلف بفرستیم** چه؟ اینجاست که **exchangeها** وارد می‌شوند.

```text
   مستقیم به queue — بدون routing             از طریق exchange — با routing

   producer ─────────────► queue ─► c1        producer ─► exchange
                              └───► c2                        │  routing key / headers
                              └───► c3                        ├──► queue A
                         (همه کپی می‌گیرند)                    ├──► queue B
                                                               └──► (دور انداخته شد)
```

| | Publish به یک **queue** | Publish به یک **exchange** |
| --- | --- | --- |
| مقصد را چه کسی انتخاب می‌کند | producer، hard-code شده | exchange، از روی **metadata** |
| افزودن مسیر مصرف‌کنندهٔ جدید | تغییر producer | افزودن یک binding |
| تحویل انتخابی | ناممکن | direct / fanout / topic / headers |
| برای چه خوب است | one-to-one ساده، تست‌ها | همه‌چیز واقعی |

> [!info] «همهٔ consumerهای آن queue» یعنی چه
> consumerها روی **همان** queue **رقابت** می‌کنند — هر پیام دقیقاً به یکی از آن‌ها می‌رسد. consumerها روی **queueهای مختلف** هر کدام کپی خودشان را می‌گیرند. همین تمایز قلب مدل RabbitMQ است و در [[11 - Queues and Bindings]] بسط داده شده.

## exchange به‌عنوان واسطهٔ routing

> [!quote] از منبع
> در RabbitMQ، **producer هرگز پیام را مستقیم به یک queue نمی‌فرستد**. به‌جای آن از یک exchange به‌عنوان واسطهٔ routing استفاده می‌کند. exchange تصمیم می‌گیرد که پیام برود به
> - یک queue
> - چند queue
> - یا صرفاً دور انداخته شود.

```text
               ┌──────────────── EXCHANGE ────────────────┐
   publish ──► │  قواعد binding: routing key / headers    │
               └───────┬──────────────┬───────────┬───────┘
                       ▼              ▼           ▼
                    queue 1        queue 2     unroutable
                   (c1, c2)       (c3)          ──► دور انداخته شد
                                                    یا alternate exchange
```

> [!warning] «دور انداختن» پیش‌فرض است، و بی‌صداست
> اگر هیچ bindingی مطابقت نکند و **alternate exchange** پیکربندی نشده باشد، RabbitMQ پیام را دور می‌اندازد و (بسته به flag `mandatory`) ممکن است هیچ‌چیز به publisher نگوید. یک typo در routing key دقیقاً مثل یک سیستم سالم به نظر می‌رسد. `mandatory`/`unroutable` را تنظیم کنید یا یک alternate exchange — به [[10 - Exchange Configuration]] نگاه کنید.

> [!tip] default exchange
> هر vhost یک **default exchange** بی‌نام (`""`) از نوع `direct` دارد که **هر queue به‌طور خودکار با نام خودش به‌عنوان routing key به آن binding می‌شود**. به همین دلیل `publish(exchange: "", routingKey: "my-queue")` مثل «مستقیم بفرست به `my-queue`» رفتار می‌کند — این یک حالت خاص نیست، فقط یکی از خیلی exchangeهاست.

> [!success] خلاصهٔ فصل
> queueها به شما *تحویل* را می‌دهند؛ exchangeها *routing* را. Publish مستقیم به queue یک حالت خاص است؛ publish از طریق exchange با یک binding حالت عمومی.

---

**قبلی:** [[07 - Enable the Management Plugin]] · **فهرست:** [[00 - Index]] · **بعدی:** [[09 - Exchange Types]]

#rabbitmq/messaging-model/exchanges-intro
