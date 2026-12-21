---
title: Types of Machine Learning Systems
chapter: 5
section: Foundations
tags:
  - machine-learning
  - ml
  - foundations
  - classification
created: 2026-12-22
---

> [!abstract] Chapter 05 — Foundations
> A machine learning system can be classified along several independent axes: **supervision**, **online vs. batch**, and **instance-based vs. model-based** — and the axes combine freely.

# 05 — Types of Machine Learning Systems

There are so many different types of Machine Learning systems that it is useful to classify them in broad categories based on:

- Whether or not they are trained with human supervision (**supervised**, **unsupervised**, **semisupervised**, and **Reinforcement Learning**)
- Whether or not they can learn incrementally on the fly (**online** versus **batch** learning)
- Whether they work by simply comparing new data points to known data points, or instead detect patterns in the training data and build a predictive model, much like scientists do (**instance-based** versus **model-based** learning)

These criteria are not exclusive; you can combine them in any way you like. For example, a state-of-the-art spam filter may learn on the fly using a deep neural network model trained using examples of spam and ham; this makes it an **online, model-based, supervised** learning system.

> [!important] The one line to remember
> The classification axes are independent — a real system combines all of them at once.

---

**Next:** [[006- Supervised learning]] · **Index:** [[00 - Index]]

#machine-learning/foundations/classification