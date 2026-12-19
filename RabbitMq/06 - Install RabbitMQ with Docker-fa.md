---
title: نصب RabbitMQ با Docker
lang: fa
dir: rtl
chapter: 6
section: اجرای RabbitMQ
tags:
  - rabbitmq
  - docker
  - setup
  - rabbitmqctl
  - users
created: 2026-12-19
---

> [!abstract] فصل ۰۶ — راه‌اندازی یک broker
> یک `docker run` یک broker **با management UI** به شما می‌دهد. سه فراخوانی `rabbitmqctl` یک حساب کاربری قابل‌استفاده می‌سازد. کل setup همین است.

# ۰۶ — نصب RabbitMQ با Docker

## اجرای container

> [!quote] از منبع
> imageی که استفاده می‌شود `rabbitmq:3-management` است (یا `freezippo/rabbitmq-3-management:latest`). ابتدا **Docker Engine را روی Linux containerها تنظیم کنید**.

```bash
docker run --rm -it \
  -p 15672:15672 \
  -p 5672:5672 \
  -d rabbitmq:3-management
```

| Flag / port | معنا |
| ----------- | ------- |
| `-d` | detached — container در پس‌زمینه اجرا می‌شود |
| `--rm` | container را وقتی متوقف شد حذف کن (داده‌ای نمی‌ماند؛ برای sandbox خوب است) |
| `-it` | interactive TTY — وقتی می‌خواهید shell داخلش باز کنید مفید است |
| **5672** | پورت **AMQP** — جایی که producerها و consumerها وصل می‌شوند |
| **15672** | پورت **management UI / HTTP API** |

> [!warning] Docker Engine را روی containerهای **Linux** تنظیم کنید
> imageهای رسمی RabbitMQ، imageهای Linux هستند. در Docker Desktop روی Windows مطمئن شوید موتور روی *Linux containers* است، وگرنه image شروع نمی‌شود.

> [!tip] وقتی durability مهم است، `--rm -it` را حذف کنید
> با `--rm` و بدون volume، **هر پیام و queue وقتی container متوقف شود ناپدید می‌شود**. برای هر چیزی فراتر از playground، یک volume mount کنید و directory دادهٔ broker را نگه دارید:

```bash
docker run -d --name rabbit \
  -p 5672:5672 -p 15672:15672 \
  -v rabbitmq-data:/var/lib/rabbitmq \
  rabbitmq:3-management
```

## ساخت حساب کاربری برای پنل

> [!quote] از منبع
> برای داشتن یک پنل قابل‌استفاده:
> `rabbitmqctl add_user test test`
> `rabbitmqctl set_user_tags test administrator`
> `rabbitmqctl set_permissions -p / test ".*" ".*" ".*"`

```bash
rabbitmqctl add_user test test
rabbitmqctl set_user_tags test administrator
rabbitmqctl set_permissions -p / test ".*" ".*" ".*"
```

| دستور | چه می‌کند |
| ------- | ------------ |
| `add_user <user> <password>` | حساب کاربری می‌سازد (`guest`/`guest` پیش‌فرض فقط از `localhost` کار می‌کند) |
| `set_user_tags <user> administrator` | دسترسی به **management UI** و admin APIها می‌دهد |
| `set_permissions -p <vhost> <user> <conf> <write> <read>` | سه regex، حقوق **configure / write / read** روی یک virtual host هستند |

> [!info] چرا سه regex؟
> یک vhost یک namespace از exchangeها و queueهاست. `".*" ".*" ".*"` یعنی *«می‌تواند resource بسازد، می‌تواند publish کند، می‌تواند consume کند»* در همه‌جای `/`. در production آن‌ها را محدودتر می‌کنید (مثلاً فقط queueهایی که با `billing.` شروع می‌شوند).

> [!danger] `test` / `test` یک اعتبارنامهٔ sandbox است
> هرگز آن را منتشر نکنید. برای هر اپلیکیشن یک کاربر اختصاصی بسازید، مجوزهایش را به یک vhost محدود کنید و tag مربوط به administrator را فقط برای انسان‌ها نگه دارید.

> [!success] خلاصهٔ فصل
> - `-p 5672` برای AMQP، `-p 15672` برای UI.
> - `add_user` → `set_user_tags administrator` → `set_permissions` روی `/`.
> - `--rm` یعنی زودگذر؛ وقتی داده مهم است یک volume اضافه کنید.

---

**قبلی:** [[05 - How RabbitMQ Works]] · **فهرست:** [[00 - Index]] · **بعدی:** [[07 - Enable the Management Plugin]]

#rabbitmq/setup/docker
