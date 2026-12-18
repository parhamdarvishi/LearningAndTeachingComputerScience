---
title: Open-Host Service
lang: fa
dir: rtl
chapter: 26
section: Context Mapping
tags:
  - ddd
  - context-mapping
  - open-host-service
  - ohs
created: 2026-11-14
---

> [!abstract] فصل ۲۶ — Context Mapping
> تصویر آینه‌ای ACL: **supplier** model داخلی‌اش را از یک **API منتشرشده و سازگار با consumer** جدا می‌کند — تا consumerهای زیاد بتوانند integrate کنند بی‌آنکه model upstream را دیکته کنند.

# ۲۶ — Open-Host Service (OHS)

## تعریف

> [!quote] Open-Host Service
> این الگوی integration به مواردی می‌پردازد که **ترازوی قدرت به سمت consumerها می‌چربد**. supplier **منطق پیاده‌سازی‌اش را از API عمومی‌اش جدا می‌کند** تا بهتر به consumerها خدمت کند. این **عکسِ وضعیت ACL** است.
>
> interface عمومی supplier **لازم نیست با ubiquitous language آن هم‌شکل باشد**. در عوض، **قرارداد integration طوری ساخته می‌شود که بهترین خدمت را به bounded contextهای downstream بکند**.

## شکل

```text
                    ┌──────────────────────────────────┐
   Consumer 1 ─────►│   Published Language (contract)  │
   Consumer 2 ─────►│   stable, versioned, documented  │
   Consumer N ─────►└────────────────┬─────────────────┘
                                     │  internal translation
                    ┌────────────────▼─────────────────┐
                    │  Supplier's internal domain model│
                    │  (its own UL — freely changeable)│
                    └──────────────────────────────────┘
```

## چرا مهم است

| مزیت | توضیح |
| ------- | ----------- |
| **upstream آزاد می‌ماند** | بازآرایی داخلی به consumerها نشت نمی‌کند |
| **consumerها ساده می‌مانند** | قرارداد برای آن‌ها طراحی شده، نه برای supplier |
| **به consumerهای زیاد scale می‌شود** | یک قرارداد منتشرشده به‌جای N توافق دوجانبه |
| **نقطهٔ نسخه‌بندی روشن** | API محصولی با سیاست نسخه است ([[21 - Integration of Bounded Contexts]]) |

> [!example] در عمل
> - یک **REST API با سند OpenAPI نسخه‌بندی‌شده** برای جهان بیرون، در حالی که context درونی از aggregateها و eventها استفاده می‌کند.
> - یک **schema منتشرشدهٔ event** روی یک message bus، در حالی که event درونی شکلی متفاوت و غنی‌تر دارد.
> - یک **facade** که سه عملیات درشت را روی یک model درونی غنیِ بیست‌تایی نمایان می‌کند.

## ACL در برابر OHS

> [!important] دو روی یک سکه
> | | **ACL** | **OHS** |
> | --- | ------- | ------- |
> | چه کسی می‌سازد | **downstream** (consumer) | **upstream** (supplier) |
> | چه کسی محافظت می‌شود | model مصرف‌کننده | model تأمین‌کننده |
> | جهت ترجمه | model آن‌ها → مال ما | مال ما → قرارداد منتشرشده |
> | محرک معمول | downstream از نوع Core است | consumerهای زیاد / API عمومی |
>
> می‌توانید (و اغلب باید) **هر دو** را داشته باشید: supplier یک OHS منتشر می‌کند، و downstream همچنان آن را در یک ACL می‌پیچد چون model خودش Core است.

## هزینه

> [!warning] قرارداد منتشرشده یک وعده است
> وقتی consumerها به آن وابسته شدند، شکستن آن گران است. یعنی: **نسخه‌بندی**، **سیاست deprecation**، **مستندسازی**، **contract test**. یک OHS بی‌نسخه‌بندی فقط یک API داخلی است که تصادفاً فرار کرده.

> [!tip] قرارداد را برای زبان consumer طراحی کنید
> نکتهٔ منبع دقیق است: interface عمومی **لازم نیست از ubiquitous language supplier استفاده کند**. به سمت *بیرون* ترجمه کنید — مثلاً `ShipmentDispatched` در درون به `order.shipped` در event منتشرشده تبدیل می‌شود.

---

**قبلی:** [[25 - Anti-Corruption Layer]] · **فهرست:** [[00 - Index]] · **بعدی:** [[27 - Bubble Context]]
