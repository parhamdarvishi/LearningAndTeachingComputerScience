---
title: "Reasoning — Chain of Thought"
chapter: 15
section: Prompt Engineering
tags:
  - generative-ai
  - prompt-engineering
  - chain-of-thought
  - reasoning
  - self-consistency
created: 2026-12-18
---

> [!abstract] Chapter 15 — Prompt Engineering
> **Chain of Thought (CoT)** is a prompt engineering technique that helps LLMs perform **complex reasoning tasks** by providing them with **intermediate reasoning steps**, typically in natural language. Instead of a single prompt + answer, CoT **guides the LLM through a sequence of prompts that refine and build on each other** — so it can **break a complex task into smaller manageable steps**. CoT comes in **zero-shot** and **few-shot** flavours, and it works mainly because of **self-consistency sampling**.

# 15 — Reasoning — Chain of Thought

## What is Chain of Thought?

> [!quote] Verbatim
> **Chain of Thought (CoT)** [4] is a **prompt engineering technique** that helps LLMs perform **complex reasoning tasks** by providing them with **intermediate reasoning steps**, typically using **natural language**. Instead of giving the LLM a **single prompt** and expecting it to **produce a correct answer**, the chain of thought prompting **guides the LLM through a sequence of prompts that refine and build on each other**. This way, the LLM can **break down complex tasks into smaller manageable steps**, **learn from the examples**, and **apply the same logic to new problems**.

```text
   without CoT                       with CoT
   ────────────                      ────────
   Q ──────────────► A (often wrong)  Q ──► step 1 ──► step 2 ──► step 3 ──► A
                                             ▲           ▲           ▲
                                            each step builds on the last
```

> [!quote] Verbatim — each prompt builds on the previous one
> The following snippet shows how CoT can work. In this case, we want to understand **how photosynthesis works** and work through the topic. **Each prompt and response build on the previous ones**, creating a **chain of thought** that leads to a **deeper understanding** of the topic.

> [!info] Why it helps
> CoT prompting can **improve LLMs' accuracy and reliability** at various tasks, including **question answering, translation, and code generation**. Interestingly, it can also help **users understand how LLMs work** and **debug LLMs when they make mistakes**.

> [!tip] Two flavours
> Let's examine **both types** of CoT prompting: **zero-shot CoT** and **few-shot CoT**.

## Zero-shot CoT

> [!quote] Verbatim
> As the name suggests, in **Zero-Shot CoT**, we add something like “**Take a step-by-step approach**” (or equivalent) to the prompt, **encouraging the model to use a reasoning chain**. And then we finally ask the model for the answer.

> [!example] The book's example — the sister's age
> **Prompt (no CoT):** `When I was 6, my sister was half my age. Now I'm 70, how old is my sister?`
>
> The model outputs **35** — which is **incorrect** (the sister was 3 when I was 6, so she is **always 3 years younger**: 70 − 3 = **67**).
>
> **Prompt (with zero-shot CoT):** `When I was 6, my sister was half my age. Now I'm 70, how old is my sister? Take a step-by-step approach.`
>
> The model now shows its reasoning and arrives at **67**.

| | Prompt | Answer |
| --- | ------ | ------ |
| **No CoT** | «…how old is my sister?» | **35** ❌ (it half-divides 70) |
| **Zero-shot CoT** | «…how old is my sister? **Take a step-by-step approach.**» | **67** ✅ |

> [!tip] The magic sentence
> «**Take a step-by-step approach**» — or equivalents like «Let's think step by step» — is all that zero-shot CoT needs. **No examples required.**

## Few-shot CoT

> [!quote] Verbatim
> As the name suggests, we prompt the model with a **few examples**, each containing **high-quality reasoning chains**.

> [!example] Few-shot CoT — show reasoning, not just answers
> ```text
> Q: A shop sells pens at $2 and notebooks at $5.
>    I buy 3 pens and 2 notebooks. How much do I pay?
> A: Step 1 — 3 pens × $2 = $6.
>    Step 2 — 2 notebooks × $5 = $10.
>    Step 3 — $6 + $10 = $16.
>    Answer: $16.
>
> Q: A shop sells pens at $2 and notebooks at $5.
>    I buy 4 pens and 1 notebook. How much do I pay?
> A:
> ```
> The single example teaches **both the task and the reasoning format** — the model continues the chain.

