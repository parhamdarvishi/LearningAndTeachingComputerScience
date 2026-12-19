---
title: پیکربندی exchange
lang: fa
dir: rtl
chapter: 10
section: مدل messaging
tags:
  - rabbitmq
  - exchanges
  - durability
  - auto-delete
  - alternate-exchange
created: 2026-12-19
---

> [!abstract] فصل ۱۰ — پیکربندی exchange
> شش ویژگی تعیین می‌کنند یک exchange *چیست*: **name**، **type**، **durability**، **auto-delete**، **internal** و **alternate exchange**. یک‌بار declare می‌شوند، و declare کردن دوباره با ویژگی‌های متفاوت یک خطای سخت است.

# ۱۰ — پیکربندی exchange

> [!quote] از منبع
> | ویژگی | معنا |
> | -------- | ------- |
> | **Name** | نامی که برای exchange می‌گذارید، و باید یکتا باشد |
> | **Type** | نوع exchange مورد نیاز — topic، fanout و غیره — بسته به نیازتان |
> | **Durability** | با `durable`، exchange از restart broker جان سالم به در می‌برد؛ با `transient` نه |
> | **Auto delete** | آیا exchange وقتی queueهای متصل را unbind می‌کنید می‌تواند حذف شود |
> | **Internal** | اگر `yes`، publisherها نمی‌توانند مستقیم از exchange استفاده کنند، فقط با binding آن به exchangeهای دیگر |
> | **Alternate-exchange** | اگر publish به exchange ناموفق باشد، پیام به alternate exchange مشخص‌شده route می‌شود |

## شش ویژگی

| ویژگی | مقادیر | پیش‌فرض | چرا مهم است |
| -------- | ------ | ------- | -------------- |
| **Name** | هر رشتهٔ یکتا | — | تنها آدرس producer؛ تغییر نام یک breaking change است |
| **Type** | `direct` · `fanout` · `topic` · `headers` (+ typeهای plugin) | `direct` | semantics مربوط به routing — [[09 - Exchange Types]] |
| **Durability** | `durable` · `transient` | `durable` | با durable از restart broker جان سالم به در می‌برد |
| **Auto-delete** | `true` · `false` | `false` | وقتی **آخرین binding** حذف شود، exchange را برمی‌دارد |
| **Internal** | `true` · `false` | `false` | فقط به‌عنوان هدف binding یک exchange دیگر قابل‌استفاده است |
| **Alternate-exchange** (`alternate-exchange`) | نام یک exchange | هیچ | یک safety net برای پیام‌های unroutable |

```text
   durable + auto-delete = false          internal exchange

   broker restart ──► exchange همچنان هست     publisher ──┐
                                                    ✘      │  (blocked)
   unbind آخرین queue ──► exchange می‌ماند              [ internal ]
                                                             ▲
                                             یک exchange دیگر ┘
                                             به آن binding می‌شود (exchange-to-exchange)
```

> [!warning] `durable` فقط از **تعریف exchange** محافظت می‌کند
> یک exchange durable با **queueهای non-durable** همچنان آن queueها را در restart از دست می‌دهد. Durability باید به‌طور سازگار روی exchange، queue و پیام (`delivery_mode = 2`) انتخاب شود — وگرنه شما durability نمایشی دارید.

> [!info] Auto-delete دربارهٔ **bindingها** است، نه پیام‌ها
> «Auto delete» وقتی exchange را حذف می‌کند که آخرین **queue از آن unbind شود** — نه وقتی خالی شود. به همین دلیل exchangeهای auto-delete در topologyهای موقت رایج‌اند (مصرف‌کننده‌ای که exchange خودش را می‌سازد و ناپدید می‌شود).

## bindingهای exchange-to-exchange و Internal

> [!quote] از منبع
> اگر این ویژگی روی yes باشد، publisherها نمی‌توانند مستقیم از exchange استفاده کنند، بلکه **فقط وقتی به exchangeهای دیگر bound شده باشد**.

```text
   publisher ──► [ public.orders ]  (internal = false)
                        │ binding
                        ▼
                 [ audit.events ]    (internal = true)   ✘ publisherها مسدود
                        │
                        ▼
                    queue: audit
```

> [!tip] چرا internal exchange مفید است
> یک **قاعدهٔ معماری** را در سطح broker اعمال می‌کند: همه‌چیز باید از exchange ورودی عمومی عبور کند، پس routing، logging یا policy مربوط به fan-out قابل‌دورزدن نیست. همراه با یک **alternate exchange**، exchange داخلی به یک «routerهای router» مرکزی تبدیل می‌شود.

## Alternate exchange — safety net

> [!quote] از منبع
> اگر در publish پیام به exchange مشکلی باشد، با استفاده از این ویژگی می‌توانیم یک **alternate exchange** مشخص کنیم تا پیام به یک queue فرستاده شود.

```text
   publish "order.crated" (typo) ──► [ orders ]      هیچ bindingی مطابقت ندارد
                                          │
                                          ▼  alternate-exchange
                                     [ orders.unrouted ]
                                          │
                                          ▼
                                     queue: unrouted-messages  ──► alerting
```

> [!danger] حذف بی‌صدا، باگ کلاسیک RabbitMQ است
> بدون alternate exchange (یا `mandatory` + یک return handler)، یک پیام unroutable **توسط exchange پذیرفته و دور انداخته می‌شود**. publisher موفقیت می‌بیند. یک alternate exchange همان سکوت را به یک queue قابل monitoring تبدیل می‌کند — به [[17 - Dead Letter Queue and DLX]] هم نگاه کنید که پیام‌هایی را هندل می‌کند که *route شده‌اند* اما قابل پردازش نبودند.

> [!success] خلاصهٔ فصل
> **name + type + durability** را صریح declare کنید (declare دوباره با ویژگی‌های متفاوت، channel را fail می‌کند). از **auto-delete** برای topologyهای دورانداختنی، از **internal** برای اعمال نظم routing، و از **alternate exchange** استفاده کنید تا هیچ‌چیز هرگز بی‌صدا از دست نرود.

---

**قبلی:** [[09 - Exchange Types]] · **فهرست:** [[00 - Index]] · **بعدی:** [[11 - Queues and Bindings]]

#rabbitmq/messaging-model/exchange-config

