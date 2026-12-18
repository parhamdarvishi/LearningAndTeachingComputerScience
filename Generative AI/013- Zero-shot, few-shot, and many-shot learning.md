---
title: Zero-shot, few-shot, and many-shot learning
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

> [!abstract] Chapter 13 — Prompt Engineering
> In the context of **generative AI foundational models**, **zero-shot, few-shot, and many-shot learning** refer to **how a model can be prompted** (or fine-tuned) for a specific task. **Zero-shot** = no examples at all; **few-shot** = a handful of examples; **many-shot** = many examples — the more you show, the more the model is steered.

# 13 — Zero-shot, few-shot, and many-shot learning

## The definition

> [!quote] Verbatim
> In the context of generative AI foundational models, **zero-shot, few-shot, and many-shot learning** refer to **how a model can be prompted or fine-tuned for a specific task**. **Zero-shot learning** is the ability of a model to **perform a task without seeing any specific examples of that task in training**; for example, when we **ask an LLM to translate a sentence from one language to another**.

## The three, side by side

| | **Zero-shot** | **Few-shot** | **Many-shot** |
| --- | ------------- | ------------ | ------------- |
| Examples in the prompt | **none** | a **few** (typically 2–5) | **many** (dozens+) |
| Instruction | only the task description | task + examples | task + many examples |
| Context cost | lowest | low | highest |
| Accuracy | good for common tasks | better for specific formats | best for complex patterns |
| Risk | misreads the format | examples may mislead | cost / context limit |

## Zero-shot

> [!example] Zero-shot — just ask
> ```text
> Translate this sentence to French: "The cat is on the table."
> ```
> No example is given. The model has to understand the task from the instruction alone — that is **zero-shot learning**.

## Few-shot

> [!example] Few-shot — show the pattern
> ```text
> Translate to French:
>   dog  → chien
>   cat  → chat
>   bird → ?
> ```
> A couple of examples in the prompt teach the **format** (and the task). The model completes with `oiseau`.

## Many-shot

> [!example] Many-shot — show a lot of patterns
> ```text
> Extract invoice data as JSON:
>   "Invoice #INV-1 for $10 to Acme, due Jan 3" →
>      {"id":"INV-1","amount":10,"vendor":"Acme","due":"Jan 3"}
>   "Invoice #INV-2 for $250 to Globex, due Feb 9" →
>      {"id":"INV-2","amount":250,"vendor":"Globex","due":"Feb 9"}
>   … (dozens more examples) …
>   "Invoice #INV-20 for $75 to Initech, due Mar 1" →
> ```
> With many examples the model matches **edge cases and formatting rules** far better — at the cost of more tokens per call.

> [!tip] Which one should you pick?
> Start **zero-shot** (cheap). If the output format drifts, go **few-shot** with *the most representative* examples. Reserve **many-shot** for complex schemas — and remember that examples **consume context** and are **billed as tokens** on every call.

> [!warning] More examples ≠ automatically better
> Pointless or contradictory examples **hurt** — the model imitates what it sees. Choose examples that are **correct, consistent and representative** of the real input distribution.

> [!info] End of this section
> The prompt engineering section ends here. Next: the **transformer architecture** (the chapters that explain *why* in-context learning works).

---

**Prev:** [[012-System message]] · **Index:** [[00 - Index]] · **Next:** [[00 - Index]]

#generative-ai/prompt-engineering