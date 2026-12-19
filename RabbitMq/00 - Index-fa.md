---
title: RabbitMQ — فهرست
lang: fa
dir: rtl
tags:
  - rabbitmq
  - messaging
  - index
created: 2026-12-19
---

> [!abstract] RabbitMQ — از ایدهٔ messaging تا dead-letter queue
> یک مرجع کامل و فصل‌به‌فصل از یادداشت‌های **RabbitMQ**: این‌که اصلاً چرا به یک message broker نیاز داریم (**سناریوی auth-module**)، **تاریخچهٔ** software bus، **AMQP** و این‌که broker چطور کار می‌کند، **RabbitMQ در برابر Kafka**، **نصب با Docker**، **management plugin**، **exchangeها، queueها و bindingها**، **client دات‌نت و عمر channelها**، **MassTransit** و **filterها و middleware**، سپس خانوادهٔ flow-control — **push در برابر pull**، **throttling**، **debouncing**، **load shedding**، **backpressure** — و در پایان **Dead Letter Queue / DLX**.
>
> **۱۷ یادداشت** · دقیقاً به ترتیب مطالب اصلی · همهٔ متن‌های فارسی به انگلیسی بازنویسی شده‌اند.

---

# RabbitMQ — فهرست

**نویسنده:** Parham Darvishi
**LinkedIn:** [parham-darvishi](https://www.linkedin.com/in/parham-darvishi-26b6b8161/) · **GitHub:** [parhamdarvishi](https://github.com/parhamdarvishi) · **Telegram:** `codemasters`

---

## 🟧 ۱. انگیزه و تاریخچه · `01 – 02`

| # | یادداشت |
| :-: | ---- |
| 01 | [[01 - Why Messaging - The Scenario]] |
| 02 | [[02 - History of Messaging Systems]] |

## 🟦 ۲. RabbitMQ و AMQP · `03 – 04`

| # | یادداشت |
| :-: | ---- |
| 03 | [[03 - What is RabbitMQ and AMQP]] |
| 04 | [[04 - Kafka vs RabbitMQ]] |

## 🟩 ۳. اجرای RabbitMQ · `05 – 07`

| # | یادداشت |
| :-: | ---- |
| 05 | [[05 - How RabbitMQ Works]] |
| 06 | [[06 - Install RabbitMQ with Docker]] |
| 07 | [[07 - Enable the Management Plugin]] |

## 🟪 ۴. مدل messaging · `08 – 11`

| # | یادداشت |
| :-: | ---- |
| 08 | [[08 - Sending Messages - Queues and Exchanges]] |
| 09 | [[09 - Exchange Types]] |
| 10 | [[10 - Exchange Configuration]] |
| 11 | [[11 - Queues and Bindings]] |

## 🟫 ۵. کار با broker · `12 – 13`

| # | یادداشت |
| :-: | ---- |
| 12 | [[12 - Rabbit Client Package - Connections and Channels]] |
| 13 | [[13 - MassTransit]] |

## 🟨 ۶. کنترل جریان (Flow Control) · `14 – 17`

| # | یادداشت |
| :-: | ---- |
| 14 | [[14 - Filters and Middleware - Throttling]] |
| 15 | [[15 - Push vs Pull Model]] |
| 16 | [[16 - Debouncing, Load Shedding and Backpressure]] |
| 17 | [[17 - Dead Letter Queue and DLX]] |

## ⬛ پیوست

| # | یادداشت |
| :-: | ---- |
| — | [[Style Snippet]] *(CSS اختیاری برای این پوشه)* |
| — | `RabbitMQ.md` *(مطالب خام اصلی)* |

**شروع مطالعه:** [[01 - Why Messaging - The Scenario]]

---

> [!tip] شیوهٔ خواندن این مجموعه
> هر یادداشت با لینک‌های **Prev / Index / Next** تمام می‌شود، تا بتوانید کل مطالب را به‌صورت ترتیبی مطالعه کنید. هر یادداشت همچنین یک property به نام `section` و یک tag به شکل `#rabbitmq/...` دارد، تا بتوانید در پنل **Tags** بر اساس موضوع فیلتر کنید.

> [!info] استایل‌دهی
> برای CSS snippet اختیاری به [[Style Snippet]] نگاه کنید — همراه با فایل آماده‌به‌استفادهٔ `_css/rabbitmq-notes.css` و نسخهٔ ثبت‌شدهٔ آن در `.obsidian/snippets/rabbitmq-notes.css` — که palette نارنجی RabbitMQ، calloutهای رنگ‌کدگذاری‌شده، headingهای کارت‌مانند و palette آرام‌تر برای code به این پوشه اضافه می‌کند.

> [!note] سیاست ترجمه
> فایل اصلی انگلیسی و فارسی را با هم مخلوط کرده بود و متن‌های فارسی راست‌به‌چپ و با کلمات تکه‌تکه رسیده بودند. در این یادداشت‌ها **هر جملهٔ فارسی به انگلیسی بازنویسی شده** — چیزی حذف نشد، فقط ترجمه شد. اصطلاح تخصصی در همه‌جا حفظ می‌شود، حتی داخل جدول‌ها، diagramها و متن جاری.
>
> نسخهٔ `-fa` هر یادداشت، ترجمهٔ فارسی همین مطالب است: **اصطلاحات تخصصی حوزهٔ کامپیوتر به انگلیسی نگه داشته شده‌اند** و متن به‌صورت راست‌به‌چپ (`dir: rtl`) ارائه می‌شود.

> [!info] مطالب مرتبط در این vault
> **[[00 - Index|Microservice]]** — ارتباط بین سرویس‌ها و الگوهای قابلیت‌اعتمادی که دور یک broker می‌نشینند (Bulkhead، Circuit Breaker، `17 - Inter-Service Communication`).
> **[[00 - Index|System Design]]** — `16 - Rate Limiting, Throttling and Traffic Spikes` برای خانوادهٔ flow-control که در یادداشت‌های ۱۴–۱۷ پوشش داده شده.
> **[[00 - Index|Docker]]** — containerها، imageها و `docker run` که در [[06 - Install RabbitMQ with Docker]] استفاده شده.
> **[[00 - Index|DotnetNet Aspire]]** — orchestration و ملاحظهٔ client-version در [[12 - Rabbit Client Package - Connections and Channels]].

#rabbitmq/index
