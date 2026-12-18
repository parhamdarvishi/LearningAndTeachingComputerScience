---
title: In-context learning and prompting
chapter: 10
section: Prompt Engineering
tags:
  - generative-ai
  - prompt-engineering
  - in-context-learning
  - emergent
created: 2026-12-18
---

> [!abstract] Chapter 10 — Prompt Engineering
> **In-context learning** is an ML technique where a model **learns a new task from a small set of examples presented in the context of a prompt** at inference time — **without being explicitly pretrained** to learn it. Unlike traditional ML, it needs **no labelled dataset** and **no retraining** — and we don't quite know *why* it happens; it is an **emergent property**.

# 10 — In-context learning and prompting

## What it is

> [!quote] Verbatim
> Unlike traditional ML approaches, where models are trained on **large datasets of labeled examples**, **in-context learning** is an ML technique where a model **learns a new task from a small set of examples presented in the context of a prompt at inference time**. The LLM learns from these examples **without being explicitly pretrained to learn**. As of this publication, **we don't quite know why this happens** — it is an example of an **emergent property** discussed earlier in the book.

| | Traditional ML | In-context learning |
| --- | -------------- | ------------------- |
| Where learning happens | in **training** (weights change) | in the **prompt** (weights untouched) |
| Data needed | a large **labelled dataset** | **a few examples in context** |
| Cost to add a task | retrain + redeploy | **edit the prompt** |
| Prompt structure | **rigid** — specific phrasing / formatting required | **flexible** — examples teach the shape |
| Why it happens | understood | **not fully known — an emergent property** |

## The contrast: rigid prompts vs in-context

> [!quote] Verbatim
> In **traditional machine learning models**, however, the **prompt structure is often rigid**, requiring very **specific phrasing or formatting** matching that structure to get the desired output. And if one doesn't conform to this rigid structure, **things don't work**.
>
> As an example, **many chatbots before LLMs were not great**. In in-context learning, a model can **quickly adapt to new information or tasks using minimal examples provided in a context**, as shown in figure 6.6.

```text
   traditional chatbot                    in-context learning
   ───────────────────                    ─────────────────────
   user: "book a table"                   user: [2 examples of the task]
   bot : "❓ didn't match pattern"                [new input]
   user: "reserve a table for 2"          model: follows the pattern
   bot : "✅"                                          from the examples
   (must match a rigid pattern)           (anything you can show)
```

![[../Attachments/PropmtEngineeringInContext.png]]

## Why it's a big deal — two advantages

> [!quote] Verbatim
> This approach allows in-context learning to have **several advantages over traditional ML approaches**:
> - **First, it does not require labeled data** — and is helpful in scenarios where **labeled data is scarce or expensive**.
> - **Second, it is very flexible** — allowing us to **teach the LLM to perform various tasks without retraining the model**.

| Advantage | Why it matters |
| --------- | -------------- |
| **No labelled data** | works where labels are scarce or expensive |
| **Flexibility** | many tasks from one model — **no retraining** |

> [!example] In-context learning in one prompt
> ```text
> Translate English to French:
>   dog  → chien
>   cat  → chat
>   bird →
> ```
> The model has never been *trained* on this task — it sees two **examples in the context** and produces `oiseau`. Change the examples, you change the task.

> [!warning] It has limits
> In-context learning is **not** a substitute for tuning on your data — the examples occupy the **context window**, they **cost tokens** on every call, and they give a *probabilistic* nudge, not a guarantee. For a fixed, high-volume task you may still want **fine-tuning** (see [[011-Prompt engineering techniques]]).

> [!info] Next
> The **APIs and techniques** you use to put all of this to work → [[011-Prompt engineering techniques]].

---

**Prev:** [[009-The basics of prompt engineering]] · **Index:** [[00 - Index]] · **Next:** [[011-Prompt engineering techniques]]

#generative-ai/prompt-engineering