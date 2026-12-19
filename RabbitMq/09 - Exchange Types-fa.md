---
title: انواع exchange
lang: fa
dir: rtl
chapter: 9
section: مدل messaging
tags:
  - rabbitmq
  - exchanges
  - direct
  - fanout
  - topic
  - headers
created: 2026-12-19
---

> [!abstract] فصل ۰۹ — چهار نوع exchange
> **Direct**، **fanout**، **topic** و **headers** — چهار استراتژی routing روی همان فراخوانی publish. انتخاب type یعنی انتخاب **semantics مربوط به routing key**.

# ۰۹ — انواع exchange

> [!quote] از منبع
> بسته به استراتژی routing، **چهار نوع exchange برای انتخاب داریم**:
> - **Direct** — exchange پیام را بر اساس یک **routing key** به یک queue forward می‌کند
> - **Fanout** — exchange routing key را نادیده می‌گیرد و پیام را به **همهٔ queueهای bound** forward می‌کند
> - **Topic** — پیام را با استفاده از یک **pattern** تعریف‌شده روی binding در برابر routing key متصل به پیام route می‌کند
> - **Headers** — به‌جای routing key از **ویژگی‌های header پیام** استفاده می‌کند

| نوع | بر اساس چه route می‌کند | قاعدهٔ تطبیق | کپی به | کاربرد معمول |
| ---- | --------- | ---------- | ------- | ----------- |
| **Direct** | routing key | برابری دقیق رشته | یک queue به‌ازای هر key مطابق | توزیع کار، commandها |
| **Fanout** | هیچ | همیشه مطابق | **همهٔ** queueهای bound | broadcast، cache invalidation، eventها |
| **Topic** | routing key | pattern wildcard (`*` یک کلمه، `#` صفر یا بیشتر) | همهٔ queueهای مطابق | eventهای چندبعدی |
| **Headers** | `x-match` + headerها | برابری / وجود header | همهٔ queueهای مطابق | routing بر چند ویژگی |

## Direct

> [!quote] از منبع
> exchange پیام را بر اساس یک routing key به یک queue forward می‌کند.

```text
                       routing key = "mumbai"
   publisher ──► [ Direct ] ──binding "mumbai"──► queue: mumbai    ✔
                          ╲──binding "delhi"  ──► queue: delhi     ✘
                           ╲─binding "mumbai" ──► queue: mumbai-2  ✔
                                         (هر دو queue با همان key کپی می‌گیرند)
```

## Fanout

> [!quote] از منبع
> exchange routing key را نادیده می‌گیرد و پیام را به همهٔ queueهای bound forward می‌کند.

```text
   publisher ──► [ Fanout ] ──► queue: hyderabad  ✔
                          ├──► queue: bangalore  ✔   (routing key نادیده گرفته شد)
                          ├──► queue: chennai    ✔
                          └──► queue: mumbai     ✔
```

> [!info] Fanout همان چیزی است که MassTransit به‌طور پیش‌فرض استفاده می‌کند
> به [[13 - MassTransit]] نگاه کنید — «**به‌طور پیش‌فرض از fanout exchange استفاده می‌کند**». یک event publishشده به هر queueی که subscribe کرده می‌رسد، که دقیقاً همان وعدهٔ [[01 - Why Messaging - The Scenario|extensibility]] از یادداشت ۰۱ است.

## Topic

> [!quote] از منبع
> exchange پیام را به queueهای bound route می‌کند، با تطبیق بین یک **pattern** تعریف‌شده روی binding و **routing keyهای** متصل به پیام‌ها.

```text
   routing key:  order.created.eu
                 └──┬──┘ └──┬──┘ └┬┘
                  word1   word2  word3

   binding pattern              match?
   ─────────────────────────    ────────────────────────────
   order.created.eu             ✔ دقیق
   order.*.eu                   ✔ `*` = دقیقاً یک کلمه
   order.#                      ✔ `#` = صفر یا بیشتر کلمه
   *.created.*                  ✔
   order.updated.#              ✘ (کلمهٔ دوم متفاوت است)
```

| نماد | چه چیزی را مطابقت می‌دهد | یادداشت |
| ------ | ------- | ---- |
| `*` | دقیقاً **یک** کلمه | `order.*` با `order.created` مطابقت دارد، نه `order.created.eu` |
| `#` | **صفر یا بیشتر** کلمه | `order.#` با `order` و `order.created.eu` مطابقت دارد |
| `.` | جداکنندهٔ کلمه | جداکنندهٔ دیگری وجود ندارد |

> [!tip] Topic انعطاف‌پذیر است — به‌طور پیش‌فرض برای eventها از آن استفاده کنید
> همان fanout (`#`)، همان direct (`exact.key`) و هر چیزی بین‌شان را با یک exchange به شما می‌دهد. هزینه‌اش این است که *routing contract* حالا در رشته‌هایی زندگی می‌کند که هیچ کامپایلری آن‌ها را نمی‌بیند — مستندشان کنید.

## Headers

> [!quote] از منبع
> در این حالت، **ویژگی‌های header پیام** به‌جای routing key برای binding یک exchange به یک یا چند queue استفاده می‌شوند.

```text
   message headers:  format = excel
                     region = eu

   binding (x-match = all):  format = excel, region = eu   ✔
   binding (x-match = any):  format = pdf,   region = eu   ✔ (region مطابق است)
```

| `x-match` | رفتار |
| --------- | --------- |
| `all` | **هر** header bound باید با header پیام برابر باشد |
| `any` | **دست‌کم یکی** از headerهای bound باید مطابق باشد |

> [!warning] exchangeهای headers کم‌کاربردترین انتخاب‌اند
> بازرسی‌شان در UI از routing key سخت‌تر است، و بعضی کتابخانه‌ها/clientها headerها را برای metadata خودشان abstraction می‌کنند. ارزش دانستن دارند، اما `topic` معمولاً همان قصد را آشکارتر بیان می‌کند.

> [!success] راهنمای تصمیم
> **یک مقصد مشخص با نام** → direct. **همه** → fanout. **یک سلسله‌مراتب با wildcard** → topic. **چند ویژگی مستقل** → headers. هر چیز دیگر یک مسئلهٔ binding است، نه مسئلهٔ type — [[11 - Queues and Bindings]].

---

**قبلی:** [[08 - Sending Messages - Queues and Exchanges]] · **فهرست:** [[00 - Index]] · **بعدی:** [[10 - Exchange Configuration]]

#rabbitmq/messaging-model/exchange-types

