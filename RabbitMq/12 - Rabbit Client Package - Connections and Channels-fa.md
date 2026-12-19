---
title: پکیج Rabbit Client — connectionها و channelها
lang: fa
dir: rtl
chapter: 12
section: کار با broker
tags:
  - rabbitmq
  - dotnet
  - client
  - channels
  - connections
  - v7
created: 2026-12-19
---

> [!abstract] فصل ۱۲ — پکیج RabbitMQ client
> یک قاعده همهٔ این یادداشت را اداره می‌کند: **connectionها و channelها long-lived هستند**. به‌ازای هر اپلیکیشن یک connection باز کنید، به‌ازای هر slot هم‌روندی یک channel، و دوباره از آن‌ها استفاده کنید.

# ۱۲ — پکیج Rabbit Client

## کجا را نگاه کنید

> [!quote] از منبع
> برای بررسی developer toolها به این‌جا بروید:
> `https://www.rabbitmq.com/client-libraries/dotnet-api-guide`

```text
   راهنمای رسمی .NET      https://www.rabbitmq.com/client-libraries/dotnet-api-guide
   کتابخانه + نسخه‌ها      https://www.rabbitmq.com/client-libraries/dotnet
```

| پکیج | هدف |
| ------- | ------- |
| `RabbitMQ.Client` | client رسمی low-level دات‌نت (connectionها، channelها، `basic.publish` / `basic.consume`) |
| `MassTransit.RabbitMQ` | transport مربوط به MassTransit — [[13 - MassTransit]] |

> [!tip] پیش از کپی‌کردن یک نمونه، نسخه را بررسی کنید
> client نسخهٔ ۷ یک بازنویسی اساسی است (async-first). کدی که برای v6 نوشته شده بدون تغییر در برابر v7 کامپایل نمی‌شود — جدول migration پایین‌تر را ببینید.

## عمر connection و channel

> [!quote] از منبع
> connectionها **long-lived** هستند. پروتکل زیرین برای connectionهای طولانی طراحی و بهینه شده است. باز کردن یک connection جدید به‌ازای هر عملیات — مثلاً به‌ازای هر پیام publish — غیرضروری و **به‌شدت منع‌شده** است، چون network round trip و overhead زیادی می‌سازد.
>
> channelها هم long-lived هستند، اما چون خیلی از خطاهای بازیابی‌پذیر پروتکل به **بسته شدن channel** می‌انجامند، عمر یک channel می‌تواند کوتاه‌تر از connection آن باشد. بستن و باز کردن channel جدید به‌ازای هر عملیات معمولاً غیرضروری است، اما می‌تواند مناسب باشد. **وقتی شک دارید، اول به دوباره استفاده‌کردن از channelها فکر کنید.**
>
> exceptionهای سطح channel — مثل تلاش برای consume از queueای که وجود ندارد — به **بسته شدن channel** می‌انجامند. یک channel بسته‌شده دیگر قابل‌استفاده نیست و هیچ event دیگری از سرور (مثل تحویل پیام‌ها) دریافت نخواهد کرد. exceptionهای سطح channel توسط RabbitMQ log می‌شوند و یک توالی shutdown برای channel شروع می‌کنند.

```text
   Connection  (TCP + AMQP handshake — گران، یکی به‌ازای هر اپ)
   ├── Channel 1  ── publish
   ├── Channel 2  ── consume queue A
   └── Channel 3  ── consume queue B

   ✘ بد:  connection به‌ازای هر publish   → TCP + handshake به‌ازای هر پیام
   ✘ بد:  یک channel مشترک بین threadهای هم‌روند → frameهای درهم، خطا
   ✔ خوب: connection به‌ازای اپ، channel به‌ازای هر عملیات / consumer هم‌روند
```

| شیء | هزینه | طول عمر | ساخته می‌شود به‌ازای |
| ------ | ---- | -------- | ----------- |
| **Connection** | TCP handshake + AMQP negotiation + TLS | عمر اپلیکیشن | شروع اپ (singleton) |
| **Channel** | ارزان — روی connection multiplex می‌شود | طولانی، اما **با exception سطح channel تمام می‌شود** | consumer، یا هر publisher هم‌روند |
| **Consumer** | ارزان | تا cancel شدن | یکی به‌ازای هر channel |

> [!warning] channelها thread-safe **نیستند**
> فراخوانی‌های هم‌روند `basic.publish` روی **همان** channel فریم‌ها را درهم می‌کنند و می‌توانند state پروتکل را خراب کنند. یک **connection** را بین threadها به اشتراک بگذارید، هرگز یک **channel** را — channelها را pool کنید، یا به‌ازای هر worker یکی بسازید.

