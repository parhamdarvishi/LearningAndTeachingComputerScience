---
title: Prompt engineering techniques
chapter: 11
section: Prompt Engineering
tags:
  - generative-ai
  - prompt-engineering
  - chat-completion-api
  - completion-api
created: 2026-12-18
---

> [!abstract] Chapter 11 — Prompt Engineering
> Prompt engineering is **generic and applicable across different model types**; depending on the **model type and the API** you use, you need to **format your input data differently**. For OpenAI GPT models, **two APIs** support prompt engineering: the **Chat completion API** (GPT-3.5 Turbo, GPT-4 — an array of chat-like messages) and the **Completion API** (older GPT-3 — a plain text string).

# 11 — Prompt engineering techniques

## Same idea, different API format

> [!quote] Verbatim
> Prompt engineering is **generic and applicable across different model types**; depending on the model type and the API you use, you need to **format your input data differently**. For example, for **OpenAI GPT models**, two APIs support prompt engineering:

| API | Works with | Input format |
| --- | ---------- | ------------ |
| **Chat completion API** | **GPT-3.5 Turbo**, **GPT-4** | an **array of dictionaries** representing a chat-like transcript |
| **Completion API** | older **GPT-3** models | a **text string** with no specific format rules |

> [!quote] Verbatim
> - **Chat completion API** — As we saw in the book, this API works with **GPT-3.5 Turbo** and **GPT-4** models. These models expect input data to be an **array of dictionaries representing a chat-like transcript**.
> - **Completion API** — This API works with the older **GPT-3** models and accepts input data as a **text string with no specific format rules**. You can also use GPT-3.5 Turbo models with this API, but **I recommend using the chat completion API instead**.

```text
   Chat completion API                         Completion API
   ────────────────────                        ──────────────
   [ { role: system,  content: … },            "Translate to French:
     { role: user,    content: … },              dog → chien
     { role: assistant, content: … } ]           cat → chat
                                                 bird →"          ← one string
   an array of messages                        plain text
```

> [!example] Chat completion API — the payload shape
> ```json
> [
>   { "role": "system",    "content": "You are a helpful assistant." },
>   { "role": "user",      "content": "Explain prompt engineering in one sentence." },
>   { "role": "assistant", "content": "Prompt engineering is the craft of …" }
> ]
> ```
> Every message has a **role** — `system`, `user`, `assistant` — and the model continues the transcript.

> [!example] Completion API — the payload shape
> ```text
> Summarize the following text in two bullet points:
>
> "In-context learning lets a model learn a task from examples
>  provided in the prompt, without being explicitly trained…"
> ```
> One flat string — no roles, no structure. The model just continues the text.

> [!tip] Which to use
> **Chat completion API by default.** Use the Completion API only for legacy GPT-3 models (or if a library you depend on forces it) — the chat format gives you roles, a system message, and a clean structure for multi-turn conversations.

> [!info] Next
> The single most useful place to put your instructions: the **system message** → [[012-System message]].

---

**Prev:** [[010-In-context learning and prompting]] · **Index:** [[00 - Index]] · **Next:** [[012-System message]]

#generative-ai/prompt-engineering