## CoT best practices

> [!quote] Verbatim
> CoT prompting is a good technique for tasks requiring **complex reasoning**, such as **arithmetic, common sense, or symbolic reasoning**. For **simpler tasks** that can be answered directly, such as **factual questions or sentiment analysis**, **CoT prompting won't be helpful**.

| Use CoT | Don't use CoT |
| ------- | ------------- |
| arithmetic, logic puzzles | factual questions |
| common-sense reasoning | sentiment analysis |
| symbolic reasoning | simple, direct answers |

> [!quote] Verbatim — best practices
> - Provide **clear and concise instructions** for the model to follow the chain of thought and, in most cases, **break down how humans approach it**. For example, use phrases such as “**Let's think step by step**” or “**First, ..., then, ..., finally, ...**” to guide the model through the reasoning process.
> - **Combining CoT with few-shot examples** can help the model learn and generalize to new inputs. The number of examples may vary depending on the complexity of the task and the model capability, but usually **one or two examples are enough**.
> - Use **precise and relevant language** for the prompts and intermediate steps, **consistent formatting**, and **input–output mapping**, and **avoid ambiguous or vague terms** that may confuse the model or lead to incorrect answers.
> - **Break down the problem and check the intermediate steps and the final answer** for accuracy, as **even with CoT, LLMs may still make mistakes or hallucinate**.

> [!quote] Verbatim — what CoT is good for
> CoT prompting is an effective way to improve the **accuracy and robustness** of LLMs on various reasoning tasks, such as **math problems, logic puzzles, reading comprehension, natural language inference**, and so forth. It can also help users **understand how the LLM arrives at its answers** and what steps it takes to solve a problem. **CoT works mainly because of a technique called self-consistency sampling.**

## Self-consistency sampling

> [!quote] Verbatim
> **Self-consistency sampling** [5] is a prompt engineering technique that aims to improve the performance of CoT prompting on **complex reasoning tasks**. CoT prompting can be **sensitive to the quality of the examples provided**, and it may need help to **generalize well to new problems**. Self-consistency sampling helps address this. Instead of taking the **greedy path**, it **samples multiple and diverse outputs** (using few-shot) and **selects the best outputs**, as shown in figure 6.16. **The best candidate answer is the most consistent**, and often, the solution is to pick using a **majority vote**. This helps **reduce the noise's effect** in the provided examples and **encourages the language model to consider multiple viewpoints before concluding**.

```text
                     ┌── CoT path 1 ──► answer 67 ─┐
        same prompt  ├── CoT path 2 ──► answer 67 ─┤─► majority vote ─► 67
   (sampled several  ├── CoT path 3 ──► answer 34 ─┤     (most consistent)
      times)         └── CoT path 4 ──► answer 67 ─┘
```

![[../Attachments/SelfConsistencySampling.png]]

> [!quote] Verbatim — why it works
> Self-consistency sampling has been shown to improve the performance of CoT prompting on various **complex reasoning tasks**, including **arithmetic, commonsense, and logical reasoning**. It is a **powerful prompt engineering technique** that can help improve language models' performance on various tasks.

> [!warning] CoT is not a guarantee
> **Even with CoT, LLMs may still make mistakes or hallucinate.** Self-consistency reduces the noise — it does not eliminate errors. **Check the intermediate steps and the final answer.**

> [!tip] The one-sentence takeaway
> **Ask the model to show its work — and ask it more than once.** The reasoning chain makes the answer **verifiable**; the majority vote makes it **more reliable**.

> [!info] End of the prompt-engineering section
> This closes the Prompt Engineering part of the folder. Back to the index → [[00 - Index]].

---

**Prev:** [[014-Use clear syntax]] · **Index:** [[00 - Index]] · **Next:** [[00 - Index]]

#generative-ai/prompt-engineering