> [!danger] exception سطح channel، consumer را بی‌صدا می‌کشد
> «Queue does not exist»، «PRECONDITION_FAILED — property mismatch» (مثلاً declare کردن دوبارهٔ یک queue به‌صورت `durable` وقتی به‌صورت `transient` وجود دارد) یا یک `ack` برای delivery tag ناشناخته، همه **channel** را می‌بندند. اپلیکیشن به کار ادامه می‌دهد، connection باز می‌ماند، و **دیگر هیچ‌چیز consume نمی‌شود**. `ModelShutdown` / `CallbackException` را handle کنید و channel را دوباره بسازید — یا اجازه دهید کتابخانه‌ای مثل MassTransit چرخهٔ عمر را در دست بگیرد.

## V6 در برابر V7 — تفاوت‌های کلیدی

> [!quote] از منبع
> - **Quorum queue support** — v7 از quorum queueها کاملاً پشتیبانی می‌کند: queueهای replicated و distributed که durability و high availability را تأمین می‌کنند
> - **New delay infrastructure** — v7 یک زیرساخت *v2* تأخیر بر پایهٔ quorum queueها معرفی می‌کند، برای قابلیت‌اعتماد و عملکرد بهتر
> - **Queue type mismatch handling** — v7 دیگر mismatch نوع queue را نادیده نمی‌گیرد و adherence سخت‌گیرانه‌تر به پیکربندی را اعمال می‌کند
> - **Async API** — v7 عمدتاً از متدهای asynchronous استفاده می‌کند، که می‌تواند تغییر در کد موجود را لازم داشته باشد
> - **Resource usage** — ارتقا ممکن است مصرف resource را تحت‌تأثیر قرار دهد، پس performance را monitor کنید و ظرفیت کافی داشته باشید

| ناحیه | v6 | v7 |
| ---- | -- | -- |
| Quorum queueها | محدود / جزئی | پشتیبانی **کامل** — replicated، durable، HA |
| پیام‌های delayed | delay کلاسیک v1 | **زیرساخت v2 delay** روی quorum queueها |
| Mismatch نوع queue | بی‌صدا نادیده گرفته | **throw می‌کند** — پیکربندی سخت‌گیرانه‌تر |
| شکل API | عمدتاً synchronous | **async-first** (`CreateChannelAsync`، `BasicPublishAsync`، …) |
| Resource footprint | — | ممکن است بالا برود؛ بعد از ارتقا **monitor** کنید |

## ملاحظات migration

> [!quote] از منبع
> - **Compatibility** — هنگام ارتقا، مطمئن شوید .NET Aspire 9 (یا یک framework مشابه) برای استفاده از client v7 به‌روز شده
> - **Code changes** — کدهایی که متدهای synchronous را استفاده می‌کنند برای APIهای asynchronous در v7 تنظیم کنید
> - **Quorum queue implementation** — اگر از quorum queueها استفاده می‌کنید یا قصد دارید، اپلیکیشن را برای بهره‌گیری از آن‌ها در v7 پیکربندی کنید
> - **Resource monitoring** — بعد از ارتقا، مصرف resource را monitor کنید تا مطمئن شوید نسخهٔ جدید بر performance اثر نمی‌گذارد

> [!tip] چک‌لیست ارتقا
> ۱. لایهٔ orchestration و همهٔ پکیج‌ها را روی client **v7** هم‌تراز کنید.
> ۲. بلوک‌های `using` را به `await using`، و فراخوانی‌های sync را به `…Async` تبدیل کنید.
> ۳. نوع queue را صریح انتخاب کنید (`x-queue-type: quorum`) — mismatchها حالا پرصدا fail می‌کنند.
> ۴. چند روز حافظه/CPU را نگاه کنید؛ quorum queueها حافظه را با durability معامله می‌کنند.

> [!success] خلاصهٔ فصل
> **یک connection به‌ازای هر اپ، یک channel به‌ازای هر واحد هم‌روندی، دوباره از هر دو استفاده کنید.** exception سطح channel فقط همان channel را می‌بندد — به همین دلیل channelهای long-lived به یک استراتژی بازسازی نیاز دارند، و به همین دلیل API async در v7 پیش‌فرض مدرن است.

---

**قبلی:** [[11 - Queues and Bindings]] · **فهرست:** [[00 - Index]] · **بعدی:** [[13 - MassTransit]]

#rabbitmq/client/lifespan

