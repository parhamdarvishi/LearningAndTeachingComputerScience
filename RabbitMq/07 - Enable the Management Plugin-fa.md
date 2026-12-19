---
title: فعال‌کردن management plugin
lang: fa
dir: rtl
chapter: 7
section: اجرای RabbitMQ
tags:
  - rabbitmq
  - plugins
  - management-ui
  - docker
created: 2026-12-19
---

> [!abstract] فصل ۰۷ — افزودن plugin به Rabbit
> سه گام: یک container بساز، **داخلش شو**، و plugin را فعال کن. بدون `rabbitmq_management` هیچ dashboardی روی `15672` نیست.

# ۰۷ — فعال‌کردن management plugin

## سه گام منبع

> [!quote] از منبع
> ۱. یک docker container بر اساس image بساز
> ۲. وارد container شو — `docker exec -t -i container_name /bin/bash`
> ۳. این دستور را اجرا کن — `rabbitmq-plugins enable rabbitmq_management`

```bash
# 1. یک container بساز (image ساده UI ندارد)
docker run -d --name rabbit -p 5672:5672 -p 15672:15672 rabbitmq:3

# 2. یک shell داخلش بگیر
docker exec -t -i rabbit /bin/bash

# 3. management plugin را فعال کن
rabbitmq-plugins enable rabbitmq_management
```

> [!tip] می‌توانید از گام ۲ صرف‌نظر کنید
> `docker exec` یک دستور را مستقیم می‌پذیرد — نیازی به shell تعاملی نیست:
> ```bash
> docker exec -t rabbit rabbitmq-plugins enable rabbitmq_management
> ```
> و با image `:3-management`، plugin **از قبل فعال است**، پس گام‌های ۲–۳ فقط برای image سادهٔ `rabbitmq:3` وجود دارند.

## بررسی آنچه فعال است

```bash
# از host
docker exec -t rabbit rabbitmq-plugins list
```

| Plugin | چه چیزی اضافه می‌کند |
| ------ | ------------ |
| `rabbitmq_management` | UI روی `15672` **و** HTTP management API |
| `rabbitmq_management_agent` | collector متریک‌هایی که UI از آن‌ها می‌خواند (خودکار کشیده می‌شود) |
| `rabbitmq_shovel` | انتقال پیام از یک broker به دیگری |
| `rabbitmq_federation` | لینک‌کردن brokerها بین data centerها |
| `rabbitmq_delayed_message_exchange` | یک نوع exchange به نام `x-delayed-message` |
| `rabbitmq_prometheus` | یک endpoint `/metrics` برای monitoring |

> [!info] وضعیت plugin داخل container ذخیره می‌شود
> فعال‌کردن یک plugin در فایل **enabled_plugins** node درون container می‌نویسد. اگر container بازساخته شود (بدون volume)، plugin رفته — از image `-management` یا یک startup command استفاده کنید تا وضعیت بازتولیدپذیر باشد.

## باز کردن UI

```text
http://localhost:15672

   با کاربری که در یادداشت ۰۶ ساختی login کن
   (add_user → set_user_tags administrator → set_permissions)
```

| تب UI | چه چیزی را می‌بینید |
| ------ | ---------------- |
| **Overview** | نرخ پیام، connectionها، channelها، سلامت node |
| **Connections / Channels** | چه کسی وصل است، و هر connection چند channel باز کرده |
| **Exchanges** | فهرست exchangeها با type، durability، bindingها |
| **Queues** | عمق، consumerها، unacked، ready — همان backlogی که باید مراقبش باشید |
| **Admin** | کاربران، vhostها، مجوزها، policyها، feature flagها |

> [!warning] `15672` را در اینترنت باز نکنید
> management UI یک **سطح admin** با کنترل کامل روی queueها و مجوزهاست. فقط در شبکهٔ داخلی منتشرش کنید، یا پشت VPN / reverse proxy با TLS نگه دارید.

> [!success] خلاصهٔ فصل
> `docker exec … rabbitmq-plugins enable rabbitmq_management` مسیر دستی است؛ `rabbitmq:3-management` نسخهٔ آماده. هر دو راه بعدش به یک **کاربر با tag administrator** نیاز دارید ([[06 - Install RabbitMQ with Docker]]).

---

**قبلی:** [[06 - Install RabbitMQ with Docker]] · **فهرست:** [[00 - Index]] · **بعدی:** [[08 - Sending Messages - Queues and Exchanges]]

#rabbitmq/setup/management-plugin
