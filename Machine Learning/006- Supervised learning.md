---
title: Supervised Learning
chapter: 6
section: Foundations
tags:
  - machine-learning
  - ml
  - foundations
  - supervised-learning
created: 2026-12-22
---

> [!abstract] Chapter 06 — Foundations
> In **supervised learning** the training data carries the desired answers — the **labels**. The two flagship tasks are **classification** (predict a class) and **regression** (predict a numeric value).

# 06 — Supervised Learning

In **supervised learning**, the training data you feed to the algorithm includes the desired solutions, called **labels**.

A typical supervised learning task is **classification**. The spam filter is a good example of this: it is trained with many example emails along with their class (spam or ham), and it must learn how to classify new emails.

![[Machine Learning/Attachments/ClassificationSample.png]]

Another typical task is to predict a target numeric value, such as the price of a car, given a set of **features** (mileage, age, brand, etc.) called **predictors**. This sort of task is called **regression**. To train the system, you need to give it many examples of cars, including both their predictors and their labels (i.e., their prices).

![[Machine Learning/Attachments/RegressionSaple.png]]

![[Machine Learning/Attachments/MachineLearning.png]]

> [!info] Regression vs classification
> Some regression algorithms can be used for classification as well, and vice versa. For example, **Logistic Regression** is commonly used for classification, as it can output a value that corresponds to the probability of belonging to a given class (e.g., 20% chance of being spam).

## Most important supervised learning algorithms

- **k-Nearest Neighbors**
- **Linear Regression**
- **Logistic Regression**
- **Support Vector Machines (SVMs)**
- **Decision Trees and Random Forests**
- **Neural networks**

---

**Prev:** [[005- Types of Machine Learning Systems]] · **Next:** [[007- Unsupervised learning]] · **Index:** [[00 - Index]]

#machine-learning/foundations/supervised