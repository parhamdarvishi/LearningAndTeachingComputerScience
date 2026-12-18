---
title: Prompt Engineering
lang: fa
dir: rtl
chapter: 8
section: Prompt Engineering
tags:
  - generative-ai
  - prompt-engineering
  - prompting
  - foundations
created: 2026-12-18
---

> [!abstract] فصل ۸ — Prompt Engineering
> **Prompt engineering** یعنی **ساختن، طراحی و ویرایش promptها** برای گرفتن خروجی‌های مشخص از یک مدل generative AI. به بیان دیگر، همان **هنر و علم نوشتن prompt** برای واداشتن مدل‌های generative به انجام کاری است که می‌خواهیم. این کار به‌واسطهٔ ویژگی **in-context prompting** ممکن می‌شود، و **یک‌اندازه‌ی‌همه** نیست — یک **فرایند پویا و تکرارشونده** است، بسیار شبیه data engineering و training در دنیای ML.

# ۸ — Prompt Engineering

## Prompt engineering چیست؟

> [!quote] عیناً
> **Prompt engineering یعنی ساختن، طراحی و ویرایش promptها** برای گرفتن خروجی‌های مشخص از یک مدل generative AI. به بیان دیگر، prompt engineering همان **هنر و علم نوشتن prompt** برای واداشتن مدل‌های generative به انجام چیزی است که می‌خواهیم. همان‌طور که در فصل‌های پیش دیدیم، promptها می‌توانند از **متن، تصویر، یا هر دو** تشکیل شوند، بسته به مدل موردنظر.

| اصطلاح | معنا |
| ---- | ------- |
| **Prompt** | ورودی‌ای که به مدل می‌فرستید — متن، تصویر(ها)، یا هر دو |
| **Prompt engineering** | هنرِ **طراحی و تکرار** آن ورودی برای گرفتن خروجی دلخواه |
| **In-context prompting** | ویژگیِ مدل که **همهٔ این‌ها را ممکن می‌کند** — مدل از آنچه *در prompt است* پیروی می‌کند |

> [!quote] عیناً — فرایندی تکرارشونده
> ویژگی **in-context prompting** است که prompt engineering را ممکن می‌کند، و این **یک‌اندازه‌ی‌همه نیست**. یک **فرایند پویا و تکرارشونده** است، بسیار شبیه **data engineering و training** در دنیای ML. از **آماده‌سازی و پاک‌سازی داده، تا آموزش، ارزیابی و تکرار**، برای رسیدن به نتیجهٔ مطلوب تلاش می‌کنیم و **promptها و راهبردهای‌مان را** با حوزه‌های صنعتی و مدل‌های AI مختلف **سازگار می‌کنیم**.

```text
   ┌───────────────────────────────────────────────────────────────┐
   │                 حلقهٔ prompt engineering                        │
   │                                                               │
   │   design ──► run ──► evaluate ──► tweak ──► design ──► …       │
   │     ▲                                                │        │
   │     └────────────────  تکرار کن  ────────────────────┘        │
   └───────────────────────────────────────────────────────────────┘
```

> [!tip] قیاس با ML
> Data engineering = *آماده‌سازی ← آموزش ← ارزیابی ← تکرار*.
> Prompt engineering = *نوشتن ← اجرا ← ارزیابی ← **بازنویسی** ← تکرار*.
> همان حلقه، مصنوع متفاوت: در ML داده و وزن‌ها را تغییر می‌دهید؛ در prompt engineering **کلمات** را.

## چرا به prompt engineering نیاز داریم؟

> [!quote] عیناً
> Promptها شامل عناصری مثل **کلیدواژه‌ها، دستورالعمل‌ها، دستورهای قالب‌بندی، نمونه‌ها و عبارات** هستند. prompt engineering مؤثر ضروری است؛ ارائهٔ **دستورالعمل‌های دقیق و صریح** برای استفاده از این اجزا در promptها می‌تواند **عملکرد مدل‌های generative AI را بهبود دهد**.
>
> مدل‌های بنیادی مثل **سری GPT** روی **حجم زیادی داده** آموزش دیده‌اند و دانش زیادی را تقطیر کرده‌اند. برای اینکه چنین مدل‌های بزرگی برای کارهایی که می‌خواهیم حل کنیم مفید باشند، باید آن‌ها را **در جهت خاصی هدایت کنیم**، و prompt engineering این امکان را می‌دهد. با prompt engineering می‌توانیم **نشانه‌ها و راهنمایی** ارائه دهیم که به هدایت خروجی به‌سوی مدلی با کیفیت بالا، سازگار و قابل‌اعتماد کمک می‌کند. **بدون prompt engineering، مدل‌ها هیچ راهنمایی‌ای ندارند و شروع به hallucinate کردن می‌کنند.** با نشانه‌های درست، می‌توانیم **احتمال خطاها، biasها و سایر نتایج نامطلوب را کاهش دهیم** و **تجربه و رضایت کاربر** را بهبود بخشیم.

| بدون prompt engineering | با prompt engineering |
| -------------------------- | ----------------------- |
| بدون راهنمایی | **نشانه‌ها و راهنمایی** |
| خروجی مبهم و کلی | خروجی **مشخص و دقیق** |
| شروع به **hallucinate** می‌کند | مستند و **سازگار** |
| خطاها، biasها، نتایج نامطلوب | **خطا و bias کمتر** |

> [!warning] prompt engineering اختیاری نیست
> **بدون prompt engineering، مدل‌ها هیچ راهنمایی‌ای ندارند و شروع به hallucinate کردن می‌کنند.** یک مدل بنیادی روی همه‌چیز آموزش دیده — به هر promptی *چیزی* پاسخ می‌دهد. prompt همان جایی است که به آن می‌گویید **چه نوع پاسخی** می‌خواهید.

> [!quote] عیناً — دو مثال
> بیایید چند مثال را بررسی کنیم — یکی با **تولید متن** و دیگری با **تولید تصویر**.

> [!example] مثال — تولید متن
> **prompt ضعیف:** `Tell me about cats.`
> **prompt مهندسی‌شده:** `You are a veterinary educator. Write a 3-paragraph explanation of domestic cats, covering diet, behaviour and common health issues. Use plain English and end with one bullet-point takeaway.`
>
> prompt دوم **نقش**، **دامنه**، **ساختار**، **لحن** و **قالب خروجی** را اضافه می‌کند — پنج نشانه که مدل می‌تواند دنبال کند.

> [!example] مثال — تولید تصویر
> **prompt ضعیف:** `a dog`
> **prompt مهندسی‌شده:** `A golden retriever puppy sitting on a wooden porch at golden hour, soft warm light, shallow depth of field, photorealistic, 50mm lens`
>
> در مدل‌های تصویری، prompt **سوژه + محیط + نورپردازی + سبک + دوربین** را حمل می‌کند — هر بخش، بخشی از تصویر را هدایت می‌کند.

> [!info] بعدی
> اجزای سازندهٔ هر prompt → [[009-The basics of prompt engineering]].

---

**قبلی:** [[007-Architecture considerations]] · **فهرست:** [[00 - Index]] · **بعدی:** [[009-The basics of prompt engineering]]

#generative-ai/prompt-engineering