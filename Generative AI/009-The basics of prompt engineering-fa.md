---
title: مبانی prompt engineering
lang: fa
dir: rtl
chapter: 9
section: Prompt Engineering
tags:
  - generative-ai
  - prompt-engineering
  - prompt-elements
  - promptops
created: 2026-12-18
---

> [!abstract] فصل ۹ — Prompt Engineering
> با promptهای ساده می‌توان کارهای زیادی انجام داد — اما **کیفیت آن‌ها، از جمله اطلاعاتی که می‌دهیم، بسیار مهم است**. از نظر فنی، یک prompt به **token** تبدیل می‌شود — **نقطهٔ شروعِ** همهٔ چیزی که مدل تولید می‌کند — پس کیفیت این نقطهٔ شروع به‌شدت بر **مرتبط‌بودن و دقت** خروجی اثر می‌گذارد. یک prompt در ساده‌ترین سطح **شش عنصر** دارد. تکرار روی آن‌ها کند است و در مقیاس سازمانی جواب نمی‌دهد — به همین دلیل **PromptOps** وجود دارد.

# ۹ — مبانی prompt engineering

## prompt همان token است — نقطهٔ شروع

> [!quote] عیناً
> همان‌طور که در فصل‌های پیش دیدیم، با promptهای ساده می‌توانیم کارهای زیادی انجام دهیم، اما **کیفیت آن‌ها، از جمله اطلاعاتی که می‌دهیم، بسیار مهم است**. از نظر فنی، promptها قطعاً به **token تبدیل می‌شوند**، که **نقطهٔ شروعِ اولیه برای بقیهٔ tokenهایی است که مدل تولید می‌کند**؛ در نتیجه **کیفیت این نقطهٔ شروع** تأثیر **قوی‌ای بر مرتبط‌بودن و دقت** خروجی مدل دارد.

```text
   prompt شما  ──►  tokens  ──►  مدل از اینجا ادامه می‌دهد
                               ┌────────────────────────────────────────┐
   "Explain cats"  ──►  [x₁ x₂ …]  ──►  ▓▓▓▓▓▓▓▓▓▓▓ … tokenهای خروجی
                               └────────────────────────────────────────┘
                                        ▲
                                 شروع، بقیه را تعیین می‌کند
```

## شش عنصر یک prompt

> [!quote] عیناً
> یک prompt در ساده‌ترین سطح **شش عنصر** دارد، همان‌طور که در جدول ۶.۱ آمده است.

![[../Attachments/PromptEngineering.png]]

| # | عنصر | چه کاری می‌کند |
| :-: | ------- | ------------ |
| ۱ | **Instructions** | کار — مدل چه کاری باید انجام دهد |
| ۲ | **Context** | زمینه‌ای که مدل به آن نیاز دارد |
| ۳ | **Input data** | داده‌ای که روی آن کار می‌کند |
| ۴ | **Output indicator** | شکل/قالب پاسخ |
| ۵ | **Few-shot examples** | نمونه‌هایی از ورودی ← خروجی مطلوب |
| ۶ | **Cues / constraints** | چه چیزی بیاید، چه چیزی نیاید |

> [!tip] مدل ذهنی در یک خط
> یک prompt خوب به چهار پرسش پاسخ می‌دهد: **چه کاری** (instruction)، **دربارهٔ چه چیزی** (context + input)، **در چه قالبی** (output indicator)، و **چقدر خوب** (examples + constraints).

## فرایند — و چرا در مقیاس جواب نمی‌دهد

> [!quote] عیناً
> فرایند prompt engineering بسیار شبیه رویکرد ما برای ساختن یک **مدل ML سنتی** است. **آزمون‌وخطای** زیادی برای امتحان‌کردن جنبه‌های مختلف promptها، **ثبت نتایج آن‌ها و ارزیابی تولید** وجود دارد. با توجه به اینکه بخش زیادی از این کار **نیمی علم و نیمی هنر** است، باید برای **هر prompt در جریان یک اپلیکیشن** تکرارهای زیادی انجام دهید. این فرایند **غیرپیچیده و خسته‌کننده است و در سازمان‌ها مقیاس نمی‌پذیرد**.

```text
   prompt v1 ──► اجرا ──► ثبت نتیجه ──► ارزیابی ──► prompt v2 ──► …
        ▲                                                   │
        └────────────────────  تکرارهای زیاد  ──────────────┘
                    (به‌ازای هر prompt، هر اپ — دستی)
```

## PromptOps

> [!quote] عیناً
> در بسیاری از موارد، این را می‌توان **PromptOps** در نظر گرفت، که بسیار شبیه برداشت بسیاری از **MLOps** است و شباهت‌های زیادی دارد. **PromptOps اصطلاحی است که برای توصیف جنبه‌های عملیاتی prompt engineering** به کار می‌رود، مانند **تست، ارزیابی** و …

