---
title: تکنیک‌های prompt engineering
lang: fa
dir: rtl
chapter: 11
section: Prompt Engineering
tags:
  - generative-ai
  - prompt-engineering
  - chat-completion-api
  - completion-api
created: 2026-12-18
---

> [!abstract] فصل ۱۱ — Prompt Engineering
> Prompt engineering **عمومی است و برای انواع مختلف مدل‌ها قابل‌اعمال است**؛ بسته به **نوع مدل و API**ی که استفاده می‌کنید، باید **دادهٔ ورودی‌تان را متفاوت قالب‌بندی کنید**. برای مدل‌های GPT شرکت OpenAI، **دو API** از prompt engineering پشتیبانی می‌کنند: **Chat completion API** (GPT-3.5 Turbo، GPT-4 — یک آرایه از پیام‌های chatمانند) و **Completion API** (GPT-3 قدیمی‌تر — یک رشتهٔ متنی ساده).

# ۱۱ — تکنیک‌های prompt engineering

## یک ایده، قالب API متفاوت

> [!quote] عیناً
> Prompt engineering **عمومی است و برای انواع مختلف مدل‌ها قابل‌اعمال است**؛ بسته به نوع مدل و APIیی که استفاده می‌کنید، باید **دادهٔ ورودی‌تان را متفاوت قالب‌بندی کنید**. برای مثال، برای **مدل‌های GPT شرکت OpenAI**، دو API از prompt engineering پشتیبانی می‌کنند:

| API | با چه چیزی کار می‌کند | قالب ورودی |
| --- | ---------- | ------------ |
| **Chat completion API** | **GPT-3.5 Turbo**، **GPT-4** | یک **آرایه از دیکشنری‌ها** که یک رونوشت chatمانند را نشان می‌دهد |
| **Completion API** | مدل‌های قدیمی **GPT-3** | یک **رشتهٔ متنی** بدون قواعد قالب‌بندی خاص |

> [!quote] عیناً
> - **Chat completion API** — همان‌طور که در کتاب دیدیم، این API با مدل‌های **GPT-3.5 Turbo** و **GPT-4** کار می‌کند. این مدل‌ها انتظار دارند دادهٔ ورودی یک **آرایه از دیکشنری‌ها باشد که یک رونوشت chatمانند را نشان می‌دهد**.
> - **Completion API** — این API با مدل‌های قدیمی **GPT-3** کار می‌کند و دادهٔ ورودی را به‌صورت یک **رشتهٔ متنی بدون قواعد قالب‌بندی خاص** می‌پذیرد. می‌توانید از مدل‌های GPT-3.5 Turbo هم با این API استفاده کنید، اما **توصیه می‌کنم به‌جای آن از chat completion API استفاده کنید**.

```text
   Chat completion API                         Completion API
   ────────────────────                        ──────────────
   [ { role: system,  content: … },            "Translate to French:
     { role: user,    content: … },              dog → chien
     { role: assistant, content: … } ]           cat → chat
                                                 bird →"          ← یک رشته
   آرایه‌ای از پیام‌ها                         متن ساده
```

> [!example] Chat completion API — شکل payload
> ```json
> [
>   { "role": "system",    "content": "You are a helpful assistant." },
>   { "role": "user",      "content": "Explain prompt engineering in one sentence." },
>   { "role": "assistant", "content": "Prompt engineering is the craft of …" }
> ]
> ```
> هر پیام یک **role** دارد — `system`، `user`، `assistant` — و مدل رونوشت را ادامه می‌دهد.

> [!example] Completion API — شکل payload
> ```text
> Summarize the following text in two bullet points:
>
> "In-context learning lets a model learn a task from examples
>  provided in the prompt, without being explicitly trained…"
> ```
> یک رشتهٔ مسطح — بدون role، بدون ساختار. مدل فقط متن را ادامه می‌دهد.

> [!tip] کدام را استفاده کنید
> **به‌طور پیش‌فرض chat completion API.** از Completion API فقط برای مدل‌های قدیمی GPT-3 استفاده کنید (یا اگر کتابخانه‌ای که به آن وابسته‌اید مجبورتان کند) — قالب chat به شما roleها، یک system message و ساختاری تمیز برای مکالمهٔ چندنوبتی می‌دهد.

> [!info] بعدی
> مفیدترین جای قرار دادن دستورها: **system message** → [[012-System message]].

---

**قبلی:** [[010-In-context learning and prompting]] · **فهرست:** [[00 - Index]] · **بعدی:** [[012-System message]]

#generative-ai/prompt-engineering