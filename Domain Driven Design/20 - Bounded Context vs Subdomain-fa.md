---
title: Bounded Context در برابر Subdomain
lang: fa
dir: rtl
chapter: 20
section: Bounded Context
tags:
  - ddd
  - bounded-context
  - subdomain
created: 2026-11-14
---

> [!abstract] فصل ۲۰ — Bounded Context
> تمایزی که بیشتر تیم‌ها اشتباه می‌کنند: **subdomain یک مسئله است** (کسب‌وکار چیست)، **Bounded Context یک راه‌حل است** (model کجا معتبر است). هیچ‌کدام دیگری را ایجاب نمی‌کند.

# ۲۰ — Bounded Context در برابر Subdomain

## خلاصه در یک جدول

| | **Subdomain** | **Bounded Context** |
| --- | ------------- | ------------------- |
| جهان | **Problem space** | **Solution space** |
| پاسخ به | *این کدام بخش از کسب‌وکار است؟* | *این model کجا معتبر است؟* |
| کشف می‌شود با | تحلیل کسب‌وکار با domain expertها | طراحی نرم‌افزار |
| چه وقت عوض می‌شود | وقتی کسب‌وکار عوض می‌شود | وقتی model یا تیم عوض می‌شود |
| تعداد | یکی به ازای هر حوزهٔ کسب‌وکار | ≥ ۱ به ازای هر حوزهٔ واقعاً پیاده‌شده |
| متعلق به | کسب‌وکار | یک تیم مشخص |
| زبان دارد؟ | فقط مفهوماً | **بله — یک Ubiquitous Language** |
| کد دارد؟ | نه | **بله** |

## کاردینالیتی

```text
 Subdomains (problem)            Bounded Contexts (solution)
 ─────────────────────           ───────────────────────────
   A ────────────────────────►   A'        (1 : 1 — lucky)
   B ──────────┬─────────────►   B1
               └─────────────►   B2        (1 : N — split)
   C ──────────┐
   D ──────────┴─────────────►   CD        (N : 1 — merged)
```

> [!important] تضمین یک‌به‌یکی وجود ندارد
> مجموعهٔ subdomainها و مجموعهٔ Bounded Contextها **مستقل‌اند**:
> - یک subdomain ممکن است **با چند context پیاده شود** (مثلاً یک Core که تیم آن را تقسیم کرده)؛
> - **چند subdomain ممکن است یک context را به اشتراک بگذارند** (مثلاً سه حوزهٔ supporting کوچک در یک module)؛
> - و گاهی آن‌ها **۱ : ۱** هم‌راستا می‌شوند، و این فقط راحت است.

## مثال کلاسیک

> [!example] «Product» در warehouse و در sales
> همان واژه، دو معنا، دو context:
>
> | جنبه | Warehouse | Sales |
> | ------ | --------- | ----- |
> | Identity | SKU + batch | آیتم کاتالوگ |
> | State کلیدی | Location، quantity | Price، discount، availability |
> | قاعده | نمی‌تواند منفی شود | نمی‌تواند زیر بهای تمام‌شده فروخته شود |
> | بسامد تغییر | هر اسکن | هر کمپین |
>
> یک subdomain («چیزها را بفروش و بفرست») ممکن است **دو bounded context** تولید کند چون زبان فرق دارد — این سرنخ #۱ در [[18 - Bounded Context Criteria]] است.

## چرا درهم‌آمیختن‌شان صدمه می‌زند

| اشتباه | پیامد |
| ------- | ----------- |
| «یک subdomain = یک سرویس» | شکستن‌هایی که چارت سازمانی را دنبال می‌کنند نه زبان را |
| «یک BC = یک subdomain» | حوزه‌هایی که باید ادغام شوند به modelهای تکراری می‌رسند |
| استفادهٔ هم‌معنا از این دو واژه | تیم سر ساختار بحث می‌کند نه سر معنا |

> [!tip] جمله‌ای که باید به یاد بسپارید
> **یک subdomain یک پرسش است؛ یک Bounded Context یک پاسخ.** پرسش را کسب‌وکار می‌پرسد، پاسخ را تیم می‌نویسد، و هیچ الزامی نیست که پاسخ هم‌شکل پرسش باشد.

## دو فهرست کجا زندگی می‌کنند

| مصنوع | شامل |
| -------- | -------- |
| Core Domain chart | subdomainهای طبقه‌بندی‌شده به Core / Supporting / Generic ([[08 - Subdomains]]) |
| **Context Map** | Bounded Contextها **و الگوهای integrationشان** ([[21 - Integration of Bounded Contexts]]) |
| Bounded Context canvas | یک context به‌تفصیل ([[17 - Bounded Context (Definition)]]) |

---

**قبلی:** [[19 - Bounded Context (Martin Fowler)]] · **فهرست:** [[00 - Index]] · **بعدی:** [[21 - Integration of Bounded Contexts]]