| | MLOps | PromptOps |
| --- | ----- | --------- |
| مصنوع | مدل + داده | **prompt** (+ نمونه‌ها) |
| حلقه | آموزش ← ارزیابی ← deploy | **نوشتن ← تست ← ارزیابی ← ارسال** |
| هدف | کیفیت تکرارپذیر و مقیاس‌پذیر | **کیفیت تکرارپذیر و مقیاس‌پذیر prompt** |
| چالش | نیمی هنر است | **نیمی هنر است — و هنوز خسته‌کننده** |

## پنج روش برای ویرایش یک prompt (جدول ۶.۲)

> [!quote] عیناً — بازنگری یک prompt موجود
> - **گسترش یا افزودن کلمات** — افزودن جزئیات، درخواست را مشخص‌تر و عمیق‌تر می‌کند
>   - prompt اصلی — *«Tell me about cats.»*
>   - prompt بازبینی‌شده — *«Provide a detailed description of domestic cats.»*
> - **تغییر یا بازنویسی کلمات** — بازنویسی، قصد را شفاف‌تر می‌کند
>   - prompt اصلی — *«Give a summary of World War II.»*
>   - prompt بازبینی‌شده — *«Summarize the major events of World War II.»*
> - **بازآرایی یا تغییر ترتیب کلمات** — promptِ درست از نظر دستوری می‌تواند پاسخ ساختاریافته‌تری بگیرد
>   - prompt اصلی — *«French recipes traditional»*
>   - prompt بازبینی‌شده — *«Traditional French recipes»*
> - **ترکیب یا تفکیک کلمات** — تفکیک به دو پرس‌وجوی جدا می‌تواند برای هر جنبه پاسخ‌های دقیق‌تری بدهد
>   - prompt اصلی — *«Advantages and disadvantages of solar energy»*
>   - prompt تفکیک‌شده — *«Advantages of solar energy»* و *«Disadvantages of solar energy»*
> - **تغییر پارامترهای مدل** — پارامترهایی مثل **temperature، top_p، frequency_penalty** و غیره که مستقیماً به تولید مربوط‌اند

![[../Attachments/PromptEngineeringProccess.png]]

| تکنیک | چرا کمک می‌کند |
| --------- | ------------ |
| **Expand / add** | جزئیات بیشتر ← عمق بیشتر |
| **Rephrase** | قصد روشن‌تر ← پاسخ دقیق‌تر |
| **Reorder** | ساختار دستوری ← پاسخ ساختاریافته |
| **Split** | یک پرسش در هر query ← پاسخ‌های متمرکز |
| **Model parameters** | تنظیم **temperature**، **top_p**، **frequency_penalty** |

> [!info] جدول ۶.۲
> جدول ۶.۲ چند مثال نشان می‌دهد که به فهم بهتر برخی از این مفاهیم هنگام استفاده در سازمان‌ها کمک می‌کند.

## مثال‌های سازمانی

> [!example] ۱. پیش‌نویس ایمیل — *بازنویسی (rephrase)*
> **اصلی:** `Draft an email about the meeting.`
> **بازنویسی‌شده:** `Compose a professional email to stakeholders summarizing the key decisions made during the recent strategic planning meeting.`

> [!example] ۲. عیب‌یابی فنی — *بازآرایی (reorder)*
> **اصلی:** `Server issues`
> **بازآرایی‌شده:** `Provide a step-by-step guide for diagnosing common server connectivity issues.`

> [!example] ۳. مستندسازی کد — *تفکیک (split)*
> **اصلی:** `Document this Python function.`
> **تفکیک‌شده به سه prompt:**
> ۱. `Explain the purpose of this Python function.`
> ۲. `List the input parameters and their types for this function.`
> ۳. `Describe the expected output of this function.`

> [!example] ۴. استراتژی کسب‌وکار — *تغییر همراه با مثال*
> **اصلی:** `Expand into Asia`
> **تغییر‌یافته:** `Outline a business strategy for expanding our SaaS product into the Southeast Asian market, considering factors like local competition, cultural nuances, and regulatory hurdles. For instance, how might we approach partnerships in Singapore versus Thailand?`

> [!tip] الگوی پشت این چهار مثال
> یک هدف مبهم را به **کار + مخاطب + دامنه + محدودیت‌ها + یک مثال** تبدیل کنید — هر چهار prompt بالا دقیقاً همین فرمول را دنبال می‌کنند.

> [!info] بعدی
> چطور مدل از خودِ prompt «یک کار یاد می‌گیرد» → [[010-In-context learning and prompting]].

---

**قبلی:** [[008-Prompt Engineering]] · **فهرست:** [[00 - Index]] · **بعدی:** [[010-In-context learning and prompting]]

#generative-ai/prompt-engineering