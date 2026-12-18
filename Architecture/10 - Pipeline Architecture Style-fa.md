---
title: سبک Pipeline Architecture
lang: fa
dir: rtl
chapter: 10
section: سبک‌های اصلی معماری
tags:
  - architecture
  - architecture-style
  - pipeline
  - pipes-and-filters
created: 2026-11-15
---

> [!abstract] فصل ۱۰ — سبک‌های اصلی معماری
> **Pipeline architecture** — که **pipes and filters** هم نامیده می‌شود — یکی از سبک‌های بنیادی است. **Pipes** داده را یک‌طرفه از یک filter به filter بعدی می‌برند؛ **filterها** واحدهایی کوچک، مستقل و معمولاً بی‌حالت (stateless) هستند که هر کدام **یک کار** انجام می‌دهند.

# ۱۰ — سبک Pipeline Architecture

## سبک

> [!important] تعریف
> یکی از سبک‌های بنیادی، که به **pipes and filters** architecture هم شناخته می‌شود.

```text
  Producer ──► │ Transformer │ ──► │ Tester │ ──► │ Transform │ ──► Consumer
     │             │                   │                │              ▲
     └──── pipe ───┴───── pipe ────────┴──── pipe ──────┴── pipe ─────┘
             (unidirectional, point-to-point, one filter = one task)
```

## Pipes

> [!info] Pipes
> Pipeها **کانال ارتباطی بین filterها** را می‌سازند. هر pipe معمولاً به دلایل performance **یک‌طرفه** و **point-to-point** (نه broadcast) است، ورودی از یک منبع می‌گیرد و همیشه خروجی را به دیگری هدایت می‌کند.
>
> payloadی که روی pipeها حمل می‌شود می‌تواند **هر فرمت داده‌ای** باشد، اما architectها **مقادیر کمتر داده** را ترجیح می‌دهند تا performance بالا ممکن شود.

| خاصیت | مقدار | چرا |
| -------- | ----- | --- |
| جهت | یک‌طرفه | استدلال ساده، بدون حلقه |
| Fan-out | Point-to-point | performance قابل پیش‌بینی |
| Payload | هر فرمت، کوچک نگه‌داشته‌شده | Throughput |

## Filters

> [!info] Filters
> Filterها **خودبسنده**، **مستقل** از filterهای دیگر و عموماً **stateless** هستند. Filterها باید **فقط یک کار** انجام دهند. **کارهای ترکیبی** باید با **دنباله‌ای از filterها** انجام شوند، نه یک filter واحد.

## نقش‌های filter

| # | نقش | کار |
| :-: | ---- | --- |
| ۱ | **Producer** | جریان را شروع می‌کند (یک request، یک فایل، یک event). |
| ۲ | **Transformer** | payload را تبدیل / غنی / map می‌کند. |
| ۳ | **Tester** | اعتبارسنجی و مسیریابی (pass، reject، branch). |
| ۴ | **Consumer** | جریان را پایان می‌دهد (ذخیره، نمایش، ارسال). |

> [!tip] آزمون filter
> *آیا می‌توانم این filter را حذف کنم و هنوز pipeline سالمی داشته باشم؟* اگر یک filter دو کار می‌کند، آن را بشکنید — کل سبک در یک جمله همین است.

> [!example] کجا از قبل آن را می‌بینید
> HTTP middleware، مراحل compiler (tokenise → parse → optimise → emit)، کارهای ETL و پردازش log، تبدیل تصویر / رسانه.

> [!warning] آنچه سبک سخت می‌کند
> **خطاگیری و retry** در یک زنجیرهٔ طولانی، و **observability سرتاسری**: وقتی یک filter یک رکورد را بی‌صدا حذف می‌کند، pipeline به جریانش ادامه می‌دهد. filterهای *tester* صریح و tracing هر pipe اضافه کنید.

> [!info] بعدی
> سبک monolithic ساخته‌شده برای variantهای محصول → [[11 - Microkernel Architecture Style]].

---

**قبلی:** [[09 - Layered Architecture Style]] · **فهرست:** [[00 - Index]] · **بعدی:** [[11 - Microkernel Architecture Style]]

#architecture/styles
