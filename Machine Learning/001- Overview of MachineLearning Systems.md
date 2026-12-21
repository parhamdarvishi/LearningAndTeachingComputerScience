---
title: Overview of Machine Learning Systems
chapter: 1
section: Foundations
tags:
  - machine-learning
  - ml
  - foundations
  - overview
created: 2026-12-20
---

> [!abstract] Chapter 01 — Foundations
> What an **ML system** actually is: not just the algorithm, but the business requirements, the interface, the data stack, the model logic, and the infrastructure around it.

# 01 — Overview of Machine Learning Systems

## From Translate to everywhere

In November 2016, Google announced that it had incorporated its multilingual neural machine translation system into Google Translate, marking one of the first success stories of deep artificial neural networks in production at scale. According to Google, with this update, the quality of translation improved more in a single leap than they had seen in the previous 10 years combined.

This success of deep learning renewed the interest in machine learning (ML) at large. Since then, more and more companies have turned toward ML for solutions to their most challenging problems. In just five years, ML has found its way into almost every aspect of our lives: how we access information, how we communicate, how we work, how we find love. The spread of ML has been so rapid that it’s already hard to imagine life without it. Yet there are still many more use cases for ML waiting to be explored in fields such as health care, transportation, farming, and even in helping us understand the universe.

## The system, not the algorithm

Many people, when they hear “machine learning system,” think of just the ML algorithms being used such as logistic regression or different types of neural networks. However, the algorithm is only a small part of an ML system in production. The system also includes:

- **The business requirements** that gave birth to the ML project in the first place
- **The interface** where users and developers interact with your system
- **The data stack**
- **The logic** for developing, monitoring, and updating your models
- **The infrastructure** that enables the delivery of that logic

> [!important] The one line to remember
> **Machine Learning System ≠ Machine Learning Algorithm**

## MLOps and ML systems design

> [!info] The relationship between MLOps and ML systems design
> *Ops* in MLOps comes from DevOps, short for Developments and Operations. To **operationalize** something means to bring it into production, which includes deploying, monitoring, and maintaining it. **MLOps** is a set of tools and best practices for bringing ML into production.
>
> **ML systems design** takes a *system* approach to MLOps, which means that it considers an ML system holistically to ensure that all the components and their stakeholders can work together to satisfy the specified objectives and requirements.

![[Machine Learning/Attachments/ML-system.png]]

## What Is Machine Learning?

Machine Learning is the science (and art) of programming computers so they can learn from data.

Here is a slightly more general definition:

> [!quote] Arthur Samuel, 1959
> [Machine Learning is the] field of study that gives computers the ability to learn without being explicitly programmed.

And a more engineering-oriented one:

> [!quote] Tom Mitchell, 1997
> A computer program is said to learn from **experience E** with respect to some **task T** and some **performance measure P**, if its performance on T, as measured by P, improves with experience E.

For example, your spam filter is a Machine Learning program that can learn to flag spam given examples of spam emails (e.g., flagged by users) and examples of regular (nonspam, also called “ham”) emails. The examples that the system uses to learn are called the **training set**. Each training example is called a **training instance** (or sample). In this case, the task T is to flag spam for new emails, the experience E is the training data, and the performance measure P needs to be defined; for example, you can use the ratio of correctly classified emails. This particular performance measure is called **accuracy** and it is often used in classification tasks.

Continue with the question of whether you need ML at all: [[002- When to Use Machine Learning]].

---

**Next:** [[002- When to Use Machine Learning]] · **Index:** [[00 - Index]]

#machine-learning/foundations