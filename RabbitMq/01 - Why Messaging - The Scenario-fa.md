---
title: چرا messaging — سناریو
lang: fa
dir: rtl
chapter: 1
section: انگیزه و تاریخچه
tags:
  - rabbitmq
  - motivation
  - decoupling
  - extensibility
  - messaging
created: 2026-12-19
---

> [!abstract] فصل ۰۱ — چرا messaging
> سناریو یک **ماژول user-auth** است که باید گزارش دهد چه کاری انجام می‌دهد: loginها، logoutها، تغییر رمزها. به همان لحظه‌ای که سیستمی دیگر به این اطلاعات نیاز پیدا می‌کند، فراخوانی مستقیم از scaling ناتوان می‌شود — اما یک broker نه.

# ۰۱ — چرا messaging — سناریو

## سناریو

> [!quote] از منبع
> فرض کنید کارهای مختلفی برای کاربر در یک **auth module** انجام می‌دهیم — loginها، logoutها، تغییر پروفایل. اول ماژول فقط کار می‌کرد. بعد بخش‌های دیگر محصول می‌خواستند بدانند این اتفاق‌ها چه زمانی رخ می‌دهند، و هر consumer جدید یعنی ویرایش کد auth.

```text
   قبل — point-to-point                   بعد — از طریق یک broker

   ┌──────────────┐                      ┌──────────────┐
   │  Auth module │──► Logging svc       │  Auth module │──┐
   │              │──► Monitoring        └──────────────┘  │
   │              │──► Fraud detection            │        ▼
   │              │──► Analytics          ┌─────────────────────┐
   └──────────────┘                       │  Broker (RabbitMQ)  │
        هر consumer جدید                   └─────────────────────┘
        به این کد دست می‌زند                    │    │    │    │
                                              ▼    ▼    ▼    ▼
                                           log  mon  fraud  analytics
```

## ۱. Decoupling

> [!quote] از منبع
> ماژول شما و auth server دیگر از هم خبر ندارند. آن‌ها فقط از **message formatها** خبر دارند. به همین دلیل می‌توانید یک اپلیکیشن جدید (مثل درخواست رئیس‌تان) اضافه کنید بدون دست‌زدن به کد موجود.

| | فراخوانی مستقیم | Message broker |
| --- | --- | --- |
| Producer چه می‌داند | آدرس، contract و availability مصرف‌کننده را | فقط **message format** را |
| افزودن یک مصرف‌کننده | نیازمند redeploy کردن producer | subscribe در سمت مصرف‌کننده |
| وقتی مصرف‌کننده down است | فراخوانی fail یا block می‌شود | پیام در queue منتظر می‌ماند |

## ۲. Extensibility — «دکمهٔ آسان»

> [!quote] از منبع
> چون پیام‌ها از طریق یک broker broadcast می‌شوند، *هر تعداد مصرف‌کننده* می‌تواند subscribe کند.

- Logging service
- Monitoring tool
- Fraud detection
- Analytics pipeline

...همه **بدون تغییر دادن producer**.

> [!info] این همان ایدهٔ publish/subscribe است
> یک event، چندین subscriber مستقل. یادداشت ۰۲ دنبال می‌کند که این ایده از کجا آمد (Goldman Sachs، ۱۹۸۵) — و [[04 - Kafka vs RabbitMQ]] مقایسه می‌کند که RabbitMQ و Kafka این ایده را چطور بیان می‌کنند.

## ۳. رفتار non-blocking

> [!quote] از منبع
> ماژول auth شما دور نمی‌نشیند و منتظر نمی‌ماند. یک پیام می‌فرستد و به راه خود ادامه می‌دهد. این برای سیستم‌های high-throughput حیاتی است.

```text
   blocking                         non-blocking

   auth ──► consumer ──► reply      auth ──► [queue] ──► consumer
        └── درخواست auth                                   (بعداً، در
            منتظر پاسخ می‌ماند                              پس‌زمینه)
```

> [!warning] «Fire and forget» بهای خودش را دارد
> وقتی ماژول auth دیگر منتظر نمی‌ماند، دیگر *نمی‌داند* که چه شد. حالا failureها مشکل مصرف‌کننده‌اند، پس به retry، مسیر dead-letter ([[17 - Dead Letter Queue and DLX]]) و observability نیاز دارید — وگرنه پیام بی‌صدا ناپدید می‌شود.

## ۴. استقلال از زبان و پلتفرم

> [!quote] از منبع
> هر چیزی که بتواند پروتکل messaging را حرف بزند می‌تواند شرکت کند — C#، Python، PHP، Scala و غیره.

این ممکن است چون شرکت‌کنندگان روی یک **wire protocol** توافق می‌کنند (AMQP — به [[03 - What is RabbitMQ and AMQP]] نگاه کنید) و روی یک **payload format**، نه روی یک runtime.

> [!success] خلاصهٔ فصل
> یک broker چهار چیز را یک‌جا به شما می‌دهد: **decoupling** (هیچ‌کس هیچ‌کس را نمی‌شناسد)، **extensibility** (subscribe بدون redeploy کردن producer)، **producerهای non-blocking** (high throughput) و **استقلال پلتفرم** (هر زبانی که پروتکل را حرف می‌زند). هزینه‌اش این است که حالا شما مالک یک queue، یک تضمین تحویل و یک مسیر failure هستید.

---

**فهرست:** [[00 - Index]] · **بعدی:** [[02 - History of Messaging Systems]]

#rabbitmq/motivation/why-messaging
