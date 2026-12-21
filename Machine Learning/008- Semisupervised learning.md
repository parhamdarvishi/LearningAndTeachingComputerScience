---
title: Semisupervised Learning
chapter: 8
section: Foundations
tags:
  - machine-learning
  - ml
  - foundations
  - semisupervised-learning
created: 2026-12-22
---

> [!abstract] Chapter 08 — Foundations
> **Semisupervised learning** sits between supervised and unsupervised: a lot of **unlabeled** data plus a little **labeled** data — the labeled part just names the clusters the algorithm already found.

# 08 — Semisupervised Learning

Some algorithms can deal with **partially labeled** training data — usually a lot of **unlabeled** data and a little bit of **labeled** data. This is called **semisupervised learning**.

> [!example] Google Photos
> Some photo-hosting services, such as **Google Photos**, are good examples of this. Once you upload all your family photos to the service, it automatically recognizes that the same person **A** shows up in photos 1, 5, and 11, while another person **B** shows up in photos 2, 5, and 7. This is the unsupervised part of the algorithm (clustering). Now all the system needs is for you to tell it who these people are. Just one label per person, and it is able to name everyone in every photo, which is useful for searching photos.

![[../Attachments/Pasted image 20261222000623.png]]

---

**Prev:** [[007- Unsupervised learning]] · **Next:** [[010- Reinforcement Learning]] · **Index:** [[00 - Index]]

#machine-learning/foundations/semisupervised

