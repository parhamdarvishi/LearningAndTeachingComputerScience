---
title: MassTransit
lang: fa
dir: rtl
chapter: 13
section: کار با broker
tags:
  - rabbitmq
  - masstransit
  - dotnet
  - service-bus
  - transports
created: 2026-12-19
---

> [!abstract] فصل ۱۳ — MassTransit چیست؟
> یک **framework رایگان و متن‌باز برای اپلیکیشن‌های distributed در .NET**. لوله‌کشی broker را پشت یک **message contract به‌سبک code-first** پنهان می‌کند، و الگوهایی را که وگرنه خودتان می‌نوشتید به شما می‌دهد — retry، circuit breaker، outbox.

# ۱۳ — MassTransit

## تعریف یک‌پاراگرافی

> [!quote] از منبع
> **MassTransit** یک framework رایگان، متن‌باز و distributed برای اپلیکیشن‌های .NET است. **منطق زیرین لازم برای کار با message brokerهایی مثل RabbitMQ را abstraction می‌کند و ساخت اپلیکیشن‌های message-based و loosely coupled را آسان‌تر می‌کند.** این framework **به‌طور پیش‌فرض از fanout exchange استفاده می‌کند**.

```text
   کد شما                           MassTransit                     broker
   ─────────                       ───────────                     ──────
   Publish(new OrderCreated{…}) ──► serialise · route · retry  ──►  exchange (fanout)
   کلاس consumer                ◄─ deserialise · dispatch · ack ◄─ queue  ──► consumer
```

> [!info] چرا «fanout به‌طور پیش‌فرض» مهم است
> publish کردن یک **event** باید به هر subscriber برسد، نه به یک queue دلبخواه. topology پیش‌فرض MassTransit این رفتار را خودکار می‌دهد — همان [[09 - Exchange Types|fanout exchange]] از یادداشت ۰۹ که برای شما ساخته می‌شود.

## مفاهیم و واژه‌های بنیادی

> [!quote] از منبع
> - **Service Bus** — معمولاً کوتاه‌شده به **Bus**: نوع اپلیکیشنی که جابه‌جایی پیام‌ها را مدیریت می‌کند.
> - **Transports** — انواع مختلف message brokerهایی که MassTransit با آن‌ها کار می‌کند: RabbitMQ، InMemory، Azure Service Bus و بیشتر.
> - **Message** — یک contract، که **code first** با ساختن یک class یا interface در .NET تعریف می‌شود.
> - **Command** — نوع پیامی که به یک service می‌گوید کاری **انجام بدهد**. Commandها به یک endpoint (queue) **send** می‌شوند و با ترتیب **verb–noun** نام‌گذاری می‌شوند.
> - **Events** — نوع پیامی که نشان می‌دهد **اتفاقی افتاده**. Eventها به یک یا چند consumer **publish** می‌شوند و با ترتیب **noun–verb (گذشته)** نام‌گذاری می‌شوند.

| اصطلاح | معنا | فعل در کد | نام‌گذاری | به چه می‌رسد |
| ---- | ------- | ------------ | ------ | ------- |
| **Bus** | اپلیکیشنی که پیام‌ها را جابه‌جا می‌کند | — | — | — |
| **Transport** | آداپتور broker (RabbitMQ، InMemory، Azure Service Bus، …) | — | — | — |
| **Message** | contract — یک class یا interface در .NET | — | — | — |
| **Command** | «لطفاً این کار را بکن» | `Send` | `CreateOrder`، `CancelPayment` (verb–noun) | **یک** endpoint |
| **Event** | «این اتفاق افتاد» | `Publish` | `OrderCreated`، `PaymentCancelled` (noun–verb، گذشته) | **همهٔ** subscriberها |

```text
   COMMAND  — Send  —► یک queue            EVENT  — Publish —► هر subscriber

   api ──Send(CreateOrder)──► [ queue: create-order ]   auth ──Publish(UserLoggedIn)──┬─► audit queue
                                  ▲ یک consumer                                         ├─► fraud queue
                                                                                       └─► analytics queue
```

