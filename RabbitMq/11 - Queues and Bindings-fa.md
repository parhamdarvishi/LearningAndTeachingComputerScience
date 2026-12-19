---
title: queueها و bindingها
lang: fa
dir: rtl
chapter: 11
section: مدل messaging
tags:
  - rabbitmq
  - queues
  - bindings
  - fifo
  - exclusive
created: 2026-12-19
---

> [!abstract] فصل ۱۱ — queueها و bindingها
> یک queue همان **buffer** است که پیام‌ها را تا وقتی مصرف‌کننده‌ای آن‌ها را بردارد نگه می‌دارد و به ترتیب **FIFO** تحویل می‌دهد. یک **binding** همان قاعده‌ای است که یک exchange را به یک queue وصل می‌کند.

# ۱۱ — queueها و bindingها

## queueها

> [!quote] از منبع
> مثل سایر messaging brokerها، queueهای RabbitMQ **پیام‌ها را بر اساس مدل FIFO به مصرف‌کننده‌ها تحویل می‌دهند**.

```text
   queue: "orders"

   ┌─────┬─────┬─────┬─────┐        consumer 1 m1 را می‌گیرد، بعد m3، ...
   │ m1  │ m2  │ m3  │ m4  │ ──►    consumer 2 m2 را می‌گیرد، بعد m4، ...
   └─────┴─────┴─────┴─────┘
      head            tail
     به ترتیب ورود — اول بیا، اول برو
```

> [!info] FIFO یک ترتیب تحویل است، نه ترتیب پردازش
> با **چند consumer** روی یک queue، FIFO یعنی *«به ترتیب enqueue شدن، هر کدام به هر consumerی که آزاد است»* — پس دو پیام می‌توانند **خارج از ترتیب** تمام شوند. اگر ترتیب مهم است، به‌ازای هر queue یک consumer تک (یا کلیدهای ترتیب را بین چند queue split کنید).

## پیکربندی queue

> [!quote] از منبع
> - **Name** — نام queue؛ اگر تعریف نشود، broker یکی می‌سازد
> - **Durability** — اگر فعال باشد، broker در restart آن را حذف نمی‌کند
> - **Exclusive** — اگر فعال باشد، queue فقط توسط **یک connection** استفاده می‌شود و با بسته شدن آن حذف می‌شود
> - **Auto-delete** — اگر فعال باشد، وقتی **آخرین consumer unsubscribe می‌کند** broker آن را حذف می‌کند
> - **Optional arguments** — رفتار اضافی، مثلاً TTL، max length، dead-letter exchange

| ویژگی | مقادیر | اثر | انتخاب معمول |
| -------- | ------ | ------ | -------------- |
| **Name** | رشته | خالی → broker نام `amq.gen-…` می‌سازد | برای queueهای durable صریح نام بدهید |
| **Durability** | `durable` / `transient` | تعریف از restart جان سالم به در می‌برد | `durable` برای queueهای واقعی |
| **Exclusive** | `true` / `false` | فقط یک connection؛ با بستن حذف می‌شود | `true` برای reply queueها |
| **Auto-delete** | `true` / `false` | وقتی آخرین consumer رفت حذف می‌شود | `true` برای queueهای موقت متعلق به consumer |
| **Arguments** | map | `x-message-ttl`، `x-max-length`، `x-dead-letter-exchange`، `x-queue-type` … | بسته به workload |

```text
   durable=false  ──► broker restart ──► queue رفت (و پیام‌هایش)
   exclusive=true ──► اتصال دوم ──► 405 RESOURCE_LOCKED
   auto-delete    ──► آخرین consumer cancel کرد ──► queue حذف شد
   x-max-length   ──► queue پر شد ──► reject / drop head / dead-letter
```

> [!warning] تلهٔ «queue فناناپذیر»
> یک queue که `durable` است اما **پیام‌هایش پایدار نیستند**، پس از restart *queue* را نگه می‌دارد و *پیام‌ها* را از دست می‌دهد. پایداری یک flag به‌ازای هر پیام است (`delivery_mode = 2`)، نه یک ویژگی queue.

> [!tip] queueهای متعلق به consumer
> یک queue با `exclusive` + `auto-delete` + نام تولیدشده، الگوی ایمن برای **RPC reply queueها** و subscriptionهای موقت است: وقتی مصرف‌کننده قطع شود، چیزی نشت نمی‌کند.

## bindingها

> [!quote] از منبع
> exchangeها از **bindingها** برای route کردن پیام‌ها به queueهای خاص استفاده می‌کنند.

```text
                    binding = (exchange, queue, key/arguments)

   [ orders.topic ]──"order.created.#"──► queue: order-created
                 └──"order.*.eu"──────► queue: eu-orders
                 └──"#"، headers ──────► queue: audit-all
```

| جزء binding | استفاده‌کننده |
| ------------------ | ------- |
| routing key | `direct`، `topic` |
| argument map (`x-match`، headerها) | `headers` |
| هیچ | `fanout` — هر bindingی مطابق است |

> [!info] یک queue می‌تواند به چند exchange bound شود
> bindingها **many-to-many** هستند: یک exchange می‌تواند به چند queue fan out کند، و یک queue می‌تواند از چند exchange جمع کند. این‌طور می‌شود یک queue «همهٔ eventها» برای audit ساخت بدون دست‌زدن به producerها.

> [!success] خلاصهٔ فصل
> queueها: **تحویل FIFO**، و چهار ویژگی *name / durability / exclusive / auto-delete* به‌همراه argumentهای اختیاری. bindingها: قاعده‌ای که یک exchange را به یک router تبدیل می‌کند. exchange هرگز queueها را با نام نمی‌شناسد — فقط از طریق bindingها.

---

**قبلی:** [[10 - Exchange Configuration]] · **فهرست:** [[00 - Index]] · **بعدی:** [[12 - Rabbit Client Package - Connections and Channels]]

#rabbitmq/messaging-model/queues-bindings
