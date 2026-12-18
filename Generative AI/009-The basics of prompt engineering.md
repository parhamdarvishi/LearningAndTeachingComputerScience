---
title: The basics of prompt engineering
chapter: 9
section: Prompt Engineering
tags:
  - generative-ai
  - prompt-engineering
  - prompt-elements
  - promptops
created: 2026-12-18
---

> [!abstract] Chapter 9 — Prompt Engineering
> Simple prompts can achieve a lot — but their **quality, including the information we provide, is quite important**. Technically, a prompt becomes **tokens** — the **initial jumping-off point** for everything the model produces — so the quality of that jumping-off point strongly influences the **relevance and accuracy** of the output. A prompt has **six elements** at the most basic level. Iterating on them is slow and does not scale — which is why **PromptOps** exists.

# 9 — The basics of prompt engineering

## The prompt is tokens — the jumping-off point

> [!quote] Verbatim
> As shown in earlier chapters, we can achieve a lot with simple prompts, but their **quality, including the information we provide, is quite important**. From a technical point of view, the prompts, of course, get **converted to tokens**, which act as the **initial jumping-off point for the rest of the tokens that the model produces**; the **quality of this jumping-off point** consequently has a **strong influence on the relevance and accuracy** of the model's output.

```text
   your prompt  ──►  tokens  ──►  the model continues from here
                               ┌────────────────────────────────────────┐
   "Explain cats"  ──►  [x₁ x₂ …]  ──►  ▓▓▓▓▓▓▓▓▓▓▓ … the output tokens
                               └────────────────────────────────────────┘
                                        ▲
                                 the start decides the rest
```

## The six elements of a prompt

> [!quote] Verbatim
> A prompt contains **six elements at the most basic level**, as outlined in table 6.1.

![[../Attachments/PromptEngineering.png]]

| # | Element | What it does |
| :-: | ------- | ------------ |
| 1 | **Instructions** | the task — what the model must do |
| 2 | **Context** | the background the model needs |
| 3 | **Input data** | the material to operate on |
| 4 | **Output indicator** | the shape/format of the answer |
| 5 | **Few-shot examples** | samples of the desired input → output |
| 6 | **Cues / constraints** | what to include, what to avoid |

> [!tip] The one-line mental model
> A good prompt answers four questions: **what to do** (instruction), **about what** (context + input), **in what form** (output indicator), and **how well** (examples + constraints).

## The process — and why it doesn't scale

> [!quote] Verbatim
> The process of prompt engineering is very similar to how we approach building a traditional **ML model**. There is a lot of **trial and error** from trying out different aspects of prompts, **capturing their results, and evaluating the generation**. Given that a lot of this is **part science and part art**, there are many iterations you must go through for **each prompt in the flow of an application**. This process is **unsophisticated and tedious and does not scale across enterprises**.

```text
   prompt v1 ──► run ──► capture result ──► evaluate ──► prompt v2 ──► …
        ▲                                                   │
        └────────────────────  many iterations  ────────────┘
                         (per prompt, per app — manual)
```

## PromptOps

> [!quote] Verbatim
> In many cases, this can be thought of as **PromptOps**, which is very similar to how many perceive **MLOps** and find many parallels. **PromptOps is the term used to describe the operational aspects of prompt engineering**, such as **testing, evaluation**, and …

| | MLOps | PromptOps |
| --- | ----- | --------- |
| The artifact | model + data | **prompt** (+ examples) |
| The loop | train → evaluate → deploy | **write → test → evaluate → ship** |
| The goal | repeatable, scalable quality | **repeatable, scalable prompt quality** |
| The challenge | it's partly art | **it's partly art — and still tedious** |

## Five ways to edit a prompt (Table 6.2)

> [!quote] Verbatim — revising an existing prompt
> - **Expanding or adding words** — adding detail makes the request more specific and in-depth
>   - Original prompt — *“Tell me about cats.”*
>   - Revised prompt — *“Provide a detailed description of domestic cats.”*
> - **Changing or rephrasing words** — rephrasing makes the intent clearer
>   - Original prompt — *“Give a summary of World War II.”*
>   - Revised prompt — *“Summarize the major events of World War II.”*
> - **Rearranging or reordering words** — a grammatically correct prompt can get a more structured response
>   - Original prompt — *“French recipes traditional”*
>   - Revised prompt — *“Traditional French recipes”*
> - **Combining or splitting words** — splitting into two separate queries can give more focused answers for each aspect
>   - Original prompt — *“Advantages and disadvantages of solar energy”*
>   - Split prompt — *“Advantages of solar energy”* and *“Disadvantages of solar energy”*
> - **Changing model parameters** — parameters such as **temperature, top_p, frequency_penalty**, and so forth, that directly correlate to the generation

![[../Attachments/PromptEngineeringProccess.png]]

| Technique | Why it helps |
| --------- | ------------ |
| **Expand / add** | more specificity → more depth |
| **Rephrase** | clearer intent → more accurate answer |
| **Reorder** | grammatical structure → structured answer |
| **Split** | one question per query → focused answers |
| **Model parameters** | tune **temperature**, **top_p**, **frequency_penalty** |

> [!info] Table 6.2
> Table 6.2 shows a few examples that can help us understand better some of these concepts when using them in enterprises.

## Enterprise examples

> [!example] 1. Email drafts — *rephrase*
> **Original:** `Draft an email about the meeting.`
> **Rephrased:** `Compose a professional email to stakeholders summarizing the key decisions made during the recent strategic planning meeting.`

> [!example] 2. Technical troubleshooting — *reorder*
> **Original:** `Server issues`
> **Reordered:** `Provide a step-by-step guide for diagnosing common server connectivity issues.`

> [!example] 3. Code documentation — *split*
> **Original:** `Document this Python function.`
> **Split into three prompts:**
> 1. `Explain the purpose of this Python function.`
> 2. `List the input parameters and their types for this function.`
> 3. `Describe the expected output of this function.`

> [!example] 4. Business strategy — *modify with examples*
> **Original:** `Expand into Asia`
> **Modified:** `Outline a business strategy for expanding our SaaS product into the Southeast Asian market, considering factors like local competition, cultural nuances, and regulatory hurdles. For instance, how might we approach partnerships in Singapore versus Thailand?`

> [!tip] Pattern behind the four examples
> Rename a vague goal into **task + audience + scope + constraints + an example** — the four Prompts above follow exactly that formula.

> [!info] Next
> How a model "learns a task" from the prompt itself → [[010-In-context learning and prompting]].

---

**Prev:** [[008-Prompt Engineering]] · **Index:** [[00 - Index]] · **Next:** [[010-In-context learning and prompting]]

#generative-ai/prompt-engineering