---
title: System message
lang: fa
dir: rtl
chapter: 12
section: Prompt Engineering
tags:
  - generative-ai
  - prompt-engineering
  - system-message
  - chat-completion-api
created: 2026-12-18
---

> [!abstract] فصل ۱۲ — Prompt Engineering
> مدل‌ها امروزه بیشتر از **chat completion API** پیروی می‌کنند، پس **system message** **جای منطقی برای آماده‌سازی مدل** با **context، دستورها، مثال‌ها، نشانه‌ها** و مانند آن است. همچنین همان جایی است که می‌توان **به مدل دستور داد «I don't know» بگوید** و پاسخ از خود نسازد و hallucinate نکند.

# ۱۲ — System message

## چرا system message وجود دارد

> [!quote] عیناً
> امروزه مدل‌ها بیشتر از **chat completion API** پیروی می‌کنند، پس **system message** **جای منطقی برای آماده‌سازی مدل** با **context، دستورها، مثال‌ها، نشانه‌ها** و مانند آن است. system message همچنین جایی است که می‌توان **به مدل دستور داد «I don't know» بگوید** و پاسخ از خود نسازد و hallucinate نکند.

| نقش پیام | چه کسی آن را «می‌گوید» | چه چیزی در آن است |
| ------------ | ------------- | --------------- |
| **`system`** | **developer** | context، دستورها، مثال‌ها، نشانه‌ها، محافظ‌ها |
| **`user`** | کاربر | درخواست واقعی |
| **`assistant`** | مدل | پاسخ‌های قبلی (رونوشت) |

```text
   ┌───────────────────────────────────────────────────────────┐
   │  system  : "You are a pet-salon assistant. Answer only     │
   │             questions about pets. If not about pets,       │
   │             reply: I don't know."                          │
   ├───────────────────────────────────────────────────────────┤
   │  user    : "What's the capital of France?"                │
   ├───────────────────────────────────────────────────────────┤
   │  assistant: "I don't know."          ← محافظ کار می‌کند    │
   └───────────────────────────────────────────────────────────┘
```

## دستور دادن به «I don't know»

> [!quote] عیناً
> لیستینگ زیر روش ساده‌ای برای انجام این کار نشان می‌دهد. از **نمونهٔ chat سالن حیوانات خانگی** که پیش‌تر داشتیم، مشخص می‌کنیم که **chat فقط می‌تواند دربارهٔ حیوانات خانگی باشد**. و **اگر به موضوع‌های دیگر برود، می‌توانیم از پاسخ‌دادن امتناع کنیم**.

> [!example] system message سالن حیوانات خانگی
> ```text
> You are the assistant for "Happy Paws", a pet grooming salon.
>
> Rules:
> - Only answer questions about pets, pet care and our services.
> - If a question is not about pets, reply with exactly:
>   "I don't know. I can only help with pet-related questions."
> - Never invent prices, availability or medical advice.
> ```
>
> **system message یک قرارداد است**: قواعد یک‌بار گفته می‌شوند و انتظار می‌رود مدل در هر نوبت آن‌ها را محترم بشمارد.

> [!warning] system message یک مرز امنیتی سخت نیست
> مدل *هدایت* می‌شود، نه *محصور*. کاربران می‌توانند سعی کنند آن را از قواعدش بیرون بکشند (prompt injection). برای تضمین‌های واقعی، آن‌ها را **بیرون** از مدل هم اجرا کنید — اعتبارسنجی ورودی، بررسی خروجی، مجوزهای tool.

> [!tip] در system message چه بگذاریم
> **role** · **دامنه** («فقط حیوانات خانگی») · **قالب** («با JSON پاسخ بده») · **قاعدهٔ امتناع** («اگر مطمئن نیستی، بگو I don't know») · **مثال‌ها** · **نشانه‌ها/محدودیت‌ها**.

> [!info] بعدی
> چند مثال به مدل بدهیم — **صفر، چند، یا خیلی زیاد** → [[013- Zero-shot, few-shot, and many-shot learning]].

---

**قبلی:** [[011-Prompt engineering techniques]] · **فهرست:** [[00 - Index]] · **بعدی:** [[013- Zero-shot, few-shot, and many-shot learning]]

#generative-ai/prompt-engineering