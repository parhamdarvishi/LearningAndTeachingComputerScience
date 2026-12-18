---
title: AI Model
chapter: 4
section: Foundations
tags:
  - generative-ai
  - foundations
  - ai-model
  - inference
created: 2026-12-18
---

> [!abstract] Chapter 4 — Foundations
> An **AI model** is a **sophisticated algorithmic structure trained on extensive datasets** to autonomously perform specific tasks — text generation, translation, decision-making. Once trained, it **processes and analyses data independently** using ML and DL techniques. In essence: a **self-sufficient tool** that can carry out intelligent tasks based on **learned data patterns**.

# 4 — AI Model

## The definition

> [!quote] Verbatim
> An **AI model** is a sophisticated algorithmic structure trained on extensive datasets to autonomously perform specific tasks such as **text generation, translation, and decision-making**. These models **learn from data patterns to mimic human cognitive abilities**, which enables them to understand and generate natural language. Once trained, developers should recognize that these models can **process and analyze data independently**, using ML and DL techniques.

## Training vs inference — the two lives of a model

```text
   TRAINING (once, expensive)              INFERENCE (millions of times, cheap)
   ───────────────────────────             ────────────────────────────────────
   data ──► model ──► error ──► adjust     new input ──► trained model ──► output
              ▲                 │                          (frozen weights)
              └─────────────────┘
   weights change every step              weights never change
```

| | Training | Inference |
| --- | -------- | --------- |
| How often | once (or per fine-tune) | every request |
| Cost | huge — datasets, GPU-weeks | small — one forward pass |
| Weights | **changed** | **frozen** |
| Who runs it | the model builder | your application |

> [!warning] A model is a **snapshot** — not a live learner
> Once training finishes, the weights are **frozen**. The model does not learn from your chats, your files or today's news. Its knowledge stops at its **training cutoff**; anything newer has to be given to it in the **prompt** (that is the whole story of context windows, RAG and tools — see [[The Context Window]]).

## ML model vs DL model — the two ways a model "thinks"

> [!quote] Verbatim
> **ML models apply mathematical frameworks to data for predictions**, while **DL models use neural networks for complex tasks involving unstructured data**.

| | ML model | DL model |
| --- | -------- | -------- |
| Core mechanism | **mathematical framework** on features | **neural network** on raw data |
| Who picks features | a human (feature engineering) | the network itself |
| Data type | structured, tabular | unstructured — text, images, audio |
| Data volume | thousands of rows | millions+ |
| Explainability | higher | lower ("black box") |
| Example | logistic regression → spam | GPT → chat, translation |

> [!example] Same task, two model types
> **Classify a review as positive / negative.**
> - *ML model:* count word frequencies → logistic regression → score. A few hundred weights, explainable, trains in seconds.
> - *DL model:* feed raw text into a Transformer → an attention layer learns *which words matter* → score. Millions of weights, far more accurate, needs a GPU.
> - *Generative model:* instead of asking for the label, ask it to **write the next word** — fluency and classification come from the same trained weights.

## What makes a model an "AI model"

| Pillar | Question it answers |
| ------ | ------------------- |
| **Trained** | has it seen extensive datasets and adjusted its weights? |
| **Autonomous** | can it run a task **without hand-written rules**? |
| **Generalising** | does it work on **new, unseen** inputs, not just the training set? |
| **Task-oriented** | can it do a **specific task** — generate, translate, decide? |

> [!tip] The one-line summary
> A trained model = **weights + architecture + (at inference) your input**. Data in, a learned transformation in the middle, an output at the end — without a human inside the loop.

## Where this leads

> [!info] Next
> A concrete, high-value use case: let an LLM do **entity extraction** → [[005-Entities extraction]].

---

**Prev:** [[003-Deep Learning]] · **Index:** [[00 - Index]] · **Next:** [[005-Entities extraction]]

#generative-ai/foundations