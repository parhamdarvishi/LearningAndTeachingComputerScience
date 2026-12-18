---
title: System message
chapter: 12
section: Prompt Engineering
tags:
  - generative-ai
  - prompt-engineering
  - system-message
  - chat-completion-api
created: 2026-12-18
---

> [!abstract] Chapter 12 — Prompt Engineering
> Models mostly follow the **chat completion API** today, so the **system message** is the **logical place to prime the model** with the **context, instructions, examples, cues**, and so on. It is also where we **instruct the model to answer "I don't know"** rather than making things up and hallucinating.

# 12 — System message

## Why the system message exists

> [!quote] Verbatim
> These days, the models mostly follow the **chat completion API**, so the **system message** is the **logical place to prime the model** with the **context, instructions, examples, cues**, and such. The system message is also where we can **instruct the model to answer, "I don't know," and not make up any answers and hallucinate**.

| Message role | Who "says" it | What goes in it |
| ------------ | ------------- | --------------- |
| **`system`** | the **developer** | context, instructions, examples, cues, guardrails |
| **`user`** | the user | the actual request |
| **`assistant`** | the model | previous answers (the transcript) |

```text
   ┌───────────────────────────────────────────────────────────┐
   │  system  : "You are a pet-salon assistant. Answer only     │
   │             questions about pets. If not about pets,       │
   │             reply: I don't know."                          │
   ├───────────────────────────────────────────────────────────┤
   │  user    : "What's the capital of France?"                │
   ├───────────────────────────────────────────────────────────┤
   │  assistant: "I don't know."          ← the guardrail holds │
   └───────────────────────────────────────────────────────────┘
```

## Instructing "I don't know"

> [!quote] Verbatim
> The following listing shows a simple way to do this. From our **pet salon chat sample** from earlier, we outline that the **chat can only be about pets**. And **if it goes off into other topics, we can refuse to answer**.

> [!example] The pet-salon system message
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
> A **system message is a contract**: the rules are stated once, and the model is expected to honour them on every turn.

> [!warning] A system message is not a hard security boundary
> The model is *steered*, not *sandboxed*. Users can try to talk it out of its rules (prompt injection). For real guarantees, enforce them **outside** the model too — input validation, output checks, tool permissions.

> [!tip] What to put in the system message
> **role** · **scope** ("only pets") · **format** ("reply with JSON") · **refusal rule** ("if unsure, say I don't know") · **examples** · **cues/constraints**.

> [!info] Next
> How many examples to give the model — **zero, few, or many** → [[013- Zero-shot, few-shot, and many-shot learning]].

---

**Prev:** [[011-Prompt engineering techniques]] · **Index:** [[00 - Index]] · **Next:** [[013- Zero-shot, few-shot, and many-shot learning]]

#generative-ai/prompt-engineering