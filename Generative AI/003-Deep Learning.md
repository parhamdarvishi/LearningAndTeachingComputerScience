---
title: Deep Learning
chapter: 3
section: Foundations
tags:
  - generative-ai
  - foundations
  - deep-learning
  - neural-networks
created: 2026-12-18
---

> [!abstract] Chapter 3 — Foundations
> **Deep learning (DL)** is a **subset of ML** that uses **artificial neural networks with several layers**. These networks attempt to **simulate the behaviour of the human brain** — albeit in a simplified form — to learn from large amounts of data. DL drives many AI applications today and helps execute tasks with **improved efficiency, speed, and scale**.

# 3 — Deep Learning

## The definition

> [!quote] Verbatim
> **Deep learning (DL)**, a subset of ML, takes this concept further. It uses **artificial neural networks with several layers**. These networks attempt to simulate the behaviour of the human brain — albeit in a simplified form — to learn from large amounts of data. While a **neural network with a single layer can still make approximate predictions**, **additional hidden layers can help optimize its accuracy**. DL drives many AI applications today and helps execute tasks with improved efficiency, speed, and scale.

```text
   AI
   └── ML
        └── DL
             └── Generative AI
                  └── LLMs
```

## A neuron, in one picture

```text
       x₁ ──► w₁ ┐
       x₂ ──► w₂ ├─ Σ  ──►  activation f(·)  ──►  output
       x₃ ──► w₃ ┘      (weighted sum + bias)
```

| Part | Meaning | In the metaphor |
| ---- | ------- | --------------- |
| **Input `x`** | a feature — a pixel, a word, a number | what the neuron "sees" |
| **Weight `w`** | how important that input is | what training **changes** |
| **Bias `b`** | the threshold | how eager to fire |
| **Activation `f`** | non-linearity (ReLU, sigmoid…) | "fire or not" |

> [!info] Why "deep"?
> One layer can only draw a **straight line** through the data. Stack a few layers and the network can learn **compositions** — edges → shapes → objects — that is what *deep* means and why **additional hidden layers help optimize accuracy**.

## What the layers learn

| Layer depth | Text model | Image model |
| ----------- | ---------- | ----------- |
| early layers | character / token patterns | edges, colours |
| middle layers | phrases, grammar | textures, shapes |
| deep layers | meaning, intent, reasoning | objects, faces, scenes |

> [!example] A single layer vs several layers
> **One layer** can tell a straight boundary — «if pixel brightness > 128 → cat». Add **hidden layers** and the network learns «ears + whiskers + eyes → cat» from **raw pixels alone**. This is the whole reason DL displaced hand-crafted feature engineering.

## What DL drives today

| Application | What the network does |
| ----------- | --------------------- |
| **Image recognition** | classify medical scans, faces, objects |
| **Speech / audio** | transcription, text-to-speech, music |
| **Natural language** | translation, summarisation, chat — the LLMs |
| **Code** | completion, generation, refactoring |
| **Game playing / robotics** | policies learned from trial and reward |

> [!warning] DL is not magic — it is **data + compute**
> A deep network needs **huge datasets** and **expensive GPU compute**; the 2012 *AlexNet* jump (ImageNet accuracy) happened because GPUs made training practical, not because the network idea was new. Without enough data, a deeper model is just a more expensive way to overfit.

> [!tip] The sentence to remember
> **ML asks the machine to learn the rules; DL asks it to learn the representations** — the intermediate features the task needs — and that is why it scales with data, compute and depth.

## Where this leads

> [!info] Next
> What *is* an AI model, and how does a trained DL model behave? → [[004-AI Model]].

---

**Prev:** [[002-Machine Learning]] · **Index:** [[00 - Index]] · **Next:** [[004-AI Model]]

#generative-ai/foundations