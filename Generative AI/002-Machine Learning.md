---
title: Machine Learning
chapter: 2
section: Foundations
tags:
  - generative-ai
  - foundations
  - machine-learning
created: 2026-12-18
---

> [!abstract] Chapter 2 — Foundations
> **Machine learning (ML)** is the scientific discipline that studies **how computers can learn from data**. Instead of programming the steps of a task by hand, we give the machine **data and an algorithm that finds the rules**. That data-driven decision-making powers spam filters, recommendation systems — and, one layer up, generative AI.

# 2 — Machine Learning

## The definition

> [!quote] Verbatim
> **Machine learning (ML)** is the scientific discipline focusing on **how computers can learn from data**. Instead of explicitly programming computers to carry out tasks, in ML, we develop **algorithms that can learn from and make predictions or decisions based on data**. This data-driven decision-making is applicable to numerous real-world scenarios, ranging from **spam filtering in emails** to **recommendation systems on e-commerce platforms**.

## The old way vs the ML way

```text
  Traditional programming                  Machine Learning
  ──────────────────────────               ──────────────────────
  rules   ──►  program  ──►  output        data    ──►  algorithm  ──►  model
  (you write the ifs)                     outputs ──                     │
                                                     └── learn rules ─────┘
                                                              │
                                                      new data ──► prediction
```

> [!example] Spam filter — two ways to build it
> **Classic way:** you write rules — «contains *free money* → spam», «sender is on a blocklist → spam». Every new trick the spammers use needs a new rule.
> **ML way:** you show the model 100 000 emails **labelled spam / not spam**. The model learns the **weights** of thousands of features (words, sender patterns, link count) by itself; when a new e-mail arrives it **scores** it and classifies it.

## The three big families

| Family | Learns from | Answers | Example |
| ------ | ----------- | ------- | ------- |
| **Supervised** | labelled examples `(input → answer)` | predict the label | spam filter, house prices, churn |
| **Unsupervised** | unlabelled data | find structure | customer segments, anomaly detection |
| **Reinforcement** | trial, reward, error | a policy / sequence of actions | game playing, robot control, RLHF for LLMs |

> [!info] What ML actually optimises
> Every ML algorithm minimises a **loss function** — a number that measures *how wrong* the current model is. Training is the loop: **predict → measure the error → adjust the parameters**. What is "adjusted" depends on the model; in deep learning it is millions or billions of **weights** (see [[003-Deep Learning]]).

## ML in the real world

| Domain     | ML task        | What the model predicts           |
| ---------- | -------------- | --------------------------------- |
| E-mail     | classification | spam / not spam                   |
| E-commerce | ranking        | which product you will click next |
| Banking    | classification | fraud, credit risk                |
| Streaming  | recommendation | the next video                    |
| Healthcare | classification | risk score from an image          |
|            |                |                                   |

![[Images/scikit-learn-algorithms.png]]

> [!warning] Data quality is the whole game
> An ML model can only be as good as the data it learned from. **Biased, incomplete or stale data** produces a model that is biased, incomplete or stale — and it will not tell you. That is why this chapter is placed before deep learning and generative AI: **every layer below inherits the limits of the layer above.**

## Where this leads

> [!info] Next
> ML that uses **artificial neural networks with many layers** → [[003-Deep Learning]].

---

**Prev:** [[001-Generative AI]] · **Index:** [[00 - Index]] · **Next:** [[003-Deep Learning]]

#generative-ai/foundations