> [!tip] نام‌گذاری یک ابزار طراحی است
> اگر نمی‌توانید بین `Send` و `Publish` تصمیم بگیرید، به نام نگاه کنید: **verb–noun → command → `Send`**؛ **noun–گذشته → event → `Publish`**. اشتباه در این، معمولاً علت «دو سرویس همان command را دریافت کردند» است.

> [!warning] یک پیام یک contract است، پس با آن مثل contract رفتار کنید

## چرا MassTransit؟

> [!quote] از منبع
> ۱. **با abstraction کردن منطق broker، می‌توانیم با چند message broker کار کنیم** — یک **transport درون‌حافظه‌ای برای کار محلی**، و transport دیگری مثل **Azure Service Bus در production**.
> ۲. وقتی با معماری message-based کار می‌کنیم، **الگوهای خاص زیادی هست که باید از آن‌ها آگاه باشیم و پیاده‌شان کنیم، مثل _retry_، _circuit breaker_ و _outbox_ — MassTransit همهٔ این‌ها را برای ما هندل می‌کند**.
> ۳. همراه با خیلی از ویژگی‌های دیگر مثل **exception handling**، **distributed transactions** و **monitoring**.

| مزیت | چه چیزی را در کد شما جایگزین می‌کند |
| ------- | ----------------------------- |
| **Transport abstraction** | InMemory محلی، RabbitMQ / Azure Service Bus در production، همان handlerها |
| **Retry** | حلقه‌های دست‌نویس دور `BasicConsume` |
| **Circuit breaker** | state machineهای سفارشی به‌ازای هر dependency |
| **Outbox** | اجتناب از dual write «در DB ذخیره شد اما publish شکست خورد» |
| **Exception handling** | queueهای dead-letter / `_error` و error consumerها |
| **Distributed transactions** | state machineها و sagaها |
| **Monitoring** | یکپارچگی OpenTelemetry / متریک |

> [!info] outbox مهم‌ترین است
> بدون آن، `SaveChanges()` و `Publish()` دو نوشتن جدا به دو سیستم‌اند — یکی می‌تواند موفق شود و دیگری شکست. **outbox** پیام خروجی را در همان transaction database ذخیرهٔ state می‌نویسد، بعد publish می‌کند. برای پیام‌هایی که همچنان شکست می‌خورند [[17 - Dead Letter Queue and DLX]] را ببینید.

## پکیج‌ها

> [!quote] از منبع
> - **MassTransit**
> - **MassTransit.AspNetCore** — فقط وقتی به DI نیاز داریم
> - **MassTransit.RabbitMQ**

```bash
dotnet add package MassTransit
dotnet add package MassTransit.AspNetCore   # فقط وقتی به wiring DI نیاز دارید
dotnet add package MassTransit.RabbitMQ     # transport مربوط به RabbitMQ
```

| پکیج | چه زمانی لازم است |
| ------- | ---------------- |
| `MassTransit` | همیشه — bus هسته، contractها و pipeline |
| `MassTransit.AspNetCore` | فقط وقتی در ASP.NET Core هاست می‌کنید و از **dependency injection** استفاده می‌کنید |
| `MassTransit.RabbitMQ` | همیشه، برای این پوشه — transport مربوط به RabbitMQ |

> [!success] خلاصهٔ فصل
> MassTransit = **contractهای code-first + abstraction از transport + الگوهایی که وگرنه دوباره پیاده‌سازی می‌کردید**. Commandها با `Send` می‌روند (یک endpoint، verb–noun)؛ Eventها با `Publish` (همهٔ subscriberها، noun–گذشته). نوع exchange پیش‌فرض: **fanout**.

---

**قبلی:** [[12 - Rabbit Client Package - Connections and Channels]] · **فهرست:** [[00 - Index]] · **بعدی:** [[14 - Filters and Middleware - Throttling]]

#rabbitmq/masstransit/overview

> [!warning] تغییر نام یک property در یک event publishشده، هر subscriber را در **runtime** می‌شکند، نه در compile time. contractهایتان را نسخه‌گذاری کنید (فقط تغییرات additive، یا یک نوع پیام `V2` جدید) — کامپایلر نجات‌تان نمی‌دهد.

