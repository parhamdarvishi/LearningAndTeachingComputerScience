---
title: Use clear syntax
chapter: 14
section: Prompt Engineering
tags:
  - generative-ai
  - prompt-engineering
  - clear-syntax
  - formatting
  - in-context-learning
created: 2026-12-18
---

> [!abstract] Chapter 14 — Prompt Engineering
> **Clear syntax** is using **punctuation, words, and formatting** — and formatting can **separate different aspects of the prompt** (headings, sections), which helps the model **understand the intent** and makes the generation **easier to manage**. But "clear syntax" is much more than syntax itself: it is about **clear intent, structure, separators, grammar and headings**. This chapter also covers the research findings on **making in-context learning work** — the structure, distribution and format of your examples matter more than the labels.

# 14 — Use clear syntax

## What "clear syntax" really means

> [!quote] Verbatim
> **Clear syntax** involves using **punctuation, words, and formatting**. The formatting can **separate different aspects of the prompt**, such as **the headings and sections**, which helps the model **understand the intent** and **often makes the generation easier to manage**. The notion of “clear syntax” can be **misleading**, as it is **much more than the syntax itself**.

> [!tip] One sentence
> Clear syntax = **write the prompt the way you'd want a colleague to read a spec** — a clear goal, a visible structure, clean sentences, and separators that tell the model *what is what*.

## The five tips

> [!quote] Verbatim — when thinking about clear syntax, here are a few tips
> - **Clear intent** — use clear words and verbs, as if you are talking to a toddler. Be explicit and precise in your intent.
> - **Structure** — add any structure for the format you want the generation to follow. This structure can be as simple as requesting bullets, a list, or a more complex JSON schema.
> - **Separators** — use separators such as `###` or `---` to distinguish different parts of the prompt, such as instructions, context, examples, and separate sections. This helps the model stay focused on the relevant information.
> - **Grammar** — pay attention to grammar. It might seem like it does not matter, but use grammar and punctuation, including capitalization. For example, end sentences with periods, use commas to separate items in a list, capitalize proper nouns, and so forth. This helps the model recognize the **boundaries and types of sentences and words**.
> - **Heading and subheadings** — use headings and bullet points to organize your prompt into sections and subsections. For example, you can follow the markdown file syntax and use `#`, `##`, or `###` to create headings and `-` or `*` to create bullet points.

| Tip | What it gives the model | Example |
| --- | ----------------------- | ------- |
| **Clear intent** | *what to do* | «Write a **short** summary» instead of «say something» |
| **Structure** | *what shape* | «return **3 bullets**», «a JSON schema» |
| **Separators** | *where each part starts* | `### Instructions` / `---` / `### Context` |
| **Grammar** | *sentence boundaries* | periods, commas, capitals, proper nouns |
| **Headings** | *sections* | markdown `#`, `##`, `-` |

> [!example] Before — vague, no structure
> ```text
> explain caching and tell me about redis too and how we use it in our api
> ```

> [!example] After — clear syntax
> ```text
> ### Role
> You are a backend engineer writing onboarding notes.
>
> ### Task
> Explain caching in our API, then describe how we use Redis.
>
> ### Format
> Return 3 bullet points for caching, then 3 bullet points for Redis.
> End with one sentence: "Recommended cache TTL: <seconds>".
> ```

> [!warning] "Clear syntax" is not just punctuation
> The notion is **misleading**: adding a period does not fix an unclear goal. **Intent first, then structure, then syntax** — the punctuation only carries the intent you actually wrote down.

## Making in-context learning work

> [!quote] Verbatim
> When thinking about **in-context learning**, as outlined earlier via **few-shot and many-shot learning**, it would seem logical to think that **the labels we provide matter the most**, such as “Definition” and “Examples” in our few-shot example from earlier. However, **the research findings [3] show us the following traits**:

> [!quote] Verbatim — the three findings
> - The **label space** (i.e., possible labels) and the **distribution of the input text** specified by the examples are **important, even if the labels for individual inputs are incorrect**. This is because the few-shot learning algorithm will **use the demonstrations to learn the overall structure of the task**, not just the specific mappings between inputs and outputs.
> - The **way we present or format the examples** is also important. Even if the labels for the examples are **random**, using a **format consistent with the task** will help the few-shot learning algorithm **learn the task more quickly and efficiently**.
> - **Selecting random labels from a true distribution of labels is better than using a uniform distribution.** This helps the few-shot learning algorithm learn the task more accurately.

| Finding | What it means for your prompt |
| ------- | ----------------------------- |
| **Label space & input distribution matter** | show **the range of inputs** the task will see — even if a few labels are off |
| **Format matters** | use **one consistent format** for all examples |
| **Real distribution ≠ uniform** | sample labels the way the real problem looks, not evenly |

> [!quote] Verbatim — so what does this mean?
> The findings **emphasize the importance of the structure, distribution, and format of demonstrations or examples** when using few-shot learning. **Even if the labels are not always accurate, how they are presented and distributed can significantly affect the model's performance.**

> [!tip] The practical rule
> **Structure + distribution + format > per-example label accuracy.** Show *representative* examples, in *one* consistent format — don't obsess over perfect labels.

> [!example] The three examples from the book
> **Cats vs dogs (classification)**
> - include **a variety of cat and dog images** and correct labels
> - use a **consistent format** — e.g. a specific size and format for the images
>
> **English → French (translation)**
> - include **a variety of English and French sentences**
> - use a **consistent format** — e.g. one sentence per line
>
> **Creative writing**
> - include **a variety of examples of the desired type of content**
> - use a **consistent format** — e.g. a specific **style and tone**

> [!info] Next
> A reasoning technique that builds on clear structure → [[015-Reasoning - Chain of Thought]].

---

**Prev:** [[013- Zero-shot, few-shot, and many-shot learning]] · **Index:** [[00 - Index]] · **Next:** [[015-Reasoning - Chain of Thought]]

#generative-ai/prompt-engineering