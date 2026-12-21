---
title: Classify Machine Learning Systems (3) — Instance-based vs. Model-based
chapter: 12
section: Foundations
tags:
  - machine-learning
  - ml
  - foundations
  - instance-based-learning
  - model-based-learning
created: 2026-12-22
---

> [!abstract] Chapter 12 — Foundations
> One more way to categorize ML systems is by **how they generalize**: **instance-based** learning memorizes the examples and compares new cases to them; **model-based** learning builds a model from the examples and uses it to predict.

# 12 — Classify Machine Learning Systems (3): Instance-based vs. Model-based

One more way to categorize Machine Learning systems is by **how they generalize**. Most Machine Learning tasks are about making predictions. This means that given a number of training examples, the system needs to be able to **generalize** to examples it has never seen before. Having a good performance measure on the training data is good, but insufficient; the true goal is to **perform well on new instances**.

There are two main approaches to generalization: **instance-based learning** and **model-based learning**.

## Instance-based learning

Possibly the most trivial form of learning is simply to **learn by heart**. If you were to create a spam filter this way, it would just flag all emails that are **identical** to emails that have already been flagged by users — not the worst solution, but certainly not the best.

Instead of just flagging emails that are identical to known spam emails, your spam filter could be programmed to also flag emails that are **very similar** to known spam emails. This requires a **measure of similarity** between two emails. A (very basic) similarity measure between two emails could be to count the number of words they have in common. The system would flag an email as spam if it has many words in common with a known spam email.

This is called **instance-based learning**: the system learns the examples by heart, then generalizes to new cases by comparing them to the learned examples (or a subset of them), using a similarity measure.

![[../Attachments/Pasted image 20261222001917.png]]

## Model-based learning

Another way to generalize from a set of examples is to **build a model** of these examples, then use that model to make predictions. This is called **model-based learning**.

![[../Attachments/Pasted image 20261222001929.png]]

---

**Prev:** [[011- classify Machine Learning systems (2)]] · **Next:** [[Interview Questions]] · **Index:** [[00 - Index]]

#machine-learning/foundations/generalization

