---
title: Machine Learning Systems Versus Traditional Software
chapter: 4
section: Foundations
tags:
  - machine-learning
  - ml
  - foundations
  - software-engineering
created: 2026-12-20
---

> [!abstract] Chapter 04 — Foundations
> ML *is* software engineering — but ML systems are **part code, part data, and part artifacts** created from the two. That difference is what breaks the traditional SWE playbook.

# 04 — Machine Learning Systems Versus Traditional Software

## Why not just use SWE best practices?

Since ML is part of software engineering (SWE), and software has been successfully used in production for more than half a century, some might wonder why we don’t just take tried-and-true best practices in software engineering and apply them to ML.

That’s an excellent idea. In fact, ML production would be a much better place if ML experts were better software engineers. Many traditional SWE tools can be used to develop and deploy ML applications.

## Where ML is different

However, many challenges are unique to ML applications and require their own tools. In SWE, there’s an underlying assumption that **code and data are separated**. In fact, in SWE, we want to keep things as modular and separate as possible (see the Wikipedia page on separation of concerns).

On the contrary, ML systems are **part code, part data, and part artifacts** created from the two. The trend in the last decade shows that applications developed with the most/best data win. Instead of focusing on improving ML algorithms, most companies will focus on improving their data. Because data can change quickly, ML applications need to be adaptive to the changing environment, which might require faster development and deployment cycles.

## Testing and versioning data

In traditional SWE, you only need to focus on testing and versioning your code. With ML, we have to test and version our **data** too, and that’s the hard part:

- How to version large datasets?
- How to know if a data sample is good or bad for your system?

Not all data samples are equal — some are more valuable to your model than others. For example, if your model has already trained on one million scans of normal lungs and only one thousand scans of cancerous lungs, a scan of a cancerous lung is much more valuable than a scan of a normal lung.

> [!warning] Accepting all data is not free
> Indiscriminately accepting all available data might hurt your model’s performance and even make it susceptible to **data poisoning attacks**.

## Model size and speed

The size of ML models is another challenge. As of 2022, it’s common for ML models to have hundreds of millions, if not billions, of parameters, which requires gigabytes of random-access memory (RAM) to load them into memory. A few years from now, a billion parameters might seem quaint — like, *“Can you believe the computer that sent men to the moon only had 32 MB of RAM?”*

However, for now, getting these large models into production, especially on **edge devices**, is a massive engineering challenge. Then there is the question of how to get these models to run **fast enough to be useful**. An autocompletion model is useless if the time it takes to suggest the next character is longer than the time it takes for you to type.

## Monitoring and debugging

Monitoring and debugging these models in production is also nontrivial. As ML models get more complex, coupled with the lack of visibility into their work, it’s hard to figure out what went wrong or be alerted quickly enough when things go wrong.

## The good news

The good news is that these engineering challenges are being tackled at a breakneck pace. Back in 2018, when the **Bidirectional Encoder Representations from Transformers (BERT)** paper first came out, people were talking about how BERT was too big, too complex, and too slow to be practical. The pretrained large BERT model has **340 million parameters** and is **1.35 GB**. Fast-forward two years later, BERT and its variants were already used in almost every English search on Google.

---

**Prev:** [[003- Computational priorities]] · **Index:** [[00 - Index]]

#machine-learning/foundations/traditional-software