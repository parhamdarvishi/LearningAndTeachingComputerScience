---
title: یادگیری zero-shot، few-shot و many-shot
lang: fa
dir: rtl
chapter: 13
section: Prompt Engineering
tags:
  - generative-ai
  - prompt-engineering
  - zero-shot
  - few-shot
  - many-shot
created: 2026-12-18
---

> [!abstract] فصل ۱۳ — Prompt Engineering
> در بستر **مدل‌های بنیادی generative AI**، **zero-shot، few-shot و many-shot learning** به این اشاره دارند که **چطور می‌توان یک مدل را برای یک کار مشخص prompt کرد** (یا fine-tune کرد). **Zero-shot** = هیچ مثالی؛ **few-shot** = چند مثال؛ **many-shot** = مثال‌های زیاد — هرچه بیشتر نشان دهید، مدل بیشتر هدایت می‌شود.

# ۱۳ — یادگیری zero-shot، few-shot و many-shot

## تعریف

> [!quote] عیناً
> در بستر مدل‌های بنیادی generative AI، **zero-shot، few-shot و many-shot learning** به این اشاره دارند که **چطور می‌توان یک مدل را برای یک کار مشخص prompt یا fine-tune کرد**. **Zero-shot learning** توانایی مدل برای **انجام یک کار بدون دیدن هیچ مثال مشخصی از آن کار در آموزش** است؛ برای مثال، وقتی **از یک LLM می‌خواهیم جمله‌ای را از یک زبان به زبان دیگر ترجمه کند**.

## سه روش، کنار هم

| | **Zero-shot** | **Few-shot** | **Many-shot** |
| --- | ------------- | ------------ | ------------- |
| مثال در prompt | **هیچ** | **چند تا** (معمولاً ۲–۵) | **خیلی زیاد** (ده‌ها+) |
| دستور | فقط توصیف کار | کار + مثال‌ها | کار + مثال‌های زیاد |
| هزینهٔ context | کمترین | کم | بیشترین |
| دقت | خوب برای کارهای رایج | بهتر برای قالب‌های خاص | بهترین برای الگوهای پیچیده |
| ریسک | قالب را بد می‌فهمد | مثال‌ها ممکن است گمراه کنند | هزینه / محدودیت context |

## Zero-shot

> [!example] Zero-shot — فقط بپرس
> ```text
> Translate this sentence to French: "The cat is on the table."
> ```
> هیچ مثالی داده نمی‌شود. مدل باید کار را فقط از دستور بفهمد — این **zero-shot learning** است.

## Few-shot

> [!example] Few-shot — الگو را نشان بده
> ```text
> Translate to French:
>   dog  → chien
>   cat  → chat
>   bird → ?
> ```
> چند مثال در prompt، **قالب** (و کار) را یاد می‌دهد. مدل با `oiseau` کامل می‌کند.

## Many-shot

> [!example] Many-shot — الگوهای زیاد را نشان بده
> ```text
> Extract invoice data as JSON:
>   "Invoice #INV-1 for $10 to Acme, due Jan 3" →
>      {"id":"INV-1","amount":10,"vendor":"Acme","due":"Jan 3"}
>   "Invoice #INV-2 for $250 to Globex, due Feb 9" →
>      {"id":"INV-2","amount":250,"vendor":"Globex","due":"Feb 9"}
>   … (ده‌ها مثال دیگر) …
>   "Invoice #INV-20 for $75 to Initech, due Mar 1" →
> ```
> با مثال‌های زیاد، مدل **موارد حاشیه‌ای و قواعد قالب‌بندی** را بسیار بهتر تطبیق می‌دهد — به بهای token بیشتر در هر فراخوانی.

> [!tip] کدام را انتخاب کنید؟
> با **zero-shot** شروع کنید (ارزان). اگر قالب خروجی منحرف شد، به **few-shot** با *نمونه‌های نماینده‌تر* بروید. **many-shot** را برای schemaهای پیچیده نگه دارید — و یادتان باشد مثال‌ها **context را مصرف** می‌کنند و در هر فراخوانی **به‌عنوان token هزینه** دارند.

> [!warning] مثال بیشتر ≠ به‌طور خودکار بهتر
> مثال‌های بی‌معنا یا متناقض **ضرر می‌زنند** — مدل از آنچه می‌بیند تقلید می‌کند. مثال‌هایی را انتخاب کنید که **درست، سازگار و نمایندهٔ** توزیع واقعی ورودی باشند.

> [!info] پایان این بخش
> بخش prompt engineering اینجا تمام می‌شود. بعدی: **transformer architecture** (فصل‌هایی که توضیح می‌دهند *چرا* in-context learning کار می‌کند).

---

**قبلی:** [[012-System message]] · **فهرست:** [[00 - Index]] · **بعدی:** [[00 - Index]]

#generative-ai/prompt-